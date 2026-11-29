// Where the visit counter may load. Run: node --test src/lib/analytics.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isAnalyticsAllowedPath, isEuropeanTimeZone, CF_BEACON_TOKEN } from './analytics.ts';

test('crisis pages are never counted, in either language', () => {
  for (const p of [
    'crisis',
    'crisis/',
    '/crisis/',
    'crisis/global-crisis-hotlines',
    '/crisis/crisis-hotlines/africa/kenya/',
    'crisis/abuse/what-is-it',
    'es/crisis',
    '/es/crisis/',
    '/es/crisis/crisis-hotlines/north-america/mexico/',
    '/Crisis/',
  ]) {
    assert.equal(isAnalyticsAllowedPath(p), false, p);
  }
});

test('other pages are counted, including ones that only mention crisis', () => {
  for (const p of ['', '/', 'benefits/us/ssi', '/es/benefits/us/ssi/', '/survey/', '/healthcare/mental-health/', '/crisis-planning/', 'es/crisisx']) {
    assert.equal(isAnalyticsAllowedPath(p), true, p);
  }
});

test('European time zones are skipped; others are not', () => {
  for (const tz of ['Europe/Berlin', 'Europe/London', 'Europe/Dublin', 'Atlantic/Reykjavik', 'Asia/Nicosia']) {
    assert.equal(isEuropeanTimeZone(tz), true, tz);
  }
  for (const tz of ['America/New_York', 'Asia/Manila', 'Africa/Nairobi', 'Australia/Sydney', '', undefined]) {
    assert.equal(isEuropeanTimeZone(tz), false, String(tz));
  }
});

test('the token is the 32-hex public site token', () => {
  assert.match(CF_BEACON_TOKEN, /^[0-9a-f]{32}$/);
});
