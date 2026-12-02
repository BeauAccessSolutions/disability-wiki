# Changelog

All notable changes to the Disability Wiki project are documented in this file.

---

## [Unreleased]

### Added
- **New page: Laws Against Disabled People in the U.S.** (2026-12-02,
  `history/discriminatory-laws.md` + es). Ugly laws (San Francisco 1867 and Chicago 1881
  ordinances from the municipal codes; Schweik 2009), voting exclusions (Maine, Massachusetts,
  Ohio and Kentucky constitutions; *Doe v. Rowe*; NVRA; DOJ 2024 guidance; 2007–2026 changes),
  sterilization (*Buck v. Bell*), marriage, school exclusion (Pub. L. 94-142 findings),
  institutionalization (*Olmstead*), subminimum wages (FLSA 1938; 14(c) withdrawal 2025), and
  the ADA findings. Framed by *Cleburne* (Marshall) and *Tennessee v. Lane* (Souter).
- **New page: Disability and U.S. Immigration Law (1882–Today)** (2026-12-02,
  `history/immigration-exclusion.md` + es). Exclusion laws 1882–1990 quoted from the
  Statutes at Large (GovInfo scans), Ellis Island line inspection from NPS and the 1918
  Public Health Service manual, and current public charge law from the July 2026 DHS final
  rule (91 FR 45324, effective Sept. 18, 2026), USCIS Policy Manual (current as of
  Nov. 20, 2026) and the S.D.N.Y. complaint. Linked from both history indexes and the
  eugenics and immigration pages.
  Revised after two independent reviews (fact-check; legal-risk, reader and historian):
  shipping fines dated from 1903, 1924 quota detail, Section 504 basis for the disability
  protection, health ground and exemptions added, benefits and scam warnings, a section on
  how people navigated the laws, and a list of topics not yet covered.

### Fixed
- **`intersectionality/immigration-and-refugees.md` public charge section** (2026-12-02):
  said the 1891 Act first added disabled people (the 1882 Act already barred "lunatic" and
  "idiot") and that the 2022 rule still governed; it was rescinded effective Sept. 18, 2026.
- **6 held books added to the book list** (2026-12-01, `media/books.md` + es): *Elegy for
  a Disease*, *Easy Beauty*, *We're Not Broken*, *Empire of Normality*, *We've Got This*,
  *Deaf in Japan*. Notes are written from the publishers' own pages. Six shortlist titles
  remain held for lack of a description.
- **15 more books added to the book list** (2026-12-01, `media/books.md` + es): 5 under
  Neurodivergence, 5 under Anthologies & Essays, 2 under Guides & Practical, 2 under
  Disability Justice & Theory, 1 under Global History. Notes are written from publisher
  and library catalog descriptions, not from reading the books. *Own voices* is applied to
  9 entries where the retained description states it. Five candidates were held for lack
  of a description: *We're Not Broken*, *Empire of Normality*, *We've Got This*, *The Last
  Civil Rights Movement*, *Deaf in Japan*. This completes the 98-candidate shortlist
  except for 12 held titles.
- **24 memoir and illness books added to the book list** (2026-12-01, `media/books.md` + es):
  12 under Physical Disability, 8 under Chronic Illness, 4 under Deaf & Hard of Hearing.
  Notes are written from publisher and library catalog descriptions, not from reading the
  books. *Own voices* is applied to 20 entries where the retained description states the
  author's disability or illness. Three candidates were held for lack of a description:
  *Elegy for a Disease*, *Easy Beauty*, *The Mask of Benevolence*.
- **23 more books added to the book list** (2026-12-01, `media/books.md` + es): 10 under
  Specific Movements & Events, 3 under Institutionalization & Eugenics, 8 under Disability
  Justice & Theory, 2 under Anthologies & Essays. Notes are written from publisher and
  library catalog descriptions, not from reading the books. *Own voices* is applied to 6
  entries where the retained description itself states it (Mattlin, Wendell, Clare, Shew,
  Hedva, and the Wong anthology). Three candidates were held for lack of a description:
  *The Radical Lives of Helen Keller*, *Pride Against Prejudice*, *The War on Disabled People*.
- **24 books added to the book list** (2026-12-01, `media/books.md` + es): 10 under
  Institutionalization & Eugenics, 6 under Blind & Low Vision, 4 under Psychiatric
  Disability, 3 under Intellectual & Developmental, 1 under Physical Disability. Notes are
  written from publisher and library catalog descriptions, not from reading the books, and
  the page now says so. *Own voices* is applied to 10 entries where the book itself or a
  retained source shows the author writing about their own disability.
- **Schneider Family Book Award winners on the book list** (2026-12-01, `media/books.md` +
  es): the 70 winners from 2004 to 2026, listed under Young Adult (23), Middle Grade (25)
  and Picture Books (22). Winner status was checked against the American Library
  Association's award page and its press releases; the association's page mislabels four
  honor books as winners, and the releases settle those. No *Own voices* label is applied:
  the award is for the portrayal, not the author's identity.
- **Catalogue export, second release** (2026-12-01, `data/catalogue/`): 659 works (was 558),
  228 lane placements (was 132), and five new columns: `catalog_record`, `creator_sort`,
  `url_kind`, `ia_lending`, `ia_lending_checked`. The 101 new rows are the first with a
  region (Brazil, China, Sri Lanka, Mexico, India and others) and include articles, theses
  and chapters; they were checked for existence against a catalog record, not read.
  Creators are now written given name first with `; ` between names (this changes the 558
  earlier rows too), languages are codes, and a link is exported only when it points to a
  publisher, an institutional repository, a catalog or a DOI. Still data only.
- **Catalogue export for a future reading section** (2026-12-01, `data/catalogue/`): 558
  catalog-checked books on disability (1970 to present), 28 research-map lanes by name, and
  132 placements of books on lanes. It is a generated export of a privately kept working
  catalogue: only checked rows and public columns; drafts, to-do notes and unreviewed lane
  arguments stay out. Nothing is built into the site from it yet. `data/` is now skipped by
  the link, Spanish-sync and accessibility checks, since it holds data, not pages.

### Security
- **Analytics brought in line with the privacy policy** (2026-11-29, Cloudflare dashboard +
  `site/src/components/VisitCounter.astro`, `site/src/lib/analytics.ts`, `privacy.md`):
  - **Google Analytics removed.** Cloudflare's Google tag gateway had been injecting Google
    Tag Manager / GA4 into every live page at the edge (a Wiki.js-era leftover), while
    `privacy.md` said "no analytics". Turned off in the dashboard.
  - **Cloudflare Web Analytics moved from automatic to manual.** It had been auto-injected
    on every page for non-EU visitors, crisis pages included. The site now loads it itself,
    and never on crisis pages (EN + es), in the app, for browsers sending Do Not Track or
    Global Privacy Control, or for European time zones.
  - `privacy.md` now describes the visit counter and says plainly what was wrong before.
### Changed
- **GitHub links point at the new organisation** (2026-11-29, `site/astro.config.mjs`,
  `reuse.md` + es, `site/src/pages/contribute/sign-in-required.astro`, `README.md`,
  `claude.md`/`AGENTS.md`, `QUICK_REFERENCE.md`, `docs/INCIDENT_RESPONSE.md`): the repo moved
  to `BeauAccessSolutions/disability-wiki`; the header icon, the license and "open an issue"
  links, and the project docs still named the old owner. Old links redirected, so nothing was
  broken. Historical changelog entries are left as written.
- **Site survey: one more question and two honesty lines** (2026-11-29, `site/src/lib/survey.ts`,
  `site/src/components/SurveyForm.astro`, `privacy.md`): adds "who should a research
  section be written for first?" (now 8 questions). The form and the privacy policy now
  say that answers can't be found or deleted once sent, and the form promises to post
  what we learn. Survey round bumped to `2026-12b` so counts from the 7-question version
  stay separate.

### Added
- **Research-section design document** (2026-11-29,
  [`docs/research-section-design.md`](docs/research-section-design.md)): the agreed plan
  for restructuring `research/`. Internal planning doc; nothing in it is built, and every
  source it names is unverified.

### Added
- **Anonymous site survey** (2026-11-29, `/survey/` + `/es/survey/`,
  `site/functions/api/survey.ts`, `site/src/lib/survey.ts`, `site/schema/survey_tally.sql`):
  seven optional multiple-choice questions, with an email line for anything else.
  Stores only a count per answer (no row per response, no IP, cookie, ID, time or free
  text), in the existing page-feedback D1 database. Works without JavaScript. In the iOS
  app the page links out to the website instead. Linked from the contact pages;
  `privacy.md` updated to describe it. **Needs one provisioning command**
  (`docs/deploy-feedback.md`); until then submissions land on an honest
  "didn't record" page.

### Security
- **jose 5.10 → 6.2.18** (2026-11-29, `site/package.json`): the JWT library behind
  sign-in ID-token verification (`site/src/lib/auth/verify.ts`). None of the v6
  breaking changes affect our use (RS256 `jwtVerify` with a remote JWKS); the remote
  JWKS fetch now uses `fetch` on every runtime, including Cloudflare's. All 63 tests
  pass, including the forged-signature and nonce-mismatch cases, and the Pages
  Functions bundle compiles with wrangler.

### Security
- **Astro 6.4 → 7.4.13, Starlight 0.40 → 0.41.11, sharp 0.34 → 0.35.6** (2026-11-29,
  `site/package.json`, `site/astro.config.mjs`): clears every `npm audit` advisory,
  1 critical and several high (Astro AVIF-optimization RCE, devalue, sharp/libvips,
  vite, js-yaml, …), down to **0 vulnerabilities**. The site keeps the remark pipeline
  (`unified()`) and Astro 6 whitespace handling (`compressHTML: true`). Rendered output
  is unchanged across all 1,134 pages except quote marks: 609 wrong-way smart quotes
  are now correct and 44 straight quotes are now curly. Node is pinned to 22.23.5
  (`site/.nvmrc`, used by CI) because Astro 7.4 needs ≥ 22.23.4. Starlight stays on
  0.41 because 0.42+ drops Safari < 17 and the iOS app supports back to iOS 15.

### Changed
- **Claims ledger records the June crisis-number results** (2026-11-29,
  [`docs/CLAIMS.md`](docs/CLAIMS.md)): Nigeria's She Writes Woman line (0800 800 2000)
  was still marked as a suspected fabrication, but the 2026-06-10 audit had confirmed it.
  The ledger now has rows for every Priority-0 result from that audit. Crisis numbers
  are now re-verified every six months; the next pass is due 2026-12.

### Fixed
- **VA housing grants updated to FY2027** (2026-11-29,
  [`benefits/us/veterans-benefits.md`](benefits/us/veterans-benefits.md),
  [`housing/home-modifications.md`](housing/home-modifications.md) + `es/`): SAH max
  $126,526 → **$133,042**; TRA $50,961 → **$53,585** (SAH-eligible) / **$9,568**
  (SHA-eligible); added the SHA max (**$26,654**). Sources: Federal Register 2026-23354
  and VA.gov. The TRA description was also wrong: TRA pays to adapt a family member's
  home the veteran lives in temporarily, not "rental adjustments".
- **US crisis line now uses its current name** (2026-09-29,
  [`crisis/index.md`](crisis/index.md) + `es/`, [`docs/CLAIMS.md`](docs/CLAIMS.md)): the
  crisis index called it the "National Suicide Prevention Lifeline", its pre-July-2022
  name. It now reads "988 Suicide & Crisis Lifeline" (es: "Línea 988 de Prevención del
  Suicidio y Crisis"), as verified at 988lifeline.org. The number (988) did not change.
  The US hotline page ([`crisis/crisis-hotlines/north-america/united-states.md`](crisis/crisis-hotlines/north-america/united-states.md)
  + `es/`) also listed a legacy "Spanish Suicide Prevention Lifeline" at 1-888-628-9454,
  which 988lifeline.org no longer lists. It now gives the current Spanish access: call
  988 and press 2, text AYUDA to 988, or chat in Spanish.

### Changed
- **Disabled Creators Directory tables are generated from one data file** (2026-09-23,
  [`data/creators.yaml`](data/creators.yaml),
  [`scripts/creators_directory.py`](scripts/creators_directory.py), CI): every creator is
  now one entry, and the script writes all 15 tables into both the English and `es/`
  pages. Before, each row was typed twice (EN + es), and creators listed in several
  tables had different labels in each. A blocking CI step fails if a table is edited by
  hand, the data is malformed, or a new entry has no `disclosure_source` link to the
  creator's own public disclosure. The 111 pre-existing entries are marked `legacy`
  until they are sourced, and that number can only go down. Verified by round trip:
  apart from the fixes below, every one of the 126 rows renders identically, and all
  text outside the tables is byte-identical.
  Fixed during the merge: Alice Wong, Leah Lakshmi Piepzna-Samarasinha and Judy Heumann
  now show the same (fuller) label in every table. "Judith Heumann" and "Judy Heumann
  (1947-2023)" are one entry. "Genderqueer" is removed from Eli Clare's disability
  column. Rows are now sorted by name.

### Added
- **Creator suggestion form + inclusion rules for the Disabled Creators Directory**
  (2026-09-23, [`.github/ISSUE_TEMPLATE/add-creator.yml`](.github/ISSUE_TEMPLATE/add-creator.yml),
  [`media/disabled-creators-directory.md`](media/disabled-creators-directory.md) + `es/`):
  the page lists named, living people alongside their disabilities, so it now states the
  rules for inclusion. A creator must have disclosed their disability publicly themselves,
  their own words are used, and they can be removed on request with no reason needed.
  Suggestions come in through a GitHub issue form or by email with the same six-item
  checklist, so a submission arrives with a disclosure link that can be checked. This
  replaces the older, looser "Contributing" section on the page.

### Changed
- **Redundant `{#id}` heading suffixes removed from source** (2026-09-23, 50 pages, mostly
  `es/`): 346 of the 701 Wiki.js-era suffixes pinned an id identical to the one Starlight
  generates from the heading text anyway. Removed them so the source reads cleanly. The
  other 355 set an id that differs from the text slug (English anchors on Spanish headings,
  plus 4 on `transport/disabled-parking-placards.md` where repeated headings would shift the
  duplicate numbering). Those stay, handled by `site/src/remark-heading-ids.mjs`, so no
  existing deep link breaks. Verified: every heading id on all 1,133 built pages is
  identical before and after; `npm run check:links` and the strict validator pass.

### Fixed
- **Spanish "suggest an edit" link no longer 404s** (2026-09-23,
  [`site/src/components/PageFeedback.astro`](site/src/components/PageFeedback.astro),
  [`site/src/pages/contribute.astro`](site/src/pages/contribute.astro),
  [`site/public/_redirects`](site/public/_redirects)): the feedback widget on all ~249
  Spanish pages linked to `/es/contribute/`, which never existed. Both locales now link to
  the one `/contribute/` form with the page path prefilled; the form says in Spanish that
  Spanish suggestions are welcome; and `/es/contribute/*` 302s to `/contribute/*` (Starlight's
  language picker and `hreflang` tags still emit those URLs). Removed from the
  `check-dist-links` allowlist, which is now empty.
- **843 internal links no longer 404 on a `.md` suffix; `{#id}` heading anchors work**
  (2026-09-23, 55 content pages, [`site/src/remark-heading-ids.mjs`](site/src/remark-heading-ids.mjs),
  [`site/tools/check-dist-links.mjs`](site/tools/check-dist-links.mjs),
  [`scripts/validate_wiki_links.py`](scripts/validate_wiki_links.py),
  [`.github/workflows/ci.yml`](.github/workflows/ci.yml)): links written as
  `/housing/housing-rights.md#canada` shipped with the `.md` kept (764 absolute hrefs
  on 42 pages, plus 79 relative `./x.md` / `../../x.md` hrefs on 13 pages, several
  resolving to the wrong directory), and every one was a live 404. The link validator passed
  them because it resolved `.md` to the file, and it never checked relative links.
  All are now canonical absolute routes with their fragments kept. Separately, the
  Wiki.js-era `## Canadá {#canada}` heading syntax (701 headings, 69 pages) rendered
  the `{#canada}` as visible text and put it in the slug, so those anchors were dead.
  A remark plugin now applies it as the heading id. The validator now rejects `.md`-suffixed and
  relative page links. A new blocking CI step checks the built HTML: no `.md` hrefs,
  every internal href lands on a page or redirect, and every `#fragment` matches an id
  (212,049 hrefs, 0 failures). `/es/contribute/` (the Spanish "suggest an edit" link)
  is a known pre-existing 404, allowlisted until it gets its own fix.
- **"Last updated" now renders on every page, with the real date** (2026-08-21,
  [`site/tools/gen-last-updated.mjs`](site/tools/gen-last-updated.mjs),
  [`site/src/components/LastUpdated.astro`](site/src/components/LastUpdated.astro),
  [`site/astro.config.mjs`](site/astro.config.mjs), [`site/package.json`](site/package.json),
  [`.github/workflows/ci.yml`](.github/workflows/ci.yml)): `lastUpdated: true` had been
  configured since the migration and rendered on almost nothing. Two independent causes.
  Starlight dates pages with one `git log -- src/content/docs`, keyed by the paths git lists
  under that prefix; our content lives behind directory symlinks, so git never lists those
  files and no date appears — while the handful of individually-symlinked root files showed
  the *symlink's* commit date (June 11). Separately, Cloudflare Pages builds from a shallow
  clone, where every file's last commit is HEAD, so the live root pages claimed "Aug 21" —
  the day of the latest deploy. A pre-build generator now resolves real paths, runs the git
  log against them, and unshallows the clone first when needed; a `LastUpdated` override
  reads the resulting map. It fails closed: if history is genuinely unavailable it writes an
  empty map and no date renders — a missing date is honest, a wrong one is not. Verified:
  552 pages dated in a local build with the correct dates (e.g. the Canada benefits page
  says Aug 17, its last edit), plus simulated shallow clones for both the recoverable and
  unrecoverable cases. CI checks out full history so it renders dates deterministically.
  The translation skill's instruction to hand-translate a `*Last updated:*` footer is
  replaced with "don't" (both harness mirrors). Frontmatter `date:`/`dateCreated:` remain
  as inert Wiki.js leftovers — stripping them across 540 files would itself bump every
  page's real last-updated to the day of the sweep.
- **Link validator now checks Spanish pages; 60 broken es/ links repaired** (2026-08-20,
  [`scripts/validate_wiki_links.py`](scripts/validate_wiki_links.py), 12 `es/` pages):
  the validator excluded `es/` entirely, so a broken `/es/*` link shipped silently past
  the `--strict` CI merge gate — confirmed empirically with a link to a nonexistent es
  page that validated clean. The validator now scans `es/` as a separate tree with its
  own report section and totals (the English 0-broken baseline stays comparable), and
  `--strict` fails on broken links in either tree; `/es/<path>` resolves to
  `es/<path>.md` while `/<path>` links from es pages resolve to the English tree. The
  new check surfaced 60 pre-existing broken Spanish links, all fixed: 54 stale flat
  Wiki.js-era slugs (`/es/benefits/us-ssi.md` → `/es/benefits/us/ssi`, etc., mostly in
  `es/conditions/`) and 6 links to the never-translated `/es/foundations/welcome`,
  retargeted to the English `/foundations/welcome` until a Spanish translation lands
  (follow-up task spawned). Both trees now validate at 0 broken links.

### Added
- **Spanish sync gate, blocking for crisis pages; four crisis pages synced** (2026-08-21,
  [`scripts/check_es_sync.py`](scripts/check_es_sync.py), [`.github/workflows/ci.yml`](.github/workflows/ci.yml),
  `es/crisis/abuse/recognizing-violence.md`, `es/crisis/disabled-crisis-support.md`,
  `es/crisis/emergency/medical-cards.md`, `es/crisis/emergency-disaster-preparedness.md`):
  the wiki keeps a near-complete `es/` mirror, but nothing noticed when an English page changed
  and its Spanish twin did not. A scan found eight drifted pairs, four of them crisis pages whose
  English versions gained "Where to go next" closers and a worked medical-card example on
  2026-07-19 that Spanish readers never got. The checker compares last-commit dates per pair and
  fails CI only under `crisis/` (a stale Spanish hotline page is the failure the offline precache
  exists to prevent); elsewhere it reports. The four crisis pages are synced in this change, so
  the gate is blocking from day one rather than advisory-with-a-backlog. The lone hand-written
  "Last updated: January 2026" footer (EN and ES disaster-preparedness page) is removed; it was
  seven months stale and the site's automatic date is being fixed separately.
- **Index-parity backlog cleared; checker promoted to blocking** (2026-08-20, 18
  section `index.md` files across EN + ES,
  [`.github/workflows/ci.yml`](.github/workflows/ci.yml)): listed all ~99 pages the
  parity checker still reported unlisted after PR #93, in each index's existing entry
  style, in both languages — conditions (EDS/POTS/MCAS/autistic burnout/invisible-
  fluctuating-episodic as a new "Specific Conditions" group), crisis (regional and
  country hotline pages surfaced as a compact directory under Global Crisis Hotlines,
  the two abuse sub-guides, both preparedness pages and medical cards now listed in
  both locales, resolving an EN/ES asymmetry where each language linked a different
  preparedness page), foundations (three identity/epistemic pages; the "Welcome"
  entry had duplicated the how-to-use-this-wiki link and now points at
  `/foundations/welcome`; the ES entry followed once the Spanish welcome
  translation landed), glossary (the Technical Contribution Guide, which the
  index had conflated with `/start/contribute`), healthcare (all seven bias/
  navigation pages), history, professionals, rights (the three new self-advocacy
  pages, with the index's inline "file a complaint"/"find legal aid" pointers
  retargeted from the generic advocacy page to the dedicated ones), and tech. Every
  added `/es/` link was verified against a file on disk (the link validator skips
  `es/`). No allowlist entries were needed: every omission was drift, not curation.
  With the checker at zero, the CI step flips from advisory to `--strict` blocking,
  so an unlisted new page now fails the PR instead of drifting silently.
- **Spanish translation of the foundations welcome page** (2026-08-20,
  [`es/foundations/welcome.md`](es/foundations/welcome.md)): closes the follow-up
  spawned by the validator fix above. The six links in
  [`es/start/faq.md`](es/start/faq.md) and
  [`es/start/disability-culture--pride.md`](es/start/disability-culture--pride.md)
  that were interim-retargeted to the English `/foundations/welcome` now point back
  to `/es/foundations/welcome`. Translated with the project glossary and conventions
  (English slugs, `/es/` link rewriting, sentence-case headings); verified with the
  now es-aware `validate_wiki_links.py --strict` plus a full site build.
- **Index-parity checker + page-wiring step in the authoring skill** (2026-08-18,
  [`scripts/check_index_parity.py`](scripts/check_index_parity.py),
  [`scripts/index_parity_allowlist.txt`](scripts/index_parity_allowlist.txt),
  [`.github/workflows/ci.yml`](.github/workflows/ci.yml),
  `.claude/skills/disability-wiki-page/SKILL.md` + its `.agents/` mirror): the sidebar
  autogenerates but section `index.md` pages do not, and nothing noticed the drift —
  seven pages were found unlisted on 2026-08-18, and the new checker's first full scan
  found roughly 115 unlisted pages across EN and ES. The checker diffs every index
  against the pages on disk using nearest-index ownership (sub-indexes own their
  subtrees), normalizes legacy `.md`-suffixed links and the `Rights/`-vs-`/rights/`
  case split, skips drafts, and supports an explicit allowlist for deliberately
  curated hubs. Wired into CI as advisory (like the a11y check) until the backlog is
  cleared; `--strict` exits nonzero for later promotion. The authoring skill gains a
  "Wire the page in" section so new pages get listed at creation time, including the
  warning that `validate_wiki_links.py` skips the `es/` tree entirely.
- **Spanish translation of the pacing page** (2026-08-18,
  [`es/daily-living/pacing-and-energy-management.md`](es/daily-living/pacing-and-energy-management.md)):
  closes the last Spanish gap in `daily-living/`, which was the only English page in that
  directory without a counterpart. It mattered more than most: pacing is one of only two
  pages in the content backlog with *measured* demand behind it, so its absence in Spanish
  was among the costlier gaps. Numbers were diffed against the English source to confirm
  none drifted in translation, and the load-bearing distinctions are preserved intact,
  including the PEM-versus-non-PEM split the page opens with, Workwell's caution against
  the age-based heart-rate formula, and the NICE NG206 wording that says "energy
  management" rather than "pacing".

- **Codex agent tooling tracked in-repo** (2026-08-18, `AGENTS.md`, `.agents/skills/`,
  `.codex/hooks.json`): mirrors the existing `.claude/` config for non-Claude harnesses,
  consistent with the convention already encoded in `.gitignore` (which un-ignores
  `.claude/skills/` and `.claude/settings.json`). None of it publishes. Committed as
  A blanket `claude` to `Codex` find-replace had left seven broken internal paths
  pointing at `.Codex/`, a directory holding only `hooks.json`; these are corrected so
  mirror-relative paths resolve to `.agents/skills/`, while statements describing the
  real repo config (`.claude/launch.json`, the `.gitignore` rule) correctly say
  `.claude/` again. The find-replace had also dropped the bas-platform LESSONS import
  and mangled the shared-lessons home path; both are restored.
- **Three Tier-1 backlog pages drafted for review** (2026-08-18,
  [`foundations/adjusting-to-acquired-disability.md`](foundations/adjusting-to-acquired-disability.md),
  [`transport/disabled-parking-placards.md`](transport/disabled-parking-placards.md),
  [`benefits/us/working-while-on-disability.md`](benefits/us/working-while-on-disability.md)):
  the three highest-confidence remaining gaps from `CONTENT_GAPS_2026-06-05.md`, after
  reconciling that backlog against the current tree (pacing, autistic burnout, and ADHD
  medication access have since been built). Adjusting to a Newly Acquired Disability closes
  a real routing hole: six pages already send "newly disabled" readers toward a page that
  did not exist. Working While on Disability carries every 2026 SSA figure verified against
  ssa.gov directly rather than from secondary sources, and Disabled Parking Placards quotes
  the six federal criteria in 23 CFR 1235.2(b) verbatim, since the common belief that
  placards are "for wheelchair users" is wrong in both directions. A pre-publish slop
  sweep caught one unsourced load-bearing claim on the adjusting page (an asserted
  temporal peak in suicide risk after acquiring a disability); the elevated risk is now
  cited to CDC and the unsupported temporal claim removed, carrying CDC's own
  "limited data" caveat through rather than dropping it. The placards page's Canada
  section now names the four largest provinces with individually verified official links
  (Ontario, Quebec, BC, Alberta), including that BC's program is run by SPARC BC, a
  nonprofit, rather than a government agency, and that Alberta's 50 metre threshold is
  materially shorter than the US federal 200 foot criterion. Spanish counterparts added
  for all three pages.
- **Long-Term Disability Insurance page, EN + ES** (2026-08-18,
  [`benefits/long-term-disability-insurance.md`](benefits/long-term-disability-insurance.md),
  [`es/benefits/long-term-disability-insurance.md`](es/benefits/long-term-disability-insurance.md)):
  a verified gap. Searches for "long-term disability insurance", "own occupation",
  "independent medical exam", and "income protection" returned nothing across the whole
  content tree; the only non-SSDI "disability insurance" matches were Australia's NDIS.
  Private income-replacement insurance sat in the hole between `benefit-denials-and-appeals`
  (government benefits) and `healthcare/insurance-claims-appeals` (medical claims), even
  though for many working people it is the main thing replacing income after they stop
  working. Covers how LTD differs from government benefits, ERISA and the closed
  administrative record, the disability-specific protections in 29 CFR 2560.503-1, Canada's
  contract-claim posture and short provincial limitation periods, the patterns insurers
  apply (own-occupation switch, mental health caps, offsets, IMEs, surveillance), and
  practical steps to protect a claim. Every regulatory statement was checked verbatim
  against the current eCFR text rather than paraphrased from memory, no Canadian limitation
  period is stated as a number (they vary and the start date is contested), and the page
  carries an explicit not-legal-advice section.
- **External Link Policy page, EN + ES** (2026-08-18,
  [`start/link-policy.md`](start/link-policy.md),
  [`es/start/link-policy.md`](es/start/link-policy.md)): the wiki keeps receiving
  SEO link-building outreach (two law firms in one week), and every decline was being
  written from scratch. The page states the standing rule — primary official sources
  and disability-led organizations only; no commercial content marketing, middleman
  pages, or affiliate/SEO content — and answers outreach senders directly, so a
  decline is now a one-line reply with a link. Cross-linked from both contribute
  pages. Also invites readers to suggest primary sources, especially from outside the
  US and Europe.

### Changed
- **Wrap-up fixes: YAML frontmatter gate + stale skill claim corrected** (2026-08-20,
  `.claude/skills/spanish-wiki-translation/scripts/check_translation.py` + `.agents/` mirror,
  `.claude/skills/disability-wiki-page/SKILL.md` + mirror): the translation validator now
  parses each page's frontmatter with the same strictness as the site build, because an
  unquoted colon in a translated description broke the build this session despite the rule
  being documented — a gate at the moment of risk beats re-stated prose. Tested both
  directions (clean page passes; unquoted colon flagged). Also corrected the page skill's
  "Wire the page in" note, which still claimed `validate_wiki_links.py` skips the `es/`
  tree; since #94 it validates Spanish links too.

- **Home page: direct entry point for newly disabled readers, EN + ES** (2026-08-18,
  [`home.md`](home.md), [`es/home.md`](es/home.md)): the "Get Started" section offered
  only conceptual paths (foundations overview, disability models). The adjusting page
  exists because six pages funneled "newly disabled" readers toward nothing, and the
  home page is the biggest funnel of all. It now opens Get Started with a direct
  "Newly disabled?" line pointing at the adjusting page, in both languages.
- **Section indexes caught up with the content; 1619(b) misplacement fixed** (2026-08-18,
  [`benefits/index.md`](benefits/index.md), [`transport/index.md`](transport/index.md),
  [`daily-living/index.md`](daily-living/index.md), [`foundations/index.md`](foundations/index.md),
  and their `es/` counterparts): the sidebar autogenerates, but the hand-written section
  indexes had drifted — none of the recent pages (Working While on Disability, LTD,
  parking placards, adjusting to acquired disability) were listed, and neither were three
  older ones (`proving-disability`, `poverty-and-benefits-trap`, `mobility-aid-stigma`).
  All seven added in both languages, with quick-start entries, and the foundations
  "newly disabled and feeling overwhelmed" quick link now leads with the adjusting page.
  One factual correction rode along in both languages: the benefits index listed Section
  1619(b) under SSDI work incentives, but it is an SSI provision (per the SSA Red Book);
  moved and reworded. Also noted for the record: `validate_wiki_links.py` skips the `es/`
  tree entirely, so the added Spanish links were verified by hand — a validator extension
  is queued as a follow-up task.
- **Driving page: primary sources linked for all four countries** (2026-08-17,
  [`transport/driving-and-adaptive-driving.md`](transport/driving-and-adaptive-driving.md),
  [`es/transport/driving-and-adaptive-driving.md`](es/transport/driving-and-adaptive-driving.md)):
  the page was substantive but linkless — org names sat as bare text and the Canada
  section cited nothing. Added verified links: ADED, NMEDA, NHTSA Adapted Vehicles, the
  JAN state-VR directory, and the VA adaptive-equipment program (US); CCMTA NSC-6, the
  CMA Driver's Guide, the CAOT directory, and the CRA gasoline tax refund (Canada);
  Driving Mobility, GOV.UK medical-conditions reporting, and Motability (UK); Austroads
  Assessing Fitness to Drive and the NDIS (Australia). Also removed the "Help Build This
  Page" block with its broken `[contribution form]` placeholder. Every URL verified live
  (curl, or a real-browser check for the four bot-blocked sites). Spanish page synced.
- **Canada benefits page: primary sources linked, CDB status corrected** (2026-08-17,
  [`benefits/canada/benefits.md`](benefits/canada/benefits.md),
  [`es/benefits/canada/benefits.md`](es/benefits/canada/benefits.md)): the page had zero
  external links — the thinnest-sourced benefits page. Added official canada.ca links for
  CPP-D, the Canada Disability Benefit, the DTC, the RDSP, and the Canada caregiver amount,
  plus a new CRA subsection (disability supports deduction, home accessibility expenses,
  federal gasoline excise tax refund). Corrected the stale "when implemented" hedge on the
  Canada Disability Benefit — it launched, with payments beginning July 2025. All URLs
  verified against canada.ca; Spanish page synced in the same change. (Prompted by
  link-building outreach from a law firm — the guide didn't meet the primary-source bar,
  but the primary sources it cited did.)

### Added
- **"Was this page helpful?" — an anonymous per-page tally** (2026-07-27,
  [`site/src/components/PageFeedback.astro`](site/src/components/PageFeedback.astro),
  [`site/functions/api/feedback.ts`](site/functions/api/feedback.ts),
  [`privacy.md`](privacy.md), [`docs/deploy-feedback.md`](docs/deploy-feedback.md)):
  the wiki's known failure mode is confident wrong detail in areas that are hard to check, and
  a page that reads fluently while being useless looks identical to a good one from the inside.
  A thumbs-down is the cheapest way for a reader to say a page needs a human to look again.
  **Two integers per page is the entire record** — no IP (not hashed, not truncated), no cookie,
  no session, no identifier, no per-vote timestamp, and deliberately **no free-text box**, because
  on this site a comment field collects disclosures about people's health and safety that the
  project should not be holding. The consequence is stated rather than hidden: with no identifier
  there is no server-side deduplication, so the counts are a pointer for a human, not a metric.
  **The privacy policy was rewritten in the same change**, not left to quietly rot — the bold
  "Nothing" claim would have become untrue the moment a vote was transmitted, and on a site whose
  audience is unusually sensitive to being tracked that is not a detail to paper over. Every other
  surface repeating the claim was corrected too (`start/app.md`, `CONTRIBUTING.md`), and the App
  Review notes gained an explicit answer for the reviewer, since the linked policy changed while
  build 7 was in review.
  **Not on crisis pages** — same call as the install announcement, for a stronger reason: someone
  reading a hotline list may be in acute distress and does not owe anyone a review. **Not in the
  app** — the action is a relative `/api/` path, which under `capacitor://` is the 404 that ate
  contribute drafts, so it is gated off natively. It is a real `<form>`: with no JavaScript it
  POSTs and the endpoint 303s back, so the vote still counts. Storage is Cloudflare D1 (the
  platform already in use, no new vendor); until the binding is provisioned the endpoint returns
  503 and the widget says the answer did not record rather than showing a thank-you for a vote
  that went nowhere.
- **The site's unit tests now run in CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)):
  they existed and **nothing executed them** — including `resolve.test.ts`, which covers the
  fail-closed gate deciding whether an unauthenticated contribution can be written. A security
  test nobody runs is a comment. 50 tests, blocking, plus new coverage for the feedback
  endpoint's path validation (the guard between an open POST route and both arbitrary rows and
  an open redirect on the no-JS path).

- **The OTA client's decision logic is now unit-tested** (2026-07-26,
  [`app/ota-core/`](app/ota-core/), [`.github/workflows/ci.yml`](.github/workflows/ci.yml)):
  the Swift client had **zero** automated coverage for its entire life — no test target, `0`
  `Test` references in the Xcode project — while the publish side had three checks. That is how
  it shipped a content-update channel that could never deliver a single update, and how an
  `ISO8601DateFormatter` bug silently disabled the guard against a stale edge cache rolling
  crisis content *backwards*. Flagged as F-3 by the
  [2026-07-26 slice audit](https://github.com/BeauAccessSolutions/bas-platform/blob/main/docs/testing/disability-wiki-ota-channel-audit-2026-07-26.md).
  The pure logic — manifest decoding and its safety invariants, timestamp parsing, blob
  addressing, and the failure taxonomy — moved to `app/ota-core`, a **Foundation-only** Swift
  package with no CryptoKit, Capacitor, or UIKit, which is what makes `swift test` runnable
  without a device. The iOS target compiles that same file directly, so there is one definition
  rather than a copy that drifts from the shipped one. 27 tests, blocking in CI. **Both
  regression tests were verified to actually fail against the original code** (reverting the
  fractional-seconds fix → 2 failures; collapsing the outcome taxonomy → 5) — a test that cannot
  fail is decoration, and an always-passing check is the exact failure mode being fixed here.

### Fixed
- **Cloudflare had been discarding `site/wrangler.jsonc` on every build since it was added**
  (2026-07-28, [`site/wrangler.jsonc`](site/wrangler.jsonc), [`site/.nvmrc`](site/.nvmrc),
  [`docs/deploy-feedback.md`](docs/deploy-feedback.md),
  [`docs/deploy-contribution-backend.md`](docs/deploy-contribution-backend.md)): the file was
  missing the required `pages_build_output_dir` property, so every deploy logged *"A Wrangler
  configuration file was found but it does not appear to be valid … **Skipping file and
  continuing**"* and used the dashboard's variables instead. Because the two copies held identical
  values, nothing ever looked broken — the project believed it was in wrangler-managed mode while
  running entirely on the dashboard. It surfaced only when the D1 binding from the entry below
  shipped and `/api/feedback` still returned 503 from config that read correctly in the repo *and*
  in the dashboard UI. **Three surfaces agreed with the wrong story and one told the truth:** the
  committed config looked right, the dashboard's *"managed through wrangler.toml"* banner (which
  appears on file **detection**, not validity) confirmed it, and CI was green because CI never
  inspects the deployment. The build log said otherwise, and the deployment's *Functions* tab
  showed an empty Bindings card. Also removes the `assets` block (a Workers-only key that is
  invalid in a Pages config and never took effect), declares bindings and vars explicitly for the
  preview environment rather than assuming inheritance, and adds `site/.nvmrc` — with the file now
  valid the dashboard's `NODE_VERSION` goes inert, and the build should not depend on a variable
  this change is deliberately switching off. Reverting this commit restores the previous behaviour
  exactly, since it returns the file to being ignored.

- **The page-feedback D1 binding must live in `wrangler.jsonc`, not the dashboard** (2026-07-27,
  [`site/wrangler.jsonc`](site/wrangler.jsonc), [`docs/deploy-feedback.md`](docs/deploy-feedback.md)):
  the runbook shipped with the feature said to add the binding in the Pages dashboard. That is
  wrong here, and wrong in a way that looks right — because `site/wrangler.jsonc` exists, Cloudflare
  is in wrangler-managed mode and **silently drops dashboard-set bindings and plaintext vars**. The
  repo already recorded this (it is why `/api/auth/*` 404'd after every redeploy); the guidance
  simply wasn't applied to the binding being documented. Two dashboard actions that both look
  correct and both fail are now written down: adding `PAGE_FEEDBACK` under *Environment variables*
  makes it a **string**, which is truthy — so the endpoint's "not configured" guard passes and
  `.prepare()` then throws, turning an honest 503 into a confusing 500 — and a dashboard D1 binding
  is ignored outright. Encrypted Pages *Secrets* remain the exception and still apply, which is how
  `OTA_SIGNING_KEY` works. Binds by `database_id` rather than name, because an identically-named
  orphan database exists in the other Cloudflare account.
  *(Correct but not sufficient: the config file it moved the binding into was itself being
  discarded — see the entry above. The claim that this repo was in wrangler-managed mode was false
  at the time it was written.)*

- **The post-merge deploy probe went red on a healthy deploy** (2026-07-27,
  [`site/tools/check-live-deploy.mjs`](site/tools/check-live-deploy.mjs)): the blob check treated
  "a new manifest is live" as "the deployment finished", but Cloudflare Pages serves a deployment's
  assets per-PoP, so for a short window the manifest is up while a blob it references still 404s at
  whichever edge you hit. On the PR #79 merge it failed on a crisis-page blob that returned **200
  moments later** with the channel healthy. A blocking check that cries wolf trains people to ignore
  it — which is precisely the failure this job exists to prevent — so the blob check now keeps
  retrying inside its existing budget and only reports at the deadline. The timeout message also
  distinguishes "never published" from "published but the channel never verified": different causes,
  different fixes, and the second one is not a dead Pages hook.

- **A corrupted crisis hub could keep serving, and rollback had never been tested** (2026-07-26,
  [`app/ota-core/`](app/ota-core/), [`app/ios/App/App/OTAUpdater.swift`](app/ios/App/App/OTAUpdater.swift)):
  the launch-time check hashed "whichever three crisis pages sort first", which samples the
  alphabet rather than what matters — `/crisis/index.html`, the crisis hub, sorts after every
  `/crisis/<topic>/` page and so was **never checked**. Confirmed on a simulator: corrupting the
  hub left the app happily serving the corrupted root. The hubs (EN + ES) are now always probed,
  plus deep pages for spread; it remains a deliberate spot check, because a reader waits on it.
  Alongside that, the content-root state machine — pointer chase, validation, rollback,
  new-binary-wins, activation, pruning — moved to `OTAContentStore` in `OTACore` behind an
  injected content directory, bundle root and hasher. **Rollback was the one chain link the
  [2026-07-26 audit](https://github.com/BeauAccessSolutions/bas-platform/blob/main/docs/testing/disability-wiki-ota-channel-audit-2026-07-26.md)
  had to mark `UNVERIFIED`** — last proven before the refactor that rewrote it, with no way to
  exercise it short of corrupting a real device. It now has 18 integration tests against a real
  temp filesystem (corrupt current → promote previous → never retry the bad root; both corrupt →
  revert to bundle and clear state; newer bundle discards OTA state; activation keeps exactly
  current + previous), **and** was verified end to end on a simulator against production content:
  a staged update activated, was corrupted, and the corrupt root was rejected and removed on the
  next launch. Suite now 51 tests.

- **Two concurrent OTA checks could activate an incomplete content root** (2026-07-26,
  [`app/ota-core/`](app/ota-core/), [`app/ios/App/App/OTAUpdater.swift`](app/ios/App/App/OTAUpdater.swift)):
  the update check has two entry points — app launch and the status sheet's *Check for updates
  now* — and they shared one `versions/staging` directory with no lock, flag, or task handle
  between them. A reader who tapped "check now" during a launch-time download (an invitation the
  sheet makes explicitly, and the natural move for someone who just reconnected) could have the
  second run wipe the first's partial work mid-stage; because launch validation is a four-file
  spot check, the resulting **incomplete root could pass and activate — and keep passing**, until
  the next successful update. F-2 from the
  [2026-07-26 slice audit](https://github.com/BeauAccessSolutions/bas-platform/blob/main/docs/testing/disability-wiki-ota-channel-audit-2026-07-26.md).
  Checks are now single-flight: a second caller **attaches** to the run already in progress rather
  than starting a rival one, and is answered when it finishes — dropping the completion instead
  would make "check now" silently do nothing, which is how a broken channel stays invisible.
  Staging directories are per-run (`staging-<uuid>`) with leftovers swept, so even a future third
  entry point cannot collide. And before any root can be activated, every path the manifest
  promises is confirmed present at the promised size — the exhaustive check runs off the launch
  path, so the cheap four-file check a reader waits on stays cheap. The guard lives in
  `OTACore` as `OTASingleFlight` precisely so it could be tested: 6 tests including a
  200-iteration concurrent race, **3 of which fail against the unguarded code**.

- **OTA updates could silently reinstate the in-app contribute dead-end** (2026-07-26,
  [`site/src/pages/contribute.astro`](site/src/pages/contribute.astro),
  [`app/tools/verify-bundle.mjs`](app/tools/verify-bundle.mjs),
  [`app/tools/build-release.sh`](app/tools/build-release.sh); `app/tools/native-contribute.mjs`
  deleted): the app's `/contribute` page was made safe by **rewriting the bundled HTML after
  `cap copy`** — the web page's forms POST to a relative `/api/contributions` that 404s under
  `capacitor://`, eating whatever the reader typed. That rewrite gave one URL two different
  correct bodies, which is precisely what a content-hash update channel cannot express: the page
  is in the OTA manifest, so the first update whose bytes differed from the bundle's downloaded
  the web version **over** the hand-off and permanently reinstated the dead-end — it never
  self-healed, because later diffs ran against the OTA root's own manifest. Not hypothetical when
  found: the reuse-footer shipped the previous day changed the bytes of all 1110 HTML pages, so
  it was already armed to fire on TestFlight build 7's first update. Surfaced by the
  [2026-07-26 vertical-slice audit](https://github.com/BeauAccessSolutions/bas-platform/blob/main/docs/testing/disability-wiki-ota-channel-audit-2026-07-26.md)
  (F-1, P1). The page now ships **one** body containing both the forms and the hand-off card and
  chooses at runtime, using the same Capacitor gate the install announcement already uses — so the
  bundle and the OTA payload are byte-identical and cannot diverge. `native-contribute.mjs` and
  its release step are gone; `verify-bundle` now asserts the card **and** its gate are present
  (both halves, since a card without a gate is invisible in-app and a gate without a card hides
  the forms and leaves nothing), with self-tests for each. Also fixes the hand-off button
  rendering as three widely-spaced lines at narrow widths — the old inline styling gave every
  wrapped line a 44px box.

### Added
- **The wiki now has a licence — CC BY-SA 4.0 for content, MIT for code** (2026-07-25,
  [`LICENSE`](LICENSE), [`LICENSE-CONTENT`](LICENSE-CONTENT), [`CONTRIBUTING.md`](CONTRIBUTING.md),
  [`reuse.md`](reuse.md),
  [`es/reuse.md`](es/reuse.md), [`docs/contribution-model.md`](docs/contribution-model.md)):
  the repo had no licence of any kind, which under default copyright meant **all rights
  reserved** — the legal opposite of the project's purpose. A disability org reprinting
  the hotline list in a pamphlet, or a caseworker redistributing the SSI page, had no
  permission to do it. Content is now CC BY-SA 4.0 (copy, reprint, translate, adapt,
  commercially too; credit us and keep your version open), code is MIT. Split
  deliberately: MIT reads oddly applied to prose and CC is a poor fit for source.
  **ShareAlike over plain CC BY was the deliberate call**: because CC BY-SA is
  irrevocable and derivatives must carry the same terms, this content can never be made
  proprietary, paywalled, or closed — by a future maintainer or the current one. That
  promise is part of what the project offers contributors in exchange for hard-won
  practical knowledge. Its usual cost — institutional reusers who can't relicense their
  own materials — is much smaller here than it looks, because **facts aren't
  copyrightable**: a clinic or agency that just wants the hotline numbers, hours, or
  income limits is unaffected by any of this. ShareAlike binds copying the *writing*.
  A `/reuse` page (EN + ES) says all of this in plain language, and every page footer
  carries a one-line notice — a licence nobody sees does not get used, and someone
  deciding whether they may reprint a hotline list will not go looking for a LICENSE
  file in a git repo. The page asks reusers to **date their copy and re-check crisis
  information before each print run**: a stale copy that looks current can send someone
  to a disconnected number, which is worse than no copy.
  Licensed only after a provenance pass — the published pages are original prose plus
  uncopyrightable facts (numbers, hours, limits); the few third-party citations are US
  federal material (public domain), and quoted material is explicitly carved out.
  **Also closes the inbound gap**: the contribution model now specifies inbound =
  outbound, with the requirement that the licence be shown at the point of submission
  and recorded per row. Contributions had no stated licence at all, and relicensing a
  wiki after contributions land means finding every contributor.

### Security
- **Merges that don't publish are now a red X, not a silent gap** (2026-07-23,
  [`site/tools/check-live-deploy.mjs`](site/tools/check-live-deploy.mjs),
  [`.github/workflows/ci.yml`](.github/workflows/ci.yml),
  [`docs/INCIDENT_RESPONSE.md`](docs/INCIDENT_RESPONSE.md)): the GitHub→Cloudflare
  Pages trigger died silently on ~2026-07-19 and nothing noticed — crisis-content
  sourcing fixes (#55/#56) and the app remediation stack sat merged-but-unpublished
  for 4 days while production served PR #54, with every existing check green.
  Recovery was a manual signed build + `wrangler pages deploy` (live again
  2026-07-23 14:24 UTC, verified: BJS figure, freshness banner, signed OTA
  manifest all serving). New `verify-live-deploy` CI job (blocking, post-merge):
  polls the live `/ota/manifest.json` until it serves the merged commit — or a
  newer deploy — with a valid ed25519 signature, so a dead deploy hook or a
  missing `OTA_SIGNING_KEY` fails the merge loudly within 10 minutes. Runbook for
  the stale-site case (detect → distinguish → rescue-deploy → root-cause) added to
  the incident response doc.

### Fixed
- **The crisis index told native-app readers to install the app** (2026-07-25,
  [`crisis/index.md`](crisis/index.md), [`es/crisis/index.md`](es/crisis/index.md)):
  the offline note read *"If you add this wiki to your home screen … [How to install
  it →]"*. Inside the app that is an instruction to install something the reader is
  already using — the same defect [#70](https://github.com/BeauAccessSolutions/disability-wiki/pull/70)
  fixed in `AppBanner.astro`, surviving in content where the component's runtime
  native check can't reach it. It sat on the crisis section a reviewer or a reader in
  crisis is most likely to open.
  Removed the install call-to-action rather than gating it, because `AppBanner.astro`
  already suppresses the install announcement on `crisis/` + `es/crisis/` on the
  stated grounds that *someone reading a crisis page now is least able to act on
  "install an app"* — the prose contradicted a decision the component had already
  made. The offline promise is also now **unconditional**: it previously read as
  though offline access depended on installing, when the service worker precaches
  every crisis page on first visit either way (69 precached URLs, unchanged).
- **The app's signed OTA content channel could never deliver an update** (2026-07-25,
  [`site/tools/gen-ota-manifest.mjs`](site/tools/gen-ota-manifest.mjs),
  [`site/public/_headers`](site/public/_headers),
  [`app/ios/App/App/OTAUpdater.swift`](app/ios/App/App/OTAUpdater.swift),
  [`app/tools/build-release.sh`](app/tools/build-release.sh)): this is the path a
  corrected crisis hotline number takes to installed apps without an App Store
  release, and on a real device (TestFlight build 6) it had never once activated.
  The client downloaded each changed file from its site URL, but Cloudflare
  **rewrites html at the edge** — Email Obfuscation replaces `mailto:` links, Bot
  Management injects a `__CF$cv$params` script — so the bytes never matched the
  sha256 in the signed manifest and every update aborted on its first html file.
  A crisis-number fix *is* an html change, so the channel was dead for exactly the
  content it exists to carry. (`_headers` and `_redirects` were also in the manifest
  but 404 — Pages consumes them as config.) The publish side now republishes every
  file under the hash of its own bytes at `/ota/blobs/<first2>/<sha256>`, pinned to
  `Content-Type: application/octet-stream` so no html transform can touch it;
  manifest schema 2 carries the blob path and clients refuse a manifest without one
  rather than fall back to corruptible path fetches. Integrity is unchanged (hashes
  still come from the signed manifest); blobs are hard links, so dist gains no disk,
  and `build-release.sh` strips them from the app bundle. Also fixed:
  `ISO8601DateFormatter` silently failed on the manifest's fractional-second
  timestamps, which had disabled the "never move backwards" guard against a stale
  edge cache rolling crisis content back.
- **The post-merge deploy probe passed while the update channel was dead** (2026-07-25,
  [`site/tools/check-live-deploy.mjs`](site/tools/check-live-deploy.mjs)): it proved the
  live manifest was fresh and signed, which is not the same as an app being able to
  apply an update — and for two days it went green on both counts while no installed
  app could. It now also pulls a sample of crisis pages through the blob store from
  **production** (the only surface where Cloudflare's html rewriting is on; a
  `*.pages.dev` preview and `wrangler pages dev` both serve unrewritten origin bytes,
  which is what made this invisible) and fails if any byte differs from its signed
  hash. `--channel-only` runs the same check on demand — the health check to reach for
  when someone reports stale content inside the app. The polling mode also narrates
  itself now (it used to sit silent for up to 8 minutes, which read as a hung process
  when run from a feature branch whose SHA production will never serve).
- **The app reported every OTA failure as "offline or unavailable"** (2026-07-25,
  [`app/ios/App/App/OTAUpdater.swift`](app/ios/App/App/OTAUpdater.swift),
  [`app/ios/App/App/NativeAffordances.swift`](app/ios/App/App/NativeAffordances.swift)):
  the content-status sheet collapsed a dead network, a down server, a rejected
  signature, a failed integrity check and a full disk into one misleading string —
  which is why a permanently-broken update channel looked like a phone with bad
  signal for two days. The sheet now names the actual outcome (up to date /
  downloaded and verified / no internet / could not reach the site / signature did
  not verify / a file did not match its signature / could not be saved) with a
  technical detail line, tells you when a verified update is waiting for a restart,
  and shows the result of a "check now" instead of firing it off silently. Debug
  builds dump the same text to stdout at launch.
- **The native app no longer tells its own users to install the app** (2026-07-25,
  [`site/src/components/AppBanner.astro`](site/src/components/AppBanner.astro)): the
  install announcement was gated only on `!isCrisis`, with no native check, so inside
  the iOS app every non-crisis page — including the home page it cold-launches to —
  showed "Add Disability Wiki to your home screen … A native app is on the way. How to
  install", linking to `/start/app`. Found on a real device against TestFlight build 6,
  where it reads as an update prompt stacked on the app you already have. The component
  carries two banners with opposite platform targeting; the freshness notice was
  correctly app-only, the announcement was not web-only. Now suppressed at runtime via
  the same `Capacitor.isNativePlatform()` / `capacitor:` check, set in the pre-paint
  script so nothing flashes. Website behaviour unchanged.
- **Descriptive link text on higher-education resource links** (2026-07-23,
  [`education/higher-education.md`](education/higher-education.md),
  [`es/education/higher-education.md`](es/education/higher-education.md)): six links
  (3 EN + 3 ES) used a bare `www.` URL as their visible text, which VoiceOver reads
  aloud as a URL rather than a name. Every other entry in the same list already uses a
  plain domain after a bold org name; these just kept the `www.` prefix (and one a full
  path). Normalized to match — this clears the only non-emoji finding in the content
  accessibility audit, so the descriptive-link-text baseline is now zero.

### Added
- **Medication-and-swallowing note on the cooking page** (2026-07-23,
  [`daily-living/cooking-and-nutrition.md`](daily-living/cooking-and-nutrition.md),
  [`es/daily-living/cooking-and-nutrition.md`](es/daily-living/cooking-and-nutrition.md)):
  the accessibility audit flagged this page for giving medication-timing and dysphagia
  guidance (safe textures, thickened liquids, choking risk, feeding tubes) with no
  "conditions vary" note — the two places on the page where "what works for most
  people" can be actively wrong for an individual. Adds a note in house voice that
  respects the reader's expertise and names the *reachable* professionals: a pharmacist
  answers medication-and-food questions without an appointment or referral, and a
  speech-language pathologist is who assesses swallowing safety. EN + ES.
  **Scoped deliberately to this one page.** A survey of the other 74 health pages found
  the wiki already handles this better than a generic disclaimer would:
  `conditions/chronic-illness.md` carries a specific PEM warning ("Exercise programs can
  harm ME/CFS patients if they ignore PEM"), `daily-living/adhd-medication-access.md`
  states that any medication switch "is entirely your prescriber's call", and the MCAS,
  POTS, EDS, and rare-diseases pages all weave clinician-referral language in context.
  Blanket boilerplate would have duplicated those, added noise readers scroll past, and
  talked down to an audience that gets talked down to enough.
- **Saved pages, system share, and Spotlight search in the app** (2026-07-23,
  [`app/ios/App/App/PageActions.swift`](app/ios/App/App/PageActions.swift),
  [`app/ios/App/App/SpotlightIndexer.swift`](app/ios/App/App/SpotlightIndexer.swift)):
  the Phase 2 follow-ups. A neutral **More** button in the bottom-*leading* corner —
  deliberately opposite the red Crisis button, which owns bottom-trailing and does
  exactly one thing — opens Save this page / Saved pages… / Share this page / Content
  status. **Saved pages** are bookmarks rather than downloads (the site is already
  bundled, so a saved page works offline immediately and costs no storage — it matters
  for readers on metered data or low-storage devices); the list has swipe-to-delete and
  an empty state. **Share** sends the public `disabilitywiki.org` URL, not the in-app
  `capacitor://localhost` origin, so the recipient gets a link they can actually open.
  **Spotlight** indexes the crisis tree (56 pages, EN + ES) into iOS Search so typing
  "988" or "abuse" from the home screen lands on the page with no app launch and no
  connection — crisis-only on purpose, since indexing all ~540 pages would bury what
  matters; re-indexed only when the content version changes, deleting the domain first
  so an upstream-deleted page can't linger in Search. Verified in the simulator
  (save→list round trip, share sheet showing the public URL, 56 pages discovered);
  CoreSpotlight's completion is partly stubbed in the Simulator, so actual Search
  results need a real-device check. Phase 2 follow-ups of
  [`docs/app-remediation-plan.md`](docs/app-remediation-plan.md).
- **One-command TestFlight releases via fastlane** (2026-07-23,
  [`app/fastlane/Fastfile`](app/fastlane/Fastfile), [`app/Gemfile`](app/Gemfile)):
  `cd app && bundle exec fastlane beta` now does bump → build → verify → archive →
  upload, replacing a manual `xcodebuild archive` / `-exportArchive` sequence that had
  several non-obvious requirements. The lane encodes them so they can't be forgotten:
  the archive must be built **unsigned** (this machine has only a Development
  certificate; forcing `Apple Distribution` breaks every CocoaPods target, and
  automatic signing dies on "your team has no devices") with distribution signing
  happening cloud-managed at export; the build-number bump must be **committed** before
  the content pipeline runs, since the bundle is stamped with git HEAD and
  `verify-bundle` asserts stamp == HEAD; and `DEVELOPER_DIR` must point at full Xcode,
  not the Command Line Tools. It also asserts the archive's stamp still matches HEAD,
  and **re-reads the archive after upload to confirm App Store Connect accepted it** —
  `xcodebuild` can exit 0 having recorded a failed delivery. A `verify` lane runs the
  same pipeline and archive without bumping or uploading. Analytics opted out.
  Bundler-managed so the fastlane version is pinned.
- **Dynamic Type in the app — web text now follows the system text size** (2026-07-23,
  [`app/ios/App/App/WikiRouter.swift`](app/ios/App/App/WikiRouter.swift),
  [`app/ios/App/App/NativeAffordances.swift`](app/ios/App/App/NativeAffordances.swift)):
  WKWebView does not map iOS's text-size setting onto web content, so a low-vision
  reader who enlarged text device-wide saw **no change** inside the app — the last real
  accessibility gap, and a glaring one on an accessibility organization's app. The app
  now scales the page's root font from the system's own Dynamic Type curve (capped at 2×
  so the largest accessibility sizes enlarge substantially without breaking a reflowing
  layout), re-applied as each document loads so every navigation and OTA-served page gets
  it, and updated live if the setting changes while the app is open. The header is pinned
  to a fixed size so the nav bar stays a nav bar — content scales, controls stay reachable.
  Also fixes two truncations this surfaced: the native Crisis button clipped to "Cri…" at
  large sizes (now wraps, bounded to the safe area) and the site wordmark clipped to
  "Disa…" (now wraps in full). Verified in the simulator at
  `accessibility-extra-large`. Phase 3 of
  [`docs/app-remediation-plan.md`](docs/app-remediation-plan.md).
- **Privacy Policy page** (2026-07-23, [`privacy.md`](privacy.md) → `/privacy`): a plain
  "we collect nothing" policy covering both the website and the native app — no accounts,
  no tracking, no ads, no permissions; explains the app's offline behavior and its signed
  content-update downloads. Serves as the privacy-policy URL for the App Store submission
  (build 4), and good to have regardless. New top-level page, symlinked into the build
  like `accessibility-statement.md`.
- **Native crisis affordances in the app** (2026-07-23,
  [`app/ios/App/App/NativeAffordances.swift`](app/ios/App/App/NativeAffordances.swift)):
  the app is now a tool, not a wrapped website — and every native piece is crisis-first.
  Home-screen **quick actions** (Crisis help now / Crisis hotlines / Abuse support /
  Content status; titles follow device language EN/ES) deep-link into the bundled pages,
  two taps and zero network from home screen to hotline numbers. A **persistent native
  crisis button** (red capsule, bottom-trailing) reaches `/crisis/` in one tap from any
  page and survives any web-layer failure. Long-press opens the **content-status sheet**:
  content date, source (bundle vs signature-verified update), last update check, app
  version, and a manual "Check for updates now". Accessibility bar throughout: ≥44pt
  targets, VoiceOver labels + hints, Dynamic Type (button capped at AX2), no animation,
  system semantic colors in both themes. Verified in the simulator (button navigation,
  status sheet with live OTA state); the springboard icon menu needs a real-device check
  before TestFlight. Phase 2 of
  [`docs/app-remediation-plan.md`](docs/app-remediation-plan.md) — addresses the review's
  finding #6 (App Store Guideline 4.2). Saved pages, share sheet, and Spotlight indexing
  remain as follow-ups.
- **Signed OTA content channel for the native app** (2026-07-23,
  [`site/tools/gen-ota-manifest.mjs`](site/tools/gen-ota-manifest.mjs),
  [`app/ios/App/App/OTAUpdater.swift`](app/ios/App/App/OTAUpdater.swift),
  [`site/public/_headers`](site/public/_headers), [`.github/workflows/ci.yml`](.github/workflows/ci.yml)):
  a crisis-number fix merged to `main` now reaches installed apps on their next
  launch — no App Store release — and nothing unsigned can ever be installed. The
  site build emits `/ota/manifest.json` (sha256 of every content file) plus an
  ed25519 signature; the app verifies the signature against a public key compiled
  into the binary, delta-downloads only changed files (each verified against the
  signed manifest), stages a complete content root (unchanged files hard-linked),
  and activates on the next launch with the previous root kept for rollback —
  current → previous → bundle, so there is always a last-known-good. A new binary
  discards older OTA state; `/ota/*` is edge-cache-exempt like `sw.js`. Verified
  end-to-end in the simulator: a signed update was fetched, verified, staged, and
  served (with the crisis-page freshness banner picking up the new date); an
  unsigned manifest was refused; a corrupted root was detected at launch and rolled
  back to the bundle. CI now proves the sign→verify roundtrip and tamper-rejection
  on every PR. Goes live once `OTA_SIGNING_KEY` is set as a Cloudflare Pages secret
  (key ceremony in [`app/README.md`](app/README.md)). Phase 1B of
  [`docs/app-remediation-plan.md`](docs/app-remediation-plan.md) — resolves the
  review's finding #3.
- **In-app freshness notice on crisis pages** (2026-07-23,
  [`site/src/components/AppBanner.astro`](site/src/components/AppBanner.astro)): the native
  app ships a bundled snapshot of the site, so on a life-safety page the reader should know
  they may be looking at a saved copy — and how to reach the current one. A crisis-page-only
  notice now shows the bundle's build date ("You're reading a saved copy from …") and links
  to the same page on the live origin. It is hidden by default and revealed only inside the
  Capacitor shell (via `window.Capacitor`/`capacitor:` origin) once it can read the bundle's
  build stamp; on the website the stamp doesn't exist and the origin is http, so it never
  shows there. Counterpart to the install announcement (suppressed on crisis pages; this
  shows only there). Verified in the simulator (shows with the correct date, dismissible) and
  in the browser (stays hidden, no console errors). Phase 1A of
  [`docs/app-remediation-plan.md`](docs/app-remediation-plan.md).

### Changed
- **Native app upgraded to Capacitor 8** (2026-07-23,
  [`app/package.json`](app/package.json), [`app/ios/`](app/ios/)): Capacitor 6 reached
  end-of-support on 2026-01-20; the app is now on 8.4.2 (core/ios/cli, `@capacitor/app`
  8.1.1). Near-zero-source change — the shell uses none of the deprecated App-plugin
  types or CAP notifications v7/v8 altered, and Cap 8's `Router` protocol is identical
  to what `WikiRouter` implements. iOS deployment target raised to 15.0 (v8 minimum).
  Verified: clean `pod install`, `xcodebuild` BUILD SUCCEEDED under Xcode 26.6, and the
  app launches and renders the bundled site in the simulator.

### Security
- **Native iOS bundle can no longer ship stale life-safety content** (2026-07-23,
  [`app/tools/`](app/tools/), [`.github/workflows/ci.yml`](.github/workflows/ci.yml)):
  the app bundle (`app/ios/App/App/public`) is a git-ignored copy of `site/dist` made by
  a manual `cap copy`, and a content merge after the last sync silently diverged it — the
  abuse hub shipped in the bundle with **zero** hotline numbers while the live page had
  six (the deleted `abuse-resources` orphan survived only in the stale bundle), with
  nothing to catch it. [`app/tools/build-release.sh`](app/tools/build-release.sh) is now
  the only sanctioned release path (build → `cap copy` → contribute hand-off → stamp →
  verify → archive), gated by [`app/tools/verify-bundle.mjs`](app/tools/verify-bundle.mjs):
  crisis parity (byte-identical to the build, no orphans), a phone-number census that
  names which numbers went missing from which page, a freshness check, and a
  contribute-safety check. CI self-tests the tripwire (passes a faithful sync, rejects a
  tampered crisis page) so it can't rot. Phase 0 of
  [`docs/app-remediation-plan.md`](docs/app-remediation-plan.md).

### Changed
- **Accent border on the app banner** (2026-07-18,
  [`site/src/components/AppBanner.astro`](site/src/components/AppBanner.astro)): the low
  accent surface alone was easy to scroll past — the repo owner, who knew the banner
  existed and was looking for it, still missed it on first load. Added a 3px accent rule
  on the inline-start edge: a visual anchor without raising the bar's colour weight, so it
  still does not compete with crisis content. Matches the offline note on the crisis index
  pages so the two read as the same kind of aside. Uses `border-inline-start` rather than
  `border-left` so it stays on the correct edge if an RTL locale is ever added. Verified in
  both themes (accent tracks the theme; 5.19:1 against the banner surface in dark).

### Fixed
- **Dead Mental Health Europe link on two crisis pages** (2026-07-19,
  [`crisis/global-crisis-hotlines.md`](crisis/global-crisis-hotlines.md),
  [`crisis/crisis-hotlines/europe.md`](crisis/crisis-hotlines/europe.md), and both `es/`
  twins): the pages linked `mhe-smi.org`, which no longer resolves — zero DNS records,
  so genuinely dead rather than bot-blocked. Mental Health Europe still exists and moved
  to `mentalhealtheurope.org`; the destination was confirmed to be the same organization
  in a real browser (active site, news dated 2026-07-16, the European NGO network for the
  rights of persons with psychosocial disabilities) rather than inferred from the name.
  All four occurrences fixed, EN and `es/` together. **Found by the new archive-coverage
  scan**, and it is the argument for that tooling: the link was dead *and* had no Wayback
  snapshot, so absent the scan both the resource and any record of what it pointed to
  would have been lost silently.
- **Restored two pieces the abuse-page merge dropped** (2026-07-18,
  [`crisis/abuse-neglect-exploitation.md`](crisis/abuse-neglect-exploitation.md),
  [`es/crisis/abuse-neglect-exploitation.md`](es/crisis/abuse-neglect-exploitation.md)):
  the merge below condensed ~750 lines to ~270; most was genuine de-duplication, but two
  things went with it that were not duplicates, and the merge commit disclosed neither.
  (1) **"Why abuse happens"** is a section again, placed between the warning signs and the
  response options — after someone recognises what is happening, before deciding what to
  do. The merged page had kept only a single inline "it is not your fault" line; on a page
  for people frequently told the abuse is the price of being cared for, that framing earns
  its own section, and it now names the disability-specific form of the self-blame ("no one
  else would put up with you"). (2) **Reporting to police is an explicit option again** —
  the merged page had narrowed it to "Reporting to police is your choice," losing that
  someone can file a report, press charges, go to court, and ask for a protection order.
  The page's stance is preserved rather than reversed: it still says plainly that involving
  police or state agencies increases danger for some people, and the restored text adds
  that declining to report is equally legitimate and that no hotline or service on the page
  requires a report. Both directions are named so neither reads as the expected choice. ES
  mirrors EN section for section. Verified under `wrangler pages dev` in both locales.
- **Sweden's sterilization figure understated by an order of magnitude** (2026-07-18,
  [`history/eugenics.md`](history/eugenics.md), [`es/history/eugenics.md`](es/history/eugenics.md),
  [`docs/CLAIMS.md`](docs/CLAIMS.md)): the page said "Sweden sterilized thousands into the
  late 1970s." The verified total is **~63,000**, mostly women, under laws running to 1976 —
  of whom a Swedish government commission found ~21,000 were sterilized by force, ~6,000
  coerced into "voluntary" procedures, and ~4,000 indeterminate. "Thousands" is off by an
  order of magnitude on a page about state violence against disabled people. Fixed EN and
  `es/` together; grepped repo-wide, the phrasing had not propagated. Found while verifying
  two external research briefs before drafting from them — a five-pass check against primary
  sources that also caught, and kept out of the wiki, a subminimum-wage claim that had gone
  stale (the DOL §14(c) phase-out rule was **withdrawn 2025-07-07**, not pending), a Cuban
  population figure and a $3.40/hour wage figure with no locatable source, and a Russian
  institutionalization number off by ~20× (it counts all children without parental care, not
  disabled children specifically). Results recorded in `docs/CLAIMS.md` with an explicit
  do-not-publish list, plus two standing gotchas: take polio case counts from GPEI Polio This
  Week rather than WHO Emergency Committee statements, and fetch cited pages rather than
  trusting search snippets — this pass caught the search layer echoing query language back as
  false confirmation.
- **Retired abuse URL 404'd at its canonical (trailing-slash) form** (2026-07-18,
  [`site/public/_redirects`](site/public/_redirects)): the page-merge above added
  `_redirects` rules for the slashless form only. But canonical URLs on this site carry a
  **trailing slash** — production serves `/crisis/abuse/abuse-resources/` with a 200, the
  sitemap indexes that form, and it is what people bookmarked and search engines hold. That
  exact URL returned **404** after the merge, so someone reaching for abuse hotlines from a
  saved link or a search result got nothing. Offline users failed twice: the old URL was in
  the service-worker precache, and the build both dropped it and 404'd on the network, so
  there was no fallback. Added both URL forms for both locales, pointed at the
  trailing-slash target so each is a single-hop 301 rather than a 301 followed by a 308.
  **Found by runtime verification under `wrangler pages dev`** — `astro preview` does not
  honour `_redirects` at all, so the original rules could not have been checked against it.
  Recipe recorded in [`.claude/skills/verify/SKILL.md`](.claude/skills/verify/SKILL.md).
- **Abuse hotlines were on a page nobody linked to** (2026-07-18,
  [`crisis/abuse-neglect-exploitation.md`](crisis/abuse-neglect-exploitation.md),
  [`es/crisis/abuse-neglect-exploitation.md`](es/crisis/abuse-neglect-exploitation.md),
  [`site/public/_redirects`](site/public/_redirects)): the abuse section had two parallel
  pages, and the inbound links pointed at the wrong one. `/crisis/abuse-neglect-exploitation`
  carried ~25 EN + ~15 ES inbound links — every crisis-hotline page, `crisis/index`,
  `foundations/welcome` — but contained **zero phone numbers**. The 668-line
  `/crisis/abuse/abuse-resources` held all 21 hotline numbers and had **zero inbound content
  links**, reachable only by sidebar browsing. Several inbound links were even labelled
  "Abuse & Violence Resources" — the orphan's title — while resolving to the page with no
  numbers. The UK Rape Crisis correction from the 2026-06 audit
  (0808 802 9999 → **0808 500 2222**) had also landed on the orphan, leaving a verified
  life-safety number stranded. Merged the orphan's content into the linked hub, keeping the
  hub's URL so no inbound link changed: hotlines moved to the top, the hub's editorial
  stance ("police may increase danger") preserved and extended to the immediate-danger
  block, which had previously advised calling police without qualification. Condensed
  ~750 lines to ~270 by dropping the expository "types of abuse" material the hub already
  covered and two duplicate hotline blocks; kept the disability-specific abuse,
  dependence-on-abuser, and safety-planning sections. Dropped two organisation names that
  could not be verified to exist rather than carry them forward. All 21 numbers verified
  present after the merge, EN/ES number sets identical, both orphan URLs 301'd, and the
  merged page is precached in the offline service worker.
- **Missing space before the app banner's install link** (2026-07-18,
  [`site/src/components/AppBanner.astro`](site/src/components/AppBanner.astro)): the live
  banner read "A native app is on the way.**How to install**" — the sentence ran straight
  into the link. The source *had* a literal space (`{t.text} <a href=…>`), but **Astro's
  compiler drops whitespace between an expression and an adjacent element**, so it never
  reached the output. That is why it survived review: the source reads correctly and only
  the rendered HTML shows the defect. Fixed with an explicit `{' '}` expression, which
  survives compilation and will not regress on reformat; commented at the call site so it
  is not "tidied" back. Verified in the built output for both locales.
- **Auth callback crashed on the real Workers runtime — "Illegal invocation"** (2026-07-17,
  [`site/src/lib/auth/oidc.ts`](site/src/lib/auth/oidc.ts),
  [`site/src/lib/auth/session-store.ts`](site/src/lib/auth/session-store.ts),
  [`site/src/lib/contribution-store.ts`](site/src/lib/contribution-store.ts)): a real
  sign-in reached Keycloak and returned to `/api/auth/callback`, which then failed closed
  to `/contribute/sign-in-required/`. Root cause: `exchangeCode` and both Supabase stores
  captured the global `fetch` into a parameter (`fetchImpl: typeof fetch = fetch`) and
  invoked it as a **detached** reference — which throws `Illegal invocation` on Cloudflare's
  workerd (a captured built-in loses its `this`). Neither node's `--test` nor local
  `wrangler pages dev` (miniflare) enforce that check, so the 45 green unit tests and local
  runs never caught it; it only surfaces on the production edge. Fixed by defaulting
  `fetchImpl` to a wrapper that calls the global `fetch` **by identifier**. Pinpointed with
  a temporary `?e=…&m=…` tag on the callback's fail-closed redirect.
- **Contribution env now actually binds in production** (2026-07-17,
  [`site/wrangler.jsonc`](site/wrangler.jsonc)): `/api/auth/*` returned 404 and
  contributions fail-closed 401 after *every* redeploy because the Pages Functions
  never received the `KEYCLOAK_*` / `SUPABASE_URL` vars. Root cause: a `wrangler` config
  file in the project makes Cloudflare **ignore dashboard-set plaintext variables** — but
  the vars had only ever been set in the dashboard, so nothing bound. Moved the four
  non-secret vars into `wrangler.jsonc` `"vars"` (issuer is now the neutral BAS IdP
  `id.beauaccesssolutions.com`, client `disability-wiki-web`); `SUPABASE_SERVICE_ROLE_KEY`
  stays a dashboard **Secret** (encrypted secrets still apply in wrangler-managed mode).
  Verified with `wrangler pages dev`: login **302**s to the BAS authorize URL (PKCE
  `S256`), callback with no cookie **303**s to sign-in-required, `POST /api/contributions`
  **401**s. Corrects [`docs/deploy-contribution-backend.md`](docs/deploy-contribution-backend.md) §3.

### Added
- **Pacing and Energy Management page** (2026-07-19,
  [`daily-living/pacing-and-energy-management.md`](daily-living/pacing-and-energy-management.md)):
  fills gap #4 on the BUILD FIRST list in `CONTENT_GAPS_2026-06-05.md` — the operational
  method behind spoon theory, previously only implied in `healthcare/pain-and-fatigue`.
  The draft already existed untracked in the working tree and was good; it was verified,
  corrected, and completed rather than rewritten. This is a contested clinical area where
  wrong advice has a documented record of harming people, so every load-bearing claim was
  checked against primary sources. **No life-safety errors were found in the draft.** Six
  refinements, one that matters: the widely circulated heart-rate threshold of "55% of 220
  minus age" is usually credited to the **Workwell Foundation, which explicitly advises
  against it** — more than 85% of people with ME/CFS have chronotropic incompetence and
  cannot reach the age-predicted maximum the formula assumes, so it sets the ceiling too
  high and pushes people past the limit it is meant to protect. The page now says so and
  gives Workwell's actual method. Also: NICE NG206 anchored precisely (rec 1.11.14, Oct
  2021, reaffirmed Jan 2025), noting it says "energy management" not "pacing" and prohibits
  only *fixed incremental increase*, not movement; the page states which sense of "pacing"
  it means, since clinical and community usage differ; CDC's split position is named
  (pacing endorsed publicly, deconditioning caution on the clinician page) rather than
  implying guidance has uniformly moved, given the most-cited evidence synthesis still
  favours exercise therapy and its re-review was abandoned in Dec 2024; "not relieved by
  rest" corrected to attach to fatigue rather than PEM; delay windows attributed rather
  than stated flatly, so nobody concludes a 60-hour crash was not PEM. All 9 organization
  URLs fetched and confirmed live — Bateman Horne Center 403'd to curl even with a browser
  UA and was confirmed in a real browser rather than assumed dead, the same bot-block
  signature as `post-polio.org`. Body Politic corrected: its Slack peer-support community
  closed May 2023 but the site remains up as advocacy, so "wound down" was too strong.
- **Claim-integrity check — a regression guard for rejected facts** (2026-07-19,
  [`scripts/check_claims.py`](scripts/check_claims.py), [`docs/CLAIMS.md`](docs/CLAIMS.md),
  [`.github/workflows/ci.yml`](.github/workflows/ci.yml)): adapted in spirit from the
  Langworthywatch fact-check validator, which validates that *verification happened*
  rather than trying to adjudicate truth. Its per-page Sources section maps to our
  central `CLAIMS.md` ledger, its archive.org check to org-URL liveness, its claims
  regex to load-bearing figure detection, and its credibility score to a ledger
  coverage score. **The addition their domain does not need is the regression guard.**
  A verification pass that *rejects* a claim produces knowledge that otherwise dies
  with the session — six months later the same source is re-imported and the same wrong
  number ships again, and nothing in this repo prevented that. `CLAIMS.md` now carries a
  machine-readable rejected-claims block (`tier :: regex :: why`; the delimiter is `::`
  because the patterns use `|` for alternation) and CI **fails** if one reappears. Seeded
  with 13 rules from the 2026-07-18 verification pass, including the two that were live
  or nearly live: the Sweden sterilization understatement (both locales) and an invented
  "$3.40/hour" subminimum-wage figure. Blocking on regressions only; stale ledger rows,
  unledgered figures, and dead org URLs are advisory. Verified by injecting rejected
  claims into EN and ES content and confirming exit 1, then exit 0 on a clean tree — the
  first test reported a false pass because `$?` after a pipe captures the last command in
  the pipeline rather than python, and a gate that reports while returning 0 is not a
  gate. Baseline: 537 files, 35 ledger rows, 0 blocking, score 83/100. Archive backups
  are at 0, the one Langworthywatch idea not yet applied here and the obvious next step.
- **Runtime page verifier** (2026-07-19, [`scripts/verify_page.py`](scripts/verify_page.py),
  [`.claude/skills/verify/SKILL.md`](.claude/skills/verify/SKILL.md)): ad-hoc
  `curl | grep` checks produced **three false signals in one session**, and each time the
  page was correct and the check was wrong — a keyword miss reported as content loss on a
  life-safety page ("legal rights DROPPED", when the material had survived reworded); a
  deploy poll that re-fetched a hashed CSS asset captured *once*, so it timed out on a
  change that had already shipped; and an ordering check that searched whole-page HTML,
  where Starlight's on-this-page nav repeats every heading. Shared root cause: grepping raw
  HTML with boolean pattern-matches instead of scoping to rendered content and comparing
  sets. The script provides `order` (markers in sequence inside `<main>` only), `kept` (set
  difference of phone numbers between source files and the rendered page — makes a
  "content was dropped" claim impossible to state without evidence), `numbers` (for diffing
  EN against ES), and `await-asset` (re-resolves hashed assets each poll, cache-busts every
  fetch). All exit non-zero on failure. Each subcommand was checked against the case it
  originally got wrong **and** given a negative control. All three failures were false
  *negatives*; since the dangerous direction here is a check that passes on a broken crisis
  page, the skill now prefers set-difference assertions over `if X in html`.
- **Source-archive tracking for external links** (2026-07-19,
  [`scripts/archive_sources.py`](scripts/archive_sources.py),
  [`docs/source-archives.json`](docs/source-archives.json)): borrowed from the
  Langworthywatch fact-check validator, whose sharpest idea is that external links die
  and evidence has to outlive them. This wiki has the same exposure and had no defence:
  **349 unique external URLs** across English content, 12 still on plain `http://`.
  First scan of the crisis pages — where a dead link does the most harm — found **121
  URLs, 62% archived, 46 with no Wayback snapshot at all**, and several snapshots so old
  they predate the site (mhuganda.com last captured **13.1 years ago**,
  lifelinebotswana.org 9.7 years). Two deliberate departures from the source design:
  snapshots go in a manifest rather than inline beside links, because a crisis page
  listing hotlines should not carry archive URLs as clutter, and `--save` (which submits
  to a third-party service) is opt-in and never runs in CI, while `--check` is read-only.
  **Building this exposed a bug in the claim-integrity checker added the same day**: its
  org-URL liveness check matched only markdown-style `](url)` links, but the crisis pages
  write org URLs as bare text — on `crisis/` that pattern catches **4 of 121 URLs**, so
  the check would have skipped 97% of the highest-stakes links while reporting a clean
  pass. A check that looks like coverage and isn't is worse than no check; the bare-URL
  extractor here is the fix to port back.
- **Iron lung and political-economy history pages** (2026-07-19,
  [`history/iron-lung.md`](history/iron-lung.md),
  [`history/political-economy.md`](history/political-economy.md), plus enrichment of
  [`history/independent-living-movement.md`](history/independent-living-movement.md),
  [`history/industrialization.md`](history/industrialization.md), and
  [`history/institutionalization-and-deinstitutionalization.md`](history/institutionalization-and-deinstitutionalization.md)):
  drafted from two external research briefs, but **only after** a five-pass verification
  against primary sources, recorded in [`docs/CLAIMS.md`](docs/CLAIMS.md). House voice
  required inverting the iron-lung brief's structure: it leads with abandonment and power,
  the wiki leads with agency, so the page opens with what polio survivors *built* — Gini
  Laurie's peer newsletter becoming Post-Polio Health International, the 1959 attendant-care
  campaign that in her words "cleared the path for the independent living movement," Ed
  Roberts demanding dormitory rather than hospital status, and survivors identifying
  post-polio syndrome before medicine accepted it. **Five claims were dropped as
  unsourceable** (the "UK's last iron lung user died 2017" line; a Cuban population figure;
  an English 1776 relief figure; a §14(c) "$3.40/hour" figure that appears invented; and
  Medicare Advantage denial rates with no primary source). **Ten more were corrected before
  publishing**, including a §14(c) phase-out presented as pending when it had been withdrawn
  2025-07-07, a Russian institutionalization figure off by ~20×, and the Tuskegee polio
  centre's relationship to the syphilis study, which ran through the *same hospital* rather
  than merely the same campus. The Soviet "1968 ban on integrated employment" took two
  passes and split in half: the broad claim is unsupported and contradicted within its own
  source, the narrow one about institution residents is supported and is what the page
  states. Gini Laurie had appeared nowhere in the history section despite it already
  covering Roberts and the Rolling Quads. Verified: 0 broken links across 2,642; build 539
  pages; the rejected claims appear nowhere in the built output. Note: both pages are
  English-only, so Spanish readers get the fallback notice until translated.
- **Spanish emergency-preparedness crisis page** (2026-07-18,
  [`es/crisis/emergency-disaster-preparedness.md`](es/crisis/emergency-disaster-preparedness.md)):
  the last untranslated page in the ES crisis section. Spanish readers were served the
  English content behind Starlight's untranslated-content notice — correct degradation,
  but English-only emergency-preparedness guidance in a life-safety section is a real
  gap. Translated per the **spanish-wiki-translation** skill (neutral Latin-American
  Spanish, person-first, `tú`, Spanish sentence-case headings, `/es/` link rewriting,
  canonical `Contribuye` footer copied verbatim rather than re-improvised; non-translated
  frontmatter preserved byte-for-byte). **EN/ES crisis parity is now complete (29/29).**
  Verified: `check_translation.py` clean, built page serves `lang="es"` with the fallback
  notice gone, and it is precached for offline like every other crisis page.
- **App announcement banner + install page** (2026-07-18,
  [`site/src/components/AppBanner.astro`](site/src/components/AppBanner.astro),
  [`start/app.md`](start/app.md), [`es/start/app.md`](es/start/app.md)): a slim
  dismissible bar on every **non-crisis** page announcing the installable PWA (live
  today) and the in-progress native iOS app, as a Starlight `Banner` override. Deliberately
  **not** a modal — this site is used to look up crisis hotline numbers, and an overlay
  that traps focus or interrupts a screen reader mid-lookup is the wrong trade for an
  announcement; the bar also uses the low accent surface so it does not compete with
  crisis content. Dismissal persists in `localStorage` under a versioned key
  (`ANNOUNCEMENT_ID`, bump to re-show); the flag is set on `<html>` by an inline script
  *before* the element parses, so a dismissed banner never paints. With JS off the banner
  shows — the safe direction to fail. Per-page `banner` frontmatter still renders. Dismiss
  target is 44×44 (WCAG 2.5.5). The new EN/ES pages give per-platform install steps and
  state plainly that the native app is not available, with **no release date promised**.
  Verified: contrast AA in both themes (light 10.24/5.83, dark 8.58/10.72), link validator
  `--strict` 0 broken, no console errors.
  **Suppressed entirely on `crisis/` and `es/crisis/`** — markup *and* both inline
  scripts, so those pages ship zero announcement code (verified per-route in `dist/`).
  Someone reading a crisis page *right now* is the person least able to act on "install
  an app"; installing is a preparedness action taken in a calm moment, and that reader
  still meets the banner on the other ~530 pages. Cost was measured before deciding: the
  bar pushed the "call 911" line from 277px to 344px at 320×568 — still above the fold,
  so the layout case was weak and the audience mismatch is the actual reason.
- **Offline note on the crisis index pages** (2026-07-18,
  [`crisis/index.md`](crisis/index.md), [`es/crisis/index.md`](es/crisis/index.md)): a
  permanent line stating these pages stay readable with no connection once the wiki is
  added to the home screen. This is where the offline message belongs on crisis routes —
  `crisis/` is the section that is actually precached ([`site/tools/gen-sw.mjs`](site/tools/gen-sw.mjs)),
  the note outlives the announcement banner, and it sits *below* the emergency-services
  line rather than above it.
- **Contribution-backend deploy runbook** (2026-07-16,
  [`docs/deploy-contribution-backend.md`](docs/deploy-contribution-backend.md)): the
  copy-paste steps to go live — Supabase project + apply the two migrations, register
  the Keycloak client (redirect `https://disabilitywiki.org/api/auth/callback`, pairwise
  `sub`), the exact Cloudflare Pages env vars (service-role key only — the publishable
  key isn't used), and the go-live negative-test. Secrets go in Pages encrypted env,
  never git.
- **BFF auth routes** (2026-07-16, Phase 3): `site/functions/api/auth/{login,callback,logout}.ts`
  complete the Keycloak BFF — the HTTP endpoints over the tested auth core, at
  `/api/auth/*` to match the other BAS apps' convention. Zero-JS:
  sign-in is a link (`/api/auth/login` → 302 to Keycloak with PKCE `S256`, stashing
  state/nonce/verifier in httpOnly `/api/auth`-scoped cookies), the callback validates
  CSRF state → exchanges the code → verifies the id_token → upserts the contributor
  by pairwise `sub` → mints a revocable session cookie, and sign-out is a form POST
  that revokes + clears. The orchestration lives in `login-flow.ts` (extracted to be
  unit-testable). Every route is gated behind `keycloakConfigured()` → 404 until
  `KEYCLOAK_*` env is set. **10 new tests (45 total)**: login-flow happy path + CSRF /
  missing-code / missing-verifier / exchange-failure / nonce-mismatch, plus the store
  write-method request construction. Verified via `wrangler pages dev`: unconfigured →
  404; configured (fake `KEYCLOAK_*`) → `/api/auth/login` 302 to the real authorize URL +
  temp cookies, and callback with no state cookie → 303 sign-in-required (CSRF
  fail-closed). **Still needs a registered Keycloak client** for the live happy-path
  integration test (real code → token → JWKS verify → session).
- **Zero-JS contribution UI** (2026-07-14, Phase 2/3): `src/pages/contribute.astro`
  (+ `contribute/{thanks,sign-in-required,error}`) — a suggest-edit / propose-page
  form rendered via `StarlightPage` (full site chrome, theme, a11y). No script:
  native HTML validation (`required`/`minlength`/`maxlength`) runs client-side, and
  the endpoint now accepts native `application/x-www-form-urlencoded` posts and
  answers browsers with a **303** to a static outcome page (JSON clients still get
  JSON). Category options are single-sourced from the validator's `CONTENT_CATEGORIES`.
  Verified end-to-end in a browser: fill + submit → Thank-you page; and fail-closed
  (no auth) → sign-in-required (no data stored). Not linked in nav yet — direct
  visitors hit a graceful sign-in-required until auth is live.
- **Keycloak auth core (BFF)** (2026-07-14, Phase 3): the server-side identity
  layer for gated contribution, mirroring Access Atlas's BFF (browser only ever
  holds an httpOnly session cookie — keeps contribute pages zero-JS, keeps the OIDC
  token server-side, BAS invariant #1). `site/src/lib/auth/`: OIDC Auth-Code+PKCE
  (`oidc.ts`, WebCrypto), id_token verification via **`jose`** against Keycloak's
  JWKS (`verify.ts` — never hand-rolled), the app's own **revocable** session
  (`session.ts` — httpOnly cookie, only the SHA-256 hash stored, so a DB leak can't
  be replayed), and `resolve.ts` which turns a session cookie into a pairwise `sub`.
  The write endpoint's `resolveSub` is now wired to it — fail-closed at every step
  (not-configured / no-cookie / no-live-session → refused). Migration
  `0002_contributor_identity.sql` adds `contributors` + `contributor_sessions`
  (RLS on, service_role-only). **23 unit tests, incl. 6 negative auth cases**
  (wrong audience/issuer, expired, nonce-replay, forged-key). Enables only when
  `KEYCLOAK_*` env is set. Deferred (needs a registered Keycloak client to
  integration-test): the `/auth/login|callback|logout` HTTP routes.
- **Contribution store — Supabase** (2026-07-14, Phase 2): `SupabaseContributionStore`
  behind the existing `ContributionStore` interface — a dependency-free PostgREST insert
  (plain `fetch`, bundles cleanly in the Pages Function/workerd runtime) using the
  server-only **service-role** key. `selectStore(env)` uses it when `SUPABASE_URL` +
  `SUPABASE_SERVICE_ROLE_KEY` are set, else the no-persistence stub. Migration
  `site/supabase/migrations/0001_wiki_contributions.sql` creates the moderation-queue
  table with RLS **on**, public roles **revoked**, and explicit **service_role** grants
  (encodes the RLS≠GRANT lesson) — the queue is server-only and never publicly readable.
  Endpoint now selects the store and returns 503 on a store failure. 3 store unit tests
  (request construction, error path, selection) + endpoint e2e re-verified; a TS
  parameter-property that broke node's `--test` type-stripping was rewritten to explicit
  fields. Still inert in production until Keycloak (Phase 3) + a real Supabase project.
- **Contribution seam + write endpoint** (2026-07-14, Phase 2 foundation): the
  fail-closed core of the community-contribution flow, host defaulted to **Cloudflare
  Pages Functions** (keeps the wiki on one platform). `site/src/lib/contribution.ts` —
  pure, unit-tested validation (suggest-edit / propose-page), pairwise-`sub` identity
  derivation (never trusts client-supplied identity), and a fail-closed write gate (an
  unauthenticated write is refused unless `ALLOW_PROVISIONAL_CONTRIBUTIONS=true`, which
  is local/preview only). `site/functions/api/contributions.ts` is a thin Pages Function
  over it; `contribution-store.ts` is the datastore seam (no-persistence stub until the
  hosting/data-controller call). **Verified end-to-end** via `wrangler pages dev`: 202
  authed, **401 in prod-simulation (no flag)**, 422 validation, 405 wrong-method. No UI
  yet and the endpoint is inert in production (fail-closed), so the live site is
  unchanged. Keycloak session wiring is Phase 3 (IdP is already live).
- **Joined the Beau Access Solutions platform** (2026-07-14, Phase 1 — governance
  onboarding only): scoped like Access Atlas — public browsing stays account-free and
  100% static; identity will gate *contribution* only. Adds
  [`docs/platform-membership.md`](docs/platform-membership.md) (governance pointer +
  the five invariants as a local fallback, per BAS ADR-002 §3),
  [`docs/contribution-model.md`](docs/contribution-model.md) (the chosen community-
  contribution design: pseudonymous suggest-edit/propose-page → moderation queue →
  **promotion into markdown**, so the published site never depends on a database — this
  deliberately preserves the Wiki.js→static migration), and `.github/CODEOWNERS`
  (invariant #4 — required review on governance, life-safety `crisis/`, `CLAIMS.md`,
  security headers, and the pre-guarded Phase-2 contribution paths). i18n ownership
  (invariant #5) is already satisfied by the EN/ES + Spanish-review discipline. The
  contribution endpoint + Keycloak identity wiring are deferred (Phase 2/3). The
  platform IdP (Keycloak) is already live, so identity is buildable; the remaining call
  is hosting/data-controller for submissions (adopt Access Atlas's now-live DO App
  Platform + Supabase, or use Cloudflare Pages Functions to keep one host).
- **Capacitor native-app spike** (2026-07-14, `app/`): scaffold for the phase-2
  iOS/Android wrapper — Capacitor project + config that bundles the existing
  `site/dist` (`webDir: ../site/dist`), so the app launches offline-first with no
  second UI codebase. Scaffold only: CLI verified, native `ios/`/`android/` platforms
  not yet added (needs full Xcode / a JDK). `app/README.md` holds the turnkey build
  steps and the open questions a first `cap run` must answer (SW-in-WKWebView, `tel:`
  dialing, 87 MB binary → trim + OTA, App Store §4.2). Not published (only symlinked
  content reaches the live site).
- **PWA: installable + offline crisis pages** (2026-07-14): web app manifest with
  crisis-hotline shortcuts (EN + ES), icons generated from the site logo, and a
  build-generated service worker (`site/tools/gen-sw.mjs`). All `crisis/` and
  `es/crisis/` pages (~58) plus the asset bundle are precached at install —
  discovered by walking `dist/`, never hand-listed. HTML is network-first (a stale
  crisis number is never served while online; cache is the offline fallback only);
  cache version is a hash of precached content, so a crisis-page fix re-precaches on
  the next visit. Bilingual offline fallback page (`offline.html`) deliberately
  contains **no hotline numbers** — it links to the precached pages instead, so
  life-safety facts stay single-sourced (CLAIMS discipline). `_headers` keeps
  `sw.js`/manifest out of the Cloudflare edge cache. First phase of the native-app
  (Capacitor) plan.
- **CI merge-gate** (2026-06-22, `.github/workflows/ci.yml`): the cutover made publishing = merge to main with no review gate; every PR now runs the same Astro build Cloudflare runs (blocking) + `validate_wiki_links.py --strict` (blocking; baseline 0 broken links) + `check_accessibility.py` (advisory — current findings are all the emoji-as-info house style). Adds a `--strict` exit flag to the link validator. Ported from sibling projects' CI discipline.
- **Incident-response runbook** (2026-06-22, `docs/INCIDENT_RESPONSE.md`): severity levels tuned to a life-safety static site (a wrong/dead crisis hotline number is SEV1); documents both rollback paths and that the droplet path (A records → `167.71.97.167`) expires at the 2026-07-10 decommission. Adapted from the `benefits-navigator` runbook.
- **Canonical claims ledger** (2026-06-22, `docs/CLAIMS.md`): `public-ledger`-style registry of load-bearing facts (crisis numbers, benefits figures, legal deadlines) → primary source + verify date, seeded from the 2026-06 audits and the fact-check error heatmap. Internal, not published.

### Fixed
- **SW: redirect-tainted cache entries break offline navigation in production**
  (2026-07-14, `site/tools/gen-sw.mjs`): Cloudflare Pages 308s bare-file URLs
  (`/offline.html` → `/offline`) and no-slash page URLs (`/x` → `/x/`) — behaviors
  `astro preview` doesn't reproduce, so local offline tests passed while production
  would fail: browsers reject redirected responses served to navigations. Fixes:
  offline page moved to `/offline/` (directory-style like every other URL, no
  redirect), and runtime page-caching now strips the `redirected` flag by rewrapping
  the response. Found because the first production deploy stalled and live checks
  ran against the real edge. Known residual: the zone's Browser Cache TTL (4h)
  overrides the `no-cache` `_headers` rule for `sw.js` on the custom domain —
  harmless for SW updates (browsers bypass HTTP cache for update checks), but worth
  flipping to "Respect existing headers" in the dashboard.
- **Offline-page a11y (design review)** (2026-07-14, `site/public/offline.html`):
  dark-theme "Try again" button was white-on-`#5a9be0` at 2.9:1 contrast (fails
  WCAG 1.4.3) → dark text on the light accent, 5.2:1; button hit area was 38px →
  44px (house 44/48 bar); hover affordance added to card links. Found by the
  `bas-design-review` checklist — contrast verified in both themes, targets
  measured at 375px viewport.

### Changed
- **Shared cross-project lessons wired into `claude.md`** (2026-06-22): `@import` of `~/.claude/shared/LESSONS.md`, and three transferable wiki lessons pushed back to it (Cloudflare edge-cache `?v=` doesn't bust it; auto-deploy needs a CI gate; machine translation reproduces source errors).

- **New page: Substance Use, Addiction, and Disability** (`healthcare/substance-use-and-addiction.md`, EN + es) — covers addiction/recovery as disabled people experience them and the distinct situation of chronic pain patients in the opioid crackdown (forced tapers, dependence vs. addiction, CDC 2022 / FDA 2019 guidance, MOUD and ADA recovery rights, treatment-program accessibility, harm reduction). Linked from the healthcare index Quick Start and the pain-and-fatigue page. All org URLs and the SAMHSA helpline number verified live. Em-dash density reduced per maintainer review.

### Security
- **Stale `sitemap-*` DNS-only A record deleted** (2026-06-12): it pointed at the old droplet and was the last record exposing the origin IP (flagged by Cloudflare's "origin IP partially exposed" recommendation). Remaining post-cutover DNS item: DMARC record (tracked for the 2026-07-10 decommission checklist).

---

## [2026-07-10] — Droplet decommission (migration Phase 5)

Final phase of the Wiki.js → static-site migration, run via the Claude scheduled
task `droplet-decommission-day` (health-check → archive → destroy → DNS → docs).

### Removed
- **Legacy Wiki.js droplet destroyed** (DigitalOcean, `167.71.97.167`, hostname
  `Disability-Wiki`, SSH alias `cripchronicle`). It had served as the rollback
  fallback since the 2026-06-12 cutover; the ~4-week rollback window is up. No block
  volumes or manual snapshots existed; the 4 automated weekly backups can't be
  force-deleted (DigitalOcean has no delete action for them) but carry no charge once
  the Droplet is destroyed and auto-expire by ~2026-08-01. **There is no longer a
  fallback origin** — a Cloudflare Pages platform outage is now handled by dashboard
  deployment-rollback / Cloudflare support only.
- **Final droplet archive taken before destruction** → `backups/final-droplet-archive/`
  (local-only, git-ignored): fresh `pg_dump` of the Wiki.js DB (`gzip -t` verified),
  `docker-compose.yml`, and `.env` (as `wiki.env`), plus a provenance/restore README.

### Added
- **DMARC record** for `disabilitywiki.org` (was missing; Cloudflare had been
  recommending it): `TXT _dmarc = "v=DMARC1; p=quarantine; rua=mailto:zb2252@columbia.edu"`.
  Completes email auth alongside the existing SPF + DKIM on the Cloudflare Email
  Routing setup.

### Changed
- **Docs rewritten to the static-site reality**: `claude.md` (removed the legacy
  Wiki.js server/deploy/backup sections, added the Astro-Starlight-on-Pages
  description + a pointer to the final archive); the **disability-wiki-edit** skill
  (retired the GraphQL API / pull-mode sync / SSH-recovery / never-`git rm`
  machinery, replaced with the edit→PR→merge-to-main workflow — `git rm` is now the
  correct way to delete a page); `docs/INCIDENT_RESPONSE.md` (retired the droplet
  "path 2" DNS-rollback per its own post-decommission instruction). Project memory
  (`static-site-migration`, `wikijs-ops-gotchas`) marked historical.

### Security
- **Confirmed no DNS records point at the destroyed droplet.** The zone has no `A`
  records at all (apex + `www` are proxied CNAMEs to `disability-wiki.pages.dev`); the
  stale `sitemap-*` `A` record was already deleted at cutover. Origin IP no longer
  exposed anywhere in DNS.

---

## [2026-06-11 — 2026-06-12] — Static-site migration & cutover

### Changed
- **CUTOVER (2026-06-12): disabilitywiki.org now serves the Astro Starlight static site from Cloudflare Pages.** Custom domains (apex + www) attached to the `disability-wiki` Pages project; verified live: pages 200 (EN + es), `/en/*` 301s, stub/index/case redirects, 404, valid TLS. Publishing is now merge-to-main. The Wiki.js droplet remains as rollback until decommission — **scheduled for 2026-07-10** (Claude scheduled task `droplet-decommission-day`: final archived backup, droplet destroy, DNS cleanup, docs/skill rewrite); CLAUDE.md and the edit skill carry legacy banners.

### Fixed
- **Phantom git submodule entry removed** (`disability-wiki` gitlink with no `.gitmodules`): harmless locally for months, but it made Cloudflare's repo clone fail (`fatal: No url found for submodule path`), blocking the first Workers Builds deployment.
- **17 broken Spanish links fixed (live bugs)** — surfaced by the migration Phase 3 link verification (143,514 rendered hrefs checked, now 0 broken): wrong community/condition/crisis slugs across 14 es/ files, including crisis-hotline paths and one wrong-region link (Indonesia under south-america). The repo link validator misses es-slug mismatches; verification report: `docs/migration/VERIFICATION_2026-06-12.md`.
- **Wiki.js-era "This page has moved" stubs become true redirects on the static site** (8 stubs: accessibility-statement root, foundations/how-to-use-this-wiki, start/{disability-models,for-allies,what-is-disability} EN + es): marked `draft: true` so the static build excludes them from pages/sidebar and serves redirects instead; Wiki.js ignores the field, so the live stubs keep working until cutover. FAQ links repointed from stubs to the canonical foundations/ pages.
- **Residual `[[wikilink]]` syntax cleared from the four start/ pages (EN + es)**: ~50 unsupported wikilinks rendering as literal bracket text (missed by the 2026-06-08 sweep), many pointing at pages that moved (`/about/contact` → `/start/contact`, `/start/welcome` → `/foundations/welcome`, `/library` → `/media`) or were never created (`/about/privacy` etc., now unlinked plain text). Broken hand-maintained "Previous/Next page" nav lines removed.

### Changed
- **Frontmatter titles aligned to each page's written H1** (119 pages, EN + es): many frontmatter titles were slug-generated ("Tv Shows", "Tiktok Creators") while the body H1 carried the real title ("Disability on Television"); titles now match the H1. Improves Wiki.js page titles/search/SEO today and lets the new static site render a single H1. One inverse fix: the es filing-a-complaint H1 was all-caps and now uses the frontmatter title.

### Added
- **Static-site migration Phase 4 (deploy config)**: `site/wrangler.jsonc` for Cloudflare Workers static-assets hosting (assets from `dist/`, 404-page handling) — Workers Builds deploys on merge; Pages is in maintenance mode upstream, so the site targets Workers from the start.
- **Static-site migration Phase 2** (`site/`): Cloudflare `_redirects` file (`/en/*` → `/*` 301s, home aliases, stub-page targets, dropped `/regions`); custom 404 leading with crisis links (EN + es); `robots.txt` + sitemap pointer; pride-flag favicon; WCAG-AA accent palette for light/dark themes. Sweep guard (`scripts/sweep_noncontent_pages.py`) now covers the `site/` prefix — the 404 page leaked into Wiki.js as a published page and was unpublished.
- **New site nav: autogenerated sidebar** (`site/`): the hand-maintained Wiki.js nav (22 groups / 153 links, English-only labels on `/es/`) is replaced by a sidebar autogenerated from the 23 content directories — ordered start/foundations/crisis first, section labels from index-page titles with proper Spanish translations, and it can never go stale when pages are added.
- **Static-site migration Phase 1** (`site/`): Astro Starlight scaffold that builds all wiki content — 539 pages in ~13s — with existing markdown symlinked in place (no content moves), en at root + es under `/es/` (URLs unchanged), sidebar generated from the Wiki.js nav export, Pagefind search (en+es), git-derived last-updated dates, and a generated sitemap (Wiki.js served none). Not yet deployed.

### Fixed
- **48 pages had YAML-invalid frontmatter** (unquoted colons in title/description) — tolerated by Wiki.js, fatal to strict parsers; values now quoted (rendering unchanged).

### Removed
- **Legacy duplicate rights stubs deleted** (6 pages, EN + es): `Rights/Overview` and `Rights/North-America/US/{ADA,Fair-Housing}` were 25-line unpublished leftovers shadowing the real `rights/us/*` pages (flagged in the 2026-06-05 page review). DB rows deleted via API first, then repo files.

### Added
- **Static-site migration Phase 0** (`docs/migration/`): decided Wiki.js → Astro Starlight on Cloudflare Pages; exported the DB-only state (nav tree, site config, logo) and reconciled DB vs repo — two nav-linked pages that existed only in the Wiki.js DB (`foundations/welcome`, `crisis/emergency-disaster-preparedness`) exported into the repo so it is now the complete source of truth; `regions/index` (empty, unlinked) marked drop+redirect. Plan and findings in `docs/migration/MIGRATION_PLAN.md`.

### Fixed
- **Unfilled footer placeholders replaced with real `/start/contribute` links** (54 instances, 26 files): `**Share feedback:** [Feedback link]` and `[Link to contribution form]` were published as-is on 12 English pages (the eight daily-living pages, adult-and-continuing-education, in-person-community, youth-student-communities, family-control-and-gaslighting) and their 12 `es/` counterparts; the EN and es glossary indexes had three unlinked `[Link to form →]`-style placeholders each. All now point to `/start/contribute` (`/es/start/contribute` on Spanish pages) per the canonical contribute pathway.

### Changed
- **Hand-maintained "Last updated" footer lines removed from all content pages** (~510 stamps across 484 EN + es pages). Most stamps said "January 2026" or "November 2025" even on pages corrected in the June 2026 audits, understating freshness on exactly the pages (crisis hotlines) where it matters. Wiki.js's automatic updated-at timestamp is now the single source of truth for page freshness.

### Fixed
- **Spanish sync of the 2026-06-10 audit corrections** ([PR #20](https://github.com/Beaudoin0zach/disability-wiki/pull/20), pending merge): all 18 `es/` counterparts of the corrected English pages updated — fabricated/wrong crisis numbers removed from Spanish (Nigeria SURPIN, Kenya 1199, Vietnam, Venezuela, Ghana, Zimbabwe, Egypt, Hungary, Canada 988) plus Aktion T4 / CRPD / VA SAH / LeDeR / Ruderman / JAWS fact corrections. Two new English-source flags recorded in `docs/translation-source-accuracy-flags.md` (Nigeria "Lifeline works nationwide" leftover; Thailand leaf page's obsolete Samaritans number).

---

## [2026-06-10]

### Fixed
- **Accuracy audit of ~200 previously unaudited English pages** (PR #19; tracker `AUDIT_RESULTS_2026-06-10.md`):
  - Verified crisis-hotline corrections (2+ primary sources each): fabricated "Lifeline Nigeria" removed → SURPIN; Kenya Red Cross → 1199; Vietnam's listed "hotline" was a bank's customer-service line → Ngày Mai; Venezuela → FPV LAPSI; Ghana MHA; Zimbabwe → Samaritans Bulawayo; Egypt MoH 16328; Indonesia → Healing119; Thailand Samaritans number change; Hungary LESZ/Kék Vonal relabel; retired Talk Suicide Canada → 988; Trans Lifeline hours.
  - Factual corrections: Aktion T4 death-toll contradiction reconciled (USHMM); CRPD 193 parties / 164 signatories + enforceability hedge; VA SAH grant $126,526 FY2026; police-killings and arrest stats attributed (Ruderman 2016, McCauley AJPH 2017); UK learning-disability mortality gap corrected to LeDeR; JAWS pricing date-stamped.
- `community/online-communities/discord.md` rewritten as a genuine Discord page (was duplicated Reddit content); scam/safety note added to the online-communities index.

### Added
- National Domestic Violence Hotline safety box on `relationships/dating-and-relationships.md`.

---

## [2026-06-09]

### Changed
- **Contribute pathway canonicalized on `/start/contribute`** (PRs #14–#18): dead Google Form dropped in favor of the email CTA, site nav repointed, 244 inbound links repointed (EN + es), `/glossary/how-to-contribute` reframed as the Technical Contribution Guide.

### Fixed
- **Mexico/Argentina crisis-number corrections** (PR #11, life-safety): unverifiable CONADIS/CNDH and ANDIS numbers replaced with verified ones; Argentina emergency-number block corrected (100 = firefighters, not police).
- Intersectionality essays sourced/hedged per Tier D audit (PR #12); RespectAbility survey deep-linked.
- Accessibility: sole-carrier emoji replaced with plain-text labels, image alt fixed (PR #9); bare-path link text relabeled across 64 links (PR #14).

### Added
- Politics of Disability reading pathway + expanded books/bibliography, with full Spanish parity (PRs #7–#8); `professionals/accessible-course-design.md`.
- `scripts/publish_page.py` — pushes file content into the Wiki.js DB when force-sync fails to import it (the known sync quirk).

---

## [2026-06-06 — 2026-06-08]

### Fixed
- **First full content accuracy audit** (`AUDIT_RESULTS_2026-06-06.md`, employment/education/benefits/rights/crisis): Tier A crisis-hotline corrections (Mexico Línea de la Vida, Thailand DMH 1323, India Tele-MANAS, Indonesia Healing119, Philippines NCMH, UK lines); blanket "all free/confidential/24-7" and false "verified" claims replaced with hedged per-service wording; benefits figures refreshed to 2026 (SSI $994 FBR / $1,690 SGA, Medicare, veterans MAPRs); IDEA complaint deadlines + OCR misrouting fixed; §503/§504 conflation and Spain LISMI naming corrected.
- **Broken links cleared to zero repo-wide**: validator script repaired, ~110 stale links fixed, dangling in-page TOC anchors repaired (EN + es), unsupported `[[wikilinks]]` converted.

### Added
- **Full Spanish locale (`es/`, ~269 pages)** committed to the repo and synced to all audit corrections, with translation glossary/conventions, canonical crisis-page blocks, language-aware meta descriptions, and a source-accuracy flags log (`docs/translation-source-accuracy-flags.md`).
- Claude Code project skills tracked in-repo (`.claude/skills/`): Spanish translation/sync, AI-slop detection, accuracy fact-checking, wiki editing/publishing, link hygiene, content accessibility audit.

---

## [2026-06-04 — 2026-06-05]

### Fixed
- Dead-link audit + remediation (PR #2); full page review + remediation (PR #3, `PAGE_REVIEW_2026-06-05.md`).

### Added
- Intersectionality stubs pilot, 4 pages (PR #4); self-management pilot pages — Autistic Burnout, ADHD Medication Access (PR #6).

---

## [2026-01-11 — 2026-01-13]

### Security
- Removed hardcoded credentials from the repo; added `SECURITY.md` hardening guide; documented implemented security features (TLS/HSTS, security headers, rate limiting, **daily automated backups at 3 AM UTC**).

### Removed
- Unrelated langworthywatch Hugo content split out to its own project.

---

## [2.5.310] - 2026-01-06

### Updated
- **Wiki.js Version**: Upgraded from 2.5.309 to 2.5.310
  - Updated local installation (Mac)
  - Updated live production server (DigitalOcean)
- **Repository Organization**: Major cleanup and restructuring
  - Created `scripts/` directory for Python utilities
  - Created `docs/` directory for documentation
  - Created `backups/` directory for archives
  - Moved files to appropriate locations

### Added
- **Documentation**:
  - `claude.md` - Comprehensive technical documentation covering:
    - DigitalOcean server details
    - Wiki.js deployment (local and live)
    - Docker configuration
    - Update procedures
    - Maintenance tasks
    - Troubleshooting guide
  - `QUICK_REFERENCE.md` - Fast command reference guide
  - `scripts/README.md` - Utility scripts documentation
  - `docs/README.md` - Documentation directory guide
  - Updated `README.md` with new structure

- **Scripts**:
  - `scripts/generate_descriptions.py` - SEO meta description generator
    - Updated 232 of 254 files with descriptions
  - `scripts/validate_wiki_links.py` - Internal link validator
    - Validated 1,758 links across 254 files
    - Found 15 broken links

- **Infrastructure**:
  - `.gitignore` improvements (Docker volumes, Python cache, backups)
  - `backups/.gitkeep` to maintain directory structure

### Fixed
- Meta descriptions added to 232 markdown files (155-160 characters each)
- Identified 15 broken internal links for repair
- Repository structure now properly organized

---

## [2.5.309] - 2026-01-06

### Updated
- **Wiki.js Version**: Upgraded live server from 2.5.308 to 2.5.309
  - Backed up configuration: `docker-compose.yml.backup-2.5.309`
  - Successfully pulled and deployed new image
  - Verified startup and database connectivity

### Changed
- Docker Compose configuration updated on live server
- Image version pinned to `requarks/wiki:2.5.309`

---

## [2.5.308] - Initial Deployment

### Added
- Initial Wiki.js installation on DigitalOcean
- PostgreSQL 13 database setup
- Docker Compose configuration
- 254 markdown content files across categories:
  - Benefits & Programs
  - Disability Rights
  - Housing Resources
  - Employment Rights
  - Education
  - Healthcare
  - Legal Resources
  - Assistive Technology
  - Transportation

### Infrastructure
- DigitalOcean Ubuntu 22.04 LTS droplet
- Docker containerization
- Port mapping: 8080:3000
- Database volume persistence

---

## Content Statistics

### Current Content (as of 2026-06-10)
- **English Pages**: ~290 markdown content files
- **Spanish Pages**: 269 markdown files under `es/` (full locale)
- **SEO Coverage**: meta descriptions regenerated repo-wide, EN + es (June 2026)
- **Link Health**: 0 broken internal links (cleared June 2026; run `scripts/validate_wiki_links.py` to re-check)
- **Accuracy**: two full content audits completed (`AUDIT_RESULTS_2026-06-06.md`, `AUDIT_RESULTS_2026-06-10.md`)

### Categories
- Benefits (SSDI, SSI, Medicaid, Medicare, VA)
- Rights (ADA, IDEA, Section 504, Fair Housing)
- Housing (Accessible housing, modifications)
- Employment (Accommodations, workplace rights)
- Education (K-12, IEPs, 504 plans, college)
- Healthcare (Conditions, treatments, resources)
- Legal (Disability law, advocacy)
- Technology (Assistive tech, accessibility)
- Transportation (Transit, paratransit)
- Crisis (Emergency resources, hotlines)

---

## Maintenance History

### Database Backups
- Automated daily backups active since January 2026 (3 AM UTC; daily/weekly/monthly rotation — see CLAUDE.md)

### Security Updates
- Server OS: Ubuntu 22.04.5 LTS
- TLS/HSTS, security headers, and rate limiting active (January 2026 hardening)
- Wiki.js: Version 2.5.310

---

## Known Issues

Open content work is tracked in the audit files and translation flags log:
- Remaining P1 unsourced statistics and P2 safeguard additions — see `AUDIT_RESULTS_2026-06-10.md` "OPEN"
- Re-sweep of files skipped by the 2026-06-10 scan (sports/media/get-involved/relationships)
- `es/community/online-communities/discord.md` still carries the old Reddit content (English rewritten 2026-06-10)
- Two EN crisis-page flags: Nigeria "Lifeline works nationwide" leftover; Thailand leaf's obsolete Samaritans number — see `docs/translation-source-accuracy-flags.md`

### Missing Features
- [ ] Monitoring/alerting for downtime
- [ ] Email configuration for Wiki.js

---

## Planned Improvements

### Short Term
- [ ] Close remaining 2026-06-10 audit items (P1 verification rounds, P2 safeguards)
- [ ] Automated link checking (CI/CD)

### Medium Term
- [ ] Staging environment
- [ ] Search analytics

### Long Term
- [ ] Enhanced search with Elasticsearch
- [ ] Community contribution system
- [ ] Mobile app integration

### Completed (formerly planned)
- [x] Automated backup system (January 2026)
- [x] Broken-link cleanup — 0 broken repo-wide (June 2026)
- [x] Content contribution guidelines — `/start/contribute` canonical (June 2026)
- [x] Multi-language support — full Spanish locale (June 2026)

---

## Version Numbering

Infrastructure releases use Wiki.js version numbers (`[2.5.310] - YYYY-MM-DD`). Content and tooling changes are tracked by date (`[YYYY-MM-DD]`), grouped per day or per work stretch. Work merged but not yet deployed/verified live goes under `[Unreleased]`.

---

## Contributing

When making changes:
1. Update this CHANGELOG with your changes
2. Include date and version number
3. Categorize changes: Added, Changed, Deprecated, Removed, Fixed, Security
4. Link to related issues or PRs when applicable
5. Be specific and concise

---

*Changelog maintained since January 6, 2026*
