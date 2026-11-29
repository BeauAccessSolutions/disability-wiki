// Validation for the site survey — the gate between an open POST route and the
// counts a maintainer reads. Run: node --test src/lib/survey.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseSurvey, SURVEY_QUESTIONS, surveyKey, SURVEY_ROUND } from './survey.ts';

function form(entries: Array<[string, string]>) {
  const fd = new FormData();
  for (const [k, v] of entries) fd.append(k, v);
  return fd;
}

test('accepts a normal submission and returns one pick per chosen answer', () => {
  const r = parseSurvey(
    form([
      ['lang', 'en'],
      ['reason', 'benefits'],
      ['reason', 'housing'],
      ['found', 'partly'],
      ['disabled', 'prefer-not'],
    ])
  );
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.locale, 'en');
  assert.deepEqual(r.picks, [
    { question: 'reason', answer: 'benefits' },
    { question: 'reason', answer: 'housing' },
    { question: 'found', answer: 'partly' },
    { question: 'disabled', answer: 'prefer-not' },
  ]);
});

test('every question is optional, but an empty submission records nothing', () => {
  const r = parseSurvey(form([['lang', 'es']]));
  assert.deepEqual(r, { ok: false, error: 'nothing answered' });
});

test('language must be en or es', () => {
  for (const lang of ['', 'fr', 'EN', 'en-US']) {
    const r = parseSurvey(form([['lang', lang], ['ease', 'easy']]));
    assert.equal(r.ok, false, lang);
  }
});

test('an answer that is not in the definition rejects the submission', () => {
  for (const [q, v] of [
    ['ease', 'very-easy'],
    ['reason', '<script>'],
    ['found', ''],
    ['topics', 'x'.repeat(500)],
  ]) {
    const r = parseSurvey(form([['lang', 'en'], [q, v]]));
    assert.equal(r.ok, false, `${q}=${v}`);
  }
});

test('a pick-one question refuses two answers', () => {
  const r = parseSurvey(form([['lang', 'en'], ['ease', 'easy'], ['ease', 'hard']]));
  assert.equal(r.ok, false);
});

test('a repeated checkbox value counts once', () => {
  const r = parseSurvey(form([['lang', 'en'], ['barriers', 'phone'], ['barriers', 'phone']]));
  assert.equal(r.ok, true);
  if (r.ok) assert.deepEqual(r.picks, [{ question: 'barriers', answer: 'phone' }]);
});

test('unknown fields are ignored, so a stale cached form still counts what it can', () => {
  const r = parseSurvey(form([['lang', 'en'], ['old-question', 'whatever'], ['ease', 'ok']]));
  assert.equal(r.ok, true);
  if (r.ok) assert.deepEqual(r.picks, [{ question: 'ease', answer: 'ok' }]);
});

test('the definition is well-formed: unique ids, both languages, safe id characters', () => {
  const qids = new Set<string>();
  for (const q of SURVEY_QUESTIONS) {
    assert.ok(!qids.has(q.id), `duplicate question ${q.id}`);
    qids.add(q.id);
    assert.match(q.id, /^[a-z-]+$/);
    assert.ok(q.label.en && q.label.es, `labels for ${q.id}`);
    const aids = new Set<string>();
    for (const ans of q.answers) {
      assert.ok(!aids.has(ans.id), `duplicate answer ${q.id}/${ans.id}`);
      aids.add(ans.id);
      assert.match(ans.id, /^[a-z-]+$/);
      assert.ok(ans.label.en && ans.label.es, `labels for ${q.id}/${ans.id}`);
    }
  }
});

test('there is no free-text question, by design', () => {
  // privacy.md promises no text box. If this fails, change that promise first.
  for (const q of SURVEY_QUESTIONS) assert.ok(q.kind === 'one' || q.kind === 'many');
});

test('tally keys separate languages and rounds', () => {
  assert.equal(surveyKey('en'), `${SURVEY_ROUND}-en`);
  assert.notEqual(surveyKey('en'), surveyKey('es'));
});
