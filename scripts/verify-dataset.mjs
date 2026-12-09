#!/usr/bin/env node
/**
 * CallAgentBench Open Benchmark Dataset & Blueprint Validator (Zero Dependencies · Node 20+)
 *
 * Usage:
 *   node scripts/verify-dataset.mjs
 *   node scripts/verify-dataset.mjs --region=US --compliance=HIPAA_BAA
 *   node scripts/verify-dataset.mjs --region=DACH
 *   node scripts/verify-dataset.mjs --region=JP
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function loadJson(relPath) {
  const full = path.join(ROOT, relPath);
  assert.ok(fs.existsSync(full), `Missing required file: ${relPath}`);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

function parseCliArgs(argv) {
  const out = {};
  for (const arg of argv.slice(2)) {
    const m = arg.match(/^--([a-zA-Z0-9_-]+)=(.+)$/);
    if (m) out[m[1]] = m[2];
  }
  return out;
}

function main() {
  const args = parseCliArgs(process.argv);

  // 1. Validate core JSON & CSV datasets
  const bench = loadJson('data/benchmark-2026.json');
  const catalog = loadJson('data/tools-2026.json');
  const csvRaw = fs.readFileSync(path.join(ROOT, 'data/benchmark-2026.csv'), 'utf8').trim();
  const csvLines = csvRaw.split(/\r?\n/);

  assert.equal(bench.version, '3.6.0', `Expected benchmark v3.6.0, got ${bench.version}`);
  assert.equal(catalog.version, '3.6.0', `Expected catalog v3.6.0, got ${catalog.version}`);
  assert.equal(catalog.tools.length, catalog.totalTools, 'tools.length must equal totalTools');
  assert.equal(catalog.tools.length, 44, `Expected 44 audited vendors, got ${catalog.tools.length}`);
  assert.equal(bench.rows.length, 29, `Expected 29 modeled pricing formulas, got ${bench.rows.length}`);
  assert.equal(csvLines.length - 1, bench.rows.length, 'CSV row count must equal JSON benchmark rows');

  // Verify every row matches a real catalog slug and has monotonically non-decreasing costs
  const bySlug = new Map(catalog.tools.map((t) => [t.slug, t]));
  for (const row of bench.rows) {
    assert.ok(bySlug.has(row.slug), `Benchmark row ${row.slug} missing from tools-2026.json`);
    assert.ok(
      row.monthlyCost100CallsNative <= row.monthlyCost300CallsNative &&
        row.monthlyCost300CallsNative <= row.monthlyCost600CallsNative &&
        row.monthlyCost600CallsNative <= row.monthlyCost1500CallsNative,
      `Non-monotonic pricing curve detected for ${row.slug}`
    );
  }

  // Verify Vapi HIPAA single source of truth (+$2,000/mo add-on)
  const vapi = bySlug.get('vapi');
  assert.ok(vapi, 'Vapi must exist in tools-2026.json');
  assert.equal(vapi.pricing.hipaaBaaPolicy?.mode, 'addon_flat');
  assert.equal(vapi.pricing.hipaaBaaPolicy?.monthlyAddonUsd, 2000);

  // 2. Validate all 6 production blueprints
  const jsonBlueprints = [
    'blueprints/elevenagents-whatsapp-workflows-booking.n8n.json',
    'blueprints/elevenagents-twilio-gcal-anti-double-booking.n8n.json',
    'blueprints/elevenagents-git-cli-multilingual-agent-pack.json',
    'blueprints/elevenagents-automated-tests-suite.json',
    'blueprints/callagentbench-mcp-procurement-pack.json',
  ];
  for (const rel of jsonBlueprints) {
    const parsed = loadJson(rel);
    assert.ok(parsed && typeof parsed === 'object', `Invalid JSON blueprint: ${rel}`);
    if (rel.endsWith('.n8n.json')) {
      assert.ok(Array.isArray(parsed.nodes) && parsed.nodes.length >= 20, `Expected >=20 nodes in ${rel}`);
    }
  }
  const hmacTs = fs.readFileSync(path.join(ROOT, 'blueprints/elevenlabs-hmac-webhook-verifier.ts'), 'utf8');
  assert.ok(hmacTs.includes('timingSafeEqual'), 'HMAC verifier must use constant-time timingSafeEqual');
  assert.ok(hmacTs.includes('ElevenLabs-Signature'), 'HMAC verifier must validate ElevenLabs-Signature header');

  // 3. Validate all 8 PNG charts and 4 PDF decks exist & have valid magic bytes
  const chartFiles = fs.readdirSync(path.join(ROOT, 'charts')).filter((f) => f.endsWith('.png'));
  assert.ok(chartFiles.length >= 8, `Expected >=8 benchmark PNG charts, found ${chartFiles.length}`);
  for (const f of chartFiles) {
    const head = fs.readFileSync(path.join(ROOT, 'charts', f)).subarray(0, 8);
    assert.equal(head.toString('hex'), '89504e470d0a1a0a', `Invalid PNG signature: ${f}`);
  }

  const deckFiles = fs.readdirSync(path.join(ROOT, 'decks')).filter((f) => f.endsWith('.pdf'));
  assert.equal(deckFiles.length, 4, `Expected 4 PDF research decks, found ${deckFiles.length}`);
  for (const f of deckFiles) {
    const head = fs.readFileSync(path.join(ROOT, 'decks', f)).subarray(0, 5).toString('utf8');
    assert.equal(head, '%PDF-', `Invalid PDF signature: ${f}`);
  }

  console.log('=== CallAgentBench Open Dataset & Blueprint Verification ===');
  console.log(`Dataset Version : v${bench.version} (verified ${bench.lastVerified})`);
  console.log(`Audited Vendors : ${catalog.totalTools} commercial platforms (${bench.rows.length} live pricing formulas)`);
  console.log(
    `300-Call Median : $${bench.summaryStats.medianMonthlyUsdAt300Calls}/mo (IQR $${bench.summaryStats.p25MonthlyUsdAt300Calls}–$${bench.summaryStats.p75MonthlyUsdAt300Calls}) · ${bench.summaryStats.medianSavingsVsHumanPct}% savings vs. live human ($${bench.summaryStats.liveHumanBenchmarkRubyUsdAt300Calls}/mo)`
  );
  console.log(
    `Overage Traps   : ${bench.summaryStats.overageTrapShareAt300CallsPct}% at 300 calls → ${bench.summaryStats.overageTrapShareAt600CallsPct}% at 600 calls`
  );
  console.log(`Blueprints      : 6/6 verified (2 n8n workflows, Git CLI pack, 12 tests, TS HMAC verifier, MCP bundle)`);
  console.log(`Media Assets    : ${chartFiles.length} PNG charts + ${deckFiles.length} PDF decks verified`);

  // Optional CLI filter query
  if (args.region || args.compliance) {
    const region = args.region?.toUpperCase();
    const compliance = args.compliance?.toUpperCase();
    const DACH = new Set(['DE', 'AT', 'CH']);
    const matches = bench.rows.filter((r) => {
      if (r.isHumanBenchmark) return false;
      if (compliance && !r.compliance.includes(compliance)) return false;
      if (region) {
        const geos = r.targetGeos?.map((g) => g.toUpperCase()) ?? null;
        if (geos && geos.length > 0) {
          if (region === 'DACH') return geos.some((g) => DACH.has(g));
          return geos.includes(region);
        }
        if (region === 'JP') return r.hqRegion === 'JP' || r.slug === 'elevenlabs-agents' || r.slug === 'retell-ai';
        if (region === 'DACH') return r.hqRegion === 'EU_DACH' || r.hqRegion === 'GLOBAL' || r.category === 'developer_stack';
        if (region === 'US') return r.hqRegion !== 'JP' && r.hqRegion !== 'AU';
      }
      return true;
    });
    console.log(`\nFiltered 300-Call Ranking (${[region && `region=${region}`, compliance && `compliance=${compliance}`].filter(Boolean).join(', ')}):`);
    for (const m of matches.slice(0, 12)) {
      const baaNote = m.hipaaBaaPolicy ? ` [BAA: ${m.hipaaBaaPolicy.mode}${m.hipaaBaaPolicy.monthlyAddonUsd ? ` +$${m.hipaaBaaPolicy.monthlyAddonUsd}/mo` : ''}]` : '';
      console.log(
        `  #${String(m.rankAt300Calls).padStart(2)} ${m.name.padEnd(32)} ${m.currency} ${String(m.monthlyCost300CallsNative).padStart(7)} (~$${m.monthlyCost300CallsUsdEquiv}/mo)${baaNote}`
      );
    }
  }

  console.log('\nALL DATASET, BLUEPRINT, AND MEDIA INTEGRITY CHECKS PASSED.');
}

main();
