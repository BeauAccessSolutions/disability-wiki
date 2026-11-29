// The site survey: one definition shared by the page (src/components/SurveyForm.astro)
// and the endpoint (functions/api/survey.ts), so what is asked and what is accepted
// can never drift apart.
//
// WHAT IS STORED: for each answer a reader picks, one is added to a running count for
// (survey, question, answer). That is all. There is no row per response, so nothing
// ties one person's answers together — we can say "40 people found the site hard to
// use" and "25 people said too much text", but never "the people who found it hard
// were the ones who said too much text". That limit is the privacy promise working,
// not a gap to fix later. privacy.md says this in plain language.
//
// NO FREE TEXT, on purpose: on this site a comment box collects health and safety
// disclosures we should not be holding. Readers who want to say more are pointed to
// email, which is clearly not anonymous.
//
// Changing a question or an answer id changes what the counts mean. Bump SURVEY_ROUND
// when the questions change so old and new counts are not silently mixed.

export const SURVEY_ROUND = '2026-12b';

export type Locale = 'en' | 'es';

export interface SurveyAnswer {
  id: string;
  label: Record<Locale, string>;
}

export interface SurveyQuestion {
  id: string;
  /** 'one' = radio buttons (pick one); 'many' = checkboxes (pick any). */
  kind: 'one' | 'many';
  label: Record<Locale, string>;
  answers: SurveyAnswer[];
}

const a = (id: string, en: string, es: string): SurveyAnswer => ({ id, label: { en, es } });

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 'reason',
    kind: 'many',
    label: {
      en: 'What brought you to Disability Wiki? Pick any that fit.',
      es: '¿Qué te trajo a Disability Wiki? Elige todas las que correspondan.',
    },
    answers: [
      a('benefits', 'Benefits or money', 'Prestaciones o dinero'),
      a('rights', 'My rights or legal help', 'Mis derechos o ayuda legal'),
      a('crisis', 'A crisis or my safety', 'Una crisis o mi seguridad'),
      a('health', 'Health care or a condition', 'Atención médica o una condición'),
      a('housing', 'Housing', 'Vivienda'),
      a('work-school', 'Work or school', 'Trabajo o escuela'),
      a('learning', 'Learning about disability', 'Aprender sobre la discapacidad'),
      a('helping', 'Helping someone else', 'Ayudar a otra persona'),
      a('other', 'Something else', 'Otra cosa'),
    ],
  },
  {
    id: 'found',
    kind: 'one',
    label: {
      en: 'Did you find what you were looking for?',
      es: '¿Encontraste lo que buscabas?',
    },
    answers: [
      a('yes', 'Yes', 'Sí'),
      a('partly', 'Partly', 'En parte'),
      a('no', 'No', 'No'),
      a('browsing', 'I was just looking around', 'Solo estaba mirando'),
    ],
  },
  {
    id: 'ease',
    kind: 'one',
    label: {
      en: 'How easy was the site to use?',
      es: '¿Qué tan fácil fue usar el sitio?',
    },
    answers: [
      a('easy', 'Easy', 'Fácil'),
      a('ok', 'OK', 'Regular'),
      a('hard', 'Hard', 'Difícil'),
    ],
  },
  {
    id: 'barriers',
    kind: 'many',
    label: {
      en: 'Did anything make it harder? Pick any that fit.',
      es: '¿Algo lo hizo más difícil? Elige todas las que correspondan.',
    },
    answers: [
      a('finding', 'Hard to find things', 'Fue difícil encontrar las cosas'),
      a('too-much-text', 'Too much text', 'Demasiado texto'),
      a('hard-words', 'Words were hard to understand', 'Las palabras eran difíciles de entender'),
      a(
        'assistive-tech',
        "Didn't work well with my screen reader or other tool",
        'No funcionó bien con mi lector de pantalla u otra herramienta'
      ),
      a('phone', "Didn't work well on my phone", 'No funcionó bien en mi teléfono'),
      a('out-of-date', 'Information seemed out of date', 'La información parecía desactualizada'),
      a('language', 'Not available in my language', 'No estaba disponible en mi idioma'),
      a('none', 'Nothing, it was fine', 'Nada, estuvo bien'),
    ],
  },
  {
    id: 'topics',
    kind: 'many',
    label: {
      en: 'Which topics should we add to or improve? Pick any that fit.',
      es: '¿Qué temas deberíamos ampliar o mejorar? Elige todos los que correspondan.',
    },
    answers: [
      a('benefits', 'Benefits and money', 'Prestaciones y dinero'),
      a('rights', 'Rights and legal help', 'Derechos y ayuda legal'),
      a('health', 'Health care', 'Atención médica'),
      a('conditions', 'Specific conditions', 'Condiciones específicas'),
      a('housing', 'Housing', 'Vivienda'),
      a('work', 'Work', 'Trabajo'),
      a('education', 'School and education', 'Escuela y educación'),
      a('transport', 'Getting around', 'Transporte'),
      a('daily-living', 'Daily living and tools', 'Vida diaria y herramientas'),
      a('community', 'Community and culture', 'Comunidad y cultura'),
    ],
  },
  {
    id: 'research',
    kind: 'one',
    label: {
      en: 'Would you use a section that explains disability research in plain language?',
      es: '¿Usarías una sección que explique la investigación sobre discapacidad en lenguaje sencillo?',
    },
    answers: [
      a('yes', 'Yes', 'Sí'),
      a('maybe', 'Maybe', 'Tal vez'),
      a('no', 'No', 'No'),
    ],
  },
  {
    id: 'research-for',
    kind: 'one',
    label: {
      en: 'If we build that research section, who should it be written for first?',
      es: 'Si creamos esa sección de investigación, ¿para quién debería escribirse primero?',
    },
    answers: [
      a('disabled-people', 'Disabled people', 'Personas con discapacidad'),
      a('family', 'Family, friends and supporters', 'Familiares, amistades y personas de apoyo'),
      a('students', 'Students', 'Estudiantes'),
      a('researchers', 'Researchers', 'Investigadores'),
      a(
        'professionals',
        'Professionals who work with disabled people',
        'Profesionales que trabajan con personas con discapacidad'
      ),
      a('unsure', 'Not sure', 'No estoy seguro/a'),
    ],
  },
  {
    id: 'disabled',
    kind: 'one',
    label: {
      en: 'Do you consider yourself disabled?',
      es: '¿Te consideras una persona con discapacidad?',
    },
    answers: [
      a('yes', 'Yes', 'Sí'),
      a('no', 'No', 'No'),
      a('unsure', 'Not sure', 'No estoy seguro/a'),
      a('prefer-not', 'Prefer not to say', 'Prefiero no decirlo'),
    ],
  },
];

/** The per-language tally key, e.g. "2026-12-en". */
export function surveyKey(locale: Locale): string {
  return `${SURVEY_ROUND}-${locale}`;
}

export type ParsedSurvey =
  | { ok: true; locale: Locale; picks: Array<{ question: string; answer: string }> }
  | { ok: false; error: string };

/**
 * Turn a submitted form into the list of (question, answer) pairs to count.
 *
 * Everything arrives from the client, so it is untrusted. Only ids that appear in
 * SURVEY_QUESTIONS are accepted, so the tally can never contain arbitrary strings.
 * Unknown fields are ignored rather than rejected (a stale cached page should still
 * count what it can), but an unknown ANSWER to a known question rejects the whole
 * submission, because that is forged or broken input, not staleness.
 */
export function parseSurvey(form: { get(name: string): unknown; getAll(name: string): unknown[] }): ParsedSurvey {
  const lang = String(form.get('lang') ?? '');
  if (lang !== 'en' && lang !== 'es') return { ok: false, error: 'bad language' };

  const picks: Array<{ question: string; answer: string }> = [];
  for (const q of SURVEY_QUESTIONS) {
    const raw = form.getAll(q.id).map((v) => String(v));
    if (raw.length === 0) continue; // every question is optional
    if (q.kind === 'one' && raw.length > 1) return { ok: false, error: `one answer only: ${q.id}` };
    const seen = new Set<string>();
    for (const value of raw) {
      if (!q.answers.some((ans) => ans.id === value)) return { ok: false, error: `bad answer: ${q.id}` };
      if (seen.has(value)) continue; // a duplicated checkbox counts once
      seen.add(value);
      picks.push({ question: q.id, answer: value });
    }
  }

  if (picks.length === 0) return { ok: false, error: 'nothing answered' };
  return { ok: true, locale: lang, picks };
}
