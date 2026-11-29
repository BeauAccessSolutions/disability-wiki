-- Site-survey tally. See docs/deploy-feedback.md ("The site survey").
--
-- One row per (survey round + language, question, answer) holding a count. There
-- is deliberately no row per response, no IP, no hash of an IP, no cookie, no
-- session, no user agent, no referrer, no timestamp and no free text. Because no
-- row ties one person's answers together, answers cannot be cross-tabulated, and
-- privacy.md promises exactly that. Adding a column here means editing that public
-- promise first.
--
-- question = '_responses', answer = 'all' counts submissions, so each answer's
-- count can be read as a share of the people who sent the survey.
CREATE TABLE IF NOT EXISTS survey_tally (
  survey   TEXT    NOT NULL,
  question TEXT    NOT NULL,
  answer   TEXT    NOT NULL,
  count    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (survey, question, answer)
);
