// POST /api/survey — the anonymous site survey.
//
// WHAT IS STORED: for each answer picked, +1 on a (survey, question, answer) count,
// plus +1 on a responses total. Nothing else — see src/lib/survey.ts and
// schema/survey_tally.sql for the reasoning, and privacy.md for the public promise.
//
// WHAT IS DELIBERATELY NOT STORED, same as /api/feedback and for the same reasons:
// no IP (not hashed, not truncated, not "just for rate limiting"), no cookie, no
// session, no identifier, no user agent, no referrer, no timestamp, no free text,
// and no row per response — so one person's answers are never linked together.
//
// Same honest-failure rule as /api/feedback: if the store is missing or the write
// fails, the reader is told their answers did not record. It never shows a
// thank-you for a survey that went nowhere.
//
// Same D1 database as the page-feedback tally (binding PAGE_FEEDBACK), new table.
// No second database, no second vendor.
import { parseSurvey, surveyKey, type Locale } from '../../src/lib/survey.ts';

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
}
interface D1Database {
  prepare(query: string): D1PreparedStatement;
  /** Runs the statements in one transaction: all of a response counts, or none of it. */
  batch(statements: D1PreparedStatement[]): Promise<unknown>;
}
type Env = { PAGE_FEEDBACK?: D1Database };

const INCREMENT = `INSERT INTO survey_tally (survey, question, answer, count)
  VALUES (?1, ?2, ?3, 1)
  ON CONFLICT(survey, question, answer) DO UPDATE SET count = count + 1`;

// Fixed destinations, never taken from the request, so this can't be an open redirect.
const OUTCOME: Record<Locale, { thanks: string; failed: string }> = {
  en: { thanks: '/survey/thanks/', failed: '/survey/not-recorded/' },
  es: { thanks: '/es/survey/thanks/', failed: '/es/survey/not-recorded/' },
};

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function seeOther(location: string): Response {
  return new Response(null, { status: 303, headers: { location, 'cache-control': 'no-store' } });
}

export async function onRequest(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'method not allowed' }), {
      status: 405,
      headers: { 'content-type': 'application/json; charset=utf-8', allow: 'POST' },
    });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'expected form encoding' }, 400);
  }

  // The language decides where the reader is sent back to, so read it first; an
  // unusable submission from a real form page still lands on a page in its language.
  const lang: Locale = form.get('lang') === 'es' ? 'es' : 'en';
  const parsed = parseSurvey(form);
  if (!parsed.ok) {
    // "nothing answered" is an ordinary mistake by a real reader. Send them back to
    // the form with a note, rather than to a JSON error document.
    if (parsed.error === 'nothing answered') {
      return seeOther(`${lang === 'es' ? '/es/survey/' : '/survey/'}?empty=1`);
    }
    return json({ error: parsed.error }, 400);
  }

  if (!env.PAGE_FEEDBACK) return seeOther(OUTCOME[parsed.locale].failed);

  const db = env.PAGE_FEEDBACK;
  const key = surveyKey(parsed.locale);
  const statements = [
    db.prepare(INCREMENT).bind(key, '_responses', 'all'),
    ...parsed.picks.map((p) => db.prepare(INCREMENT).bind(key, p.question, p.answer)),
  ];

  try {
    await db.batch(statements);
  } catch {
    return seeOther(OUTCOME[parsed.locale].failed);
  }
  return seeOther(OUTCOME[parsed.locale].thanks);
}
