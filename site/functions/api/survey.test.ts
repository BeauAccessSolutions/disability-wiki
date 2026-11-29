// The survey endpoint against a fake D1. Run: node --test functions/api/survey.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from './survey.ts';

type Bound = { sql: string; args: unknown[] };

function fakeDb(opts: { fail?: boolean } = {}) {
  const batches: Bound[][] = [];
  return {
    batches,
    db: {
      prepare(sql: string) {
        const stmt = {
          sql,
          args: [] as unknown[],
          bind(...args: unknown[]) {
            stmt.args = args;
            return stmt;
          },
        };
        return stmt;
      },
      async batch(statements: Bound[]) {
        if (opts.fail) throw new Error('no such table: survey_tally');
        batches.push(statements.map((s) => ({ sql: s.sql, args: s.args })));
        return [];
      },
    },
  };
}

function post(entries: Array<[string, string]>, method = 'POST') {
  const body = new URLSearchParams(entries);
  return new Request('https://disabilitywiki.org/api/survey', {
    method,
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: method === 'POST' ? body : undefined,
  });
}

test('records the responses total plus one count per pick, in one batch, then thanks', async () => {
  const f = fakeDb();
  const res = await onRequest({
    request: post([['lang', 'en'], ['ease', 'hard'], ['barriers', 'phone'], ['barriers', 'hard-words']]),
    env: { PAGE_FEEDBACK: f.db as never },
  });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/survey/thanks/');
  assert.equal(f.batches.length, 1);
  const args = f.batches[0].map((s) => s.args);
  assert.deepEqual(args, [
    ['2026-12b-en', '_responses', 'all'],
    ['2026-12b-en', 'ease', 'hard'],
    ['2026-12b-en', 'barriers', 'phone'],
    ['2026-12b-en', 'barriers', 'hard-words'],
  ]);
});

test('Spanish submissions go to their own tally and their own thank-you page', async () => {
  const f = fakeDb();
  const res = await onRequest({
    request: post([['lang', 'es'], ['found', 'yes']]),
    env: { PAGE_FEEDBACK: f.db as never },
  });
  assert.equal(res.headers.get('location'), '/es/survey/thanks/');
  assert.equal(f.batches[0][0].args[0], '2026-12b-es');
});

test('nothing stored identifies the reader: only survey, question, answer', async () => {
  const f = fakeDb();
  const req = post([['lang', 'en'], ['ease', 'ok']]);
  req.headers.set('cf-connecting-ip', '203.0.113.9');
  req.headers.set('user-agent', 'Example/1.0');
  await onRequest({ request: req, env: { PAGE_FEEDBACK: f.db as never } });
  const flat = JSON.stringify(f.batches);
  assert.ok(!flat.includes('203.0.113.9'));
  assert.ok(!flat.includes('Example/1.0'));
  for (const s of f.batches[0]) assert.equal(s.args.length, 3);
});

test('a missing store or a failed write says so instead of thanking', async () => {
  let res = await onRequest({ request: post([['lang', 'en'], ['ease', 'ok']]), env: {} });
  assert.equal(res.headers.get('location'), '/survey/not-recorded/');
  const f = fakeDb({ fail: true });
  res = await onRequest({ request: post([['lang', 'es'], ['ease', 'ok']]), env: { PAGE_FEEDBACK: f.db as never } });
  assert.equal(res.headers.get('location'), '/es/survey/not-recorded/');
});

test('an empty submission goes back to the form, and records nothing', async () => {
  const f = fakeDb();
  const res = await onRequest({ request: post([['lang', 'es']]), env: { PAGE_FEEDBACK: f.db as never } });
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/es/survey/?empty=1');
  assert.equal(f.batches.length, 0);
});

test('forged answers are refused and record nothing', async () => {
  const f = fakeDb();
  const res = await onRequest({
    request: post([['lang', 'en'], ['ease', "easy'); DROP TABLE survey_tally;--"]]),
    env: { PAGE_FEEDBACK: f.db as never },
  });
  assert.equal(res.status, 400);
  assert.equal(f.batches.length, 0);
});

test('only POST is accepted', async () => {
  const res = await onRequest({ request: post([], 'GET'), env: {} });
  assert.equal(res.status, 405);
});
