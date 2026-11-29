# Disability Wiki research section: design

**Status:** draft, 2026-11-29. Zach reviewed it the same day; his decisions and additions (relayed by the wiki maintenance session) are folded in and listed in section 11. Nothing here is built. This document was drafted in Zach's separate reading-notes repo and copied here on 2026-11-29; this copy is now the one to edit.

**Drafted by:** Claude, from a read of the wiki repo. I'm not disabled, so treat this as scaffolding for disabled reviewers to change.

---

## 1. What the section is for

> **How knowledge about disabled people gets made, how to judge it, and how we make our own.**

That one sentence is the test for whether a page belongs in `research/`. Three other sections already do neighbouring jobs, and the research section should link to them instead of repeating them:

| Job | Where it already lives |
|---|---|
| Ideas and frameworks (models, disability justice, crip time, epistemic injustice) | `foundations/` and `glossary/` |
| What was done to disabled people, including by researchers | `history/` |
| The reading list | `glossary/bibliography.md` |

## 2. What I found in the repo

I read the seven `research/` pages, the `foundations/` pages on models, culture, language and epistemic injustice, the `history/` pages on eugenics, institutions and political economy, `glossary/bibliography.md`, `glossary/editorial-guidelines.md`, `docs/contribution-model.md` and the history part of `docs/CLAIMS.md`. I did not read the Spanish pages or the unmerged worktrees.

**The wiki is further along than the research section suggests.**

- `glossary/bibliography.md` already lists Oliver, UPIAS, McRuer, Kafer, Sins Invalid, Piepzna-Samarasinha, Russell, mad studies, Meekosha, Hamraie, Fricker and Samuels. It even notes the critiques of Puar.
- `foundations/disability-models.md` covers disability justice and the neurodiversity paradigm, each with a "where it falls short" part.
- `foundations/epistemic-injustice.md` is a finished concept page with a good pattern: plain opening, "the short version" box, where it shows up, what helps.
- `history/institutionalization-and-deinstitutionalization.md` already names the Willowbrook hepatitis research.

**So the research section's problem is narrower than I first said.** The disabled-led scholarship is in the wiki; the research pages just don't use it. They cite the UN convention, ethics bodies and inclusive-research academics, and they speak to researchers about how to treat disabled people.

**Correction to my earlier brainstorm:** I proposed "concepts from the inside" as a new part of the research section. That would duplicate `foundations/`. Concept pages should go there (see section 6).

## 3. Who it's for

Primary reader: disabled people, including people new to disability and people who have never read research. Secondary: students and disabled people doing research. Third: outside researchers.

The current index names "researchers, students, advocates, and community organizers." The rewrite should replace that with paths by need:

1. I saw a study or a headline and want to know whether to trust it.
2. Someone asked me to take part in a study.
3. I want to find out something myself, or with my group.
4. I'm a researcher and want to do this properly.
5. I want to study disability formally.

## 4. Page plan

Seven pages exist. The plan keeps all seven, reframes three, and adds six in `research/` plus one in `history/`.

| # | Page | Change | Serves path |
|---|---|---|---|
| 1 | `index` | Rewrite around the five paths. Add the review-status label. Fix the copied footer. | all |
| 2 | **How this section is made** | New. The charter (section 5). | all |
| 3 | **Research by us** | New. A short history of disabled people producing knowledge. | 1, 3 |
| 4 | **Reading research about us** | Reframe of `how-to-interpret-disability-data`. | 1 |
| 5 | **If you're asked to take part in a study** | New. | 2 |
| 6 | **Doing our own research** | New. | 3 |
| 7 | `ethical-research-with-disabled-communities` | Reframe as "What disabled communities expect from researchers." | 4 |
| 8 | `accessible-research-tools` | Keep. Light edits. | 3, 4 |
| 9 | `disability-statistics` | Keep. Add who decides who counts. | 1 |
| 10 | `studies-archive` | Restructure. Plain-language summaries live here. | 1 |
| 11 | `academic-programs` | Keep. Add studying while disabled. | 5 |
| 12 | **Questions we want answered** | New. Curated agenda page. | 3 |
| 13 | **Harms still happening, and how to repair them** | New, later. In `research/`. | 1, 4 |
| 14 | **Research on disabled people: what happened and what changed** | New, later. In `history/`. | 1 |

### Notes on each new or reframed page

**3. Research by us.** This is the page that makes the section disability-led, and nothing like it exists on the wiki now. It tells the story of disabled people taking control of research:

- Residents of a UK care home invited researchers in during the 1960s and were written up as socially dead. Paul Hunt's reply, "Settling Accounts with the Parasite People" (1981), is the origin story of the field's distrust of outside experts.
- UPIAS (1976) and Oliver (1992): research should be controlled by disabled people.
- Psychiatric survivors: Chamberlin's *On Our Own* (1978) and survivor-controlled research.
- People with learning disabilities as co-researchers (Walmsley & Johnson, already cited).
- Autistic-led work: Sinclair's "Don't Mourn for Us" (1993), Milton's double empathy problem (2012), the AASPIRE partnership.
- Deaf studies: Ladd's Deafhood and "Deaf gain."
- Disability justice and the Global South (Sins Invalid, Meekosha; both already in the wiki bibliography).

Each strand gets a short paragraph, one or two sources, and a link out. The page should also say what this tradition has been criticized for, so it isn't a victory lap.

**4. Reading research about us.** Keep the existing data-literacy content. Add:

- Two missing checklist questions: *who paid for this?* and *who decided what counts as a good result?*
- A part on outcomes: studies that count "success" as seeming less disabled.
- A part on quality-of-life claims. Non-disabled people rate disabled lives lower than disabled people rate their own (Albrecht & Devlieger 1999), and that gap is built into cost-effectiveness measures (National Council on Disability 2019).
- Two or three worked examples of reading a real headline. Each needs a CLAIMS row.
- A short guide to common tropes: tragedy, burden, overcoming, the "supercrip," inspiration, the faker, the eternal child. The media history page already covers some of these, so link to it and keep this part brief.
- A short guide to how different fields picture disability, so a reader can tell what lens a study is using:

  | Field | How it tends to picture disability | What to watch for |
  |---|---|---|
  | Medicine | A condition to diagnose, treat or cure | Success measured as fewer symptoms or more "normal" function |
  | Psychology | Something a person adjusts to or copes with | Assumed grief or stages; distress blamed on the person, not the barriers |
  | Economics | Work limitation, cost or lost productivity | People counted as a burden; quality-of-life scores that rate disabled lives lower |
  | Education | A special need to assess and place | Deficit labels; segregation presented as support |
  | Rehabilitation | Lost function to restore | Independence defined as doing things without help |
  | Public health | An outcome to prevent | Disabled people treated as the failure of prevention, not as a population with health needs |
  | Technology and design | A problem for a gadget to solve | Devices designed without disabled people ("disability dongles," technoableism) |
  | Media | A story device | The tropes above |

  Each row is a generalization. Every field also has disabled people and critics working inside it, and the page should say so.

**5. If you're asked to take part in a study.** The most practical new page and the best fit for the primary reader. Questions to ask, what consent means, the right to stop, how to get the results, and where to complain. One item is load-bearing and must go through CLAIMS before publication: **whether research payments count as income for benefits.** It varies by program and country, so the page should be US-first and say so.

**6. Doing our own research.** A toolkit for a disabled person or group:

- Turning a problem into a question.
- Methods that don't need a university: surveys, interviews, photo and mapping projects, and public-records requests.
- Ethics without a review board: community review, consent, storing data safely.
- Working with a university on your terms: who owns the data, who is named as author, who gets paid.

- **If your university has no disability studies program.** How to bring disability into the degree you're in: finding one supportive faculty member, independent study, a committee member from another institution, reading groups, open-access journals such as *Disability Studies Quarterly*, and the Society for Disability Studies. It should say plainly that the disability services office is not the same thing as disability studies. Links to the programs page.
- **An FAQ on ethics and law, aimed at preventing harmful research.** Likely questions:
  - Do I need ethics board approval? What if I'm not at a university?
  - How does consent work when someone has a guardian, or needs support to decide?
  - Can I interview people in my own community, and what changes when everyone knows everyone?
  - What do I do if someone tells me about abuse or a risk to their safety?
  - Can I record, and how do I store recordings and notes?
  - Can I pay people, and could payment affect their benefits?
  - Can I publish someone's story, and can they take it back?
  - Is health information I collect covered by privacy law?

  Almost every answer here is a legal or procedural claim that a reader would act on. Each needs a CLAIMS row and a stated jurisdiction (US first), and the page needs a clear "this is not legal advice" line. This FAQ is the highest accuracy risk in the whole section after the harms pages.

It links to `accessible-research-tools` instead of repeating it. It must also carry one honest rule: **report what you find, including results your group hoped not to see.** That is what separates research from campaigning and it protects the group's credibility.

**7. What disabled communities expect from researchers.** Keep the current practical content. Change who is speaking: the community sets terms, the researcher meets them. Add disabled-authored sources (Oliver; Stone & Priestley 1996; Kitchin 2000), Tuck's warning about research that documents only damage, and links to named cases in `history/`.

**10. Studies archive.** Add a "research led by disabled people" group at the top. Give each entry three fields: who led it, who funded it, and a two-sentence plain-language summary. This replaces a separate plain-language summaries page. Every summary ships in English and Spanish, or carries an "English only for now" note.

**12. Questions we want answered.** A curated static page, fed by suggest-an-edit and the contact email. Each question shows a status: received, being looked into, answered (with link), or declined (with reason). No voting or accounts.

**13. Harms still happening, and how to repair them** (`research/`). Zach split the original harms page in two. This half is about the present:

- **Common harms:** deficit framing; outcomes that reward seeming less disabled; relying on parents, staff or clinicians to speak for people; leaving disabled people out of studies; taking stories and data and giving nothing back; studying only damage (Tuck); asking the same communities again and again.
- **Repair, if you've contributed to these.** Written for researchers and professionals without assuming bad intent: name what was done, correct the record where you can, share results and data back, pay people, change your methods, and bring disabled people into decisions. This is the restorative frame: responsibility named in order to obligate repair.
- **If your field never taught you this.** A starting path for people trained in fields that don't cover the social model or disability justice: what to read first (linking to Foundations), and what to change in practice first.

Any statistic used here (for example on clinicians' views of disabled people's quality of life, or on exclusion from clinical trials) needs a CLAIMS row.

**14. Research on disabled people: what happened and what changed** (`history/`). The other half: past cases and what came of them, meaning commissions, lawsuits, laws and safeguards. Willowbrook is already on the institutions page. Fernald and the Eugenics Record Office would be new. One entry per case, with every factual line and every outcome sourced in CLAIMS.

A caution on Tuskegee: the US Public Health Service syphilis study belongs here as the origin of modern research safeguards (the National Research Act of 1974 and the Belmont Report), not as a disability-research case. The wiki's CLAIMS ledger already has rows on the Tuskegee Institute polio center, which is a different thing. The page must keep the two apart.

Both pages are built last, because they carry the most accuracy and legal risk.

## 5. The charter ("How this section is made")

A short public page. It should say only what is true today:

- **Who writes and reviews.** One maintainer publishes. A review group of disabled people is being recruited and will be able to block research pages. Until it exists, pages carry a "not yet community-reviewed" label. The page should say honestly that earlier outreach mostly went unanswered.
- **How pages are drafted.** Decided: disclose broadly, along the lines of "AI tools may have been used in any part of developing this page." Pair it with how errors get caught (the claims ledger and corrections process), so the disclosure comes with the safeguard.
- **Tracking.** Say nothing about tracking here until the Google Tag Manager finding is resolved (see section 8). The charter must not repeat a "no tracking" promise that the live site doesn't currently keep.
- **Whose work is cited first.** Disabled-led organizations, and authors who publicly identify as disabled. The wiki never guesses or states anyone's disability status.
- **Money.** Unfunded. Nobody is paid, including survey respondents. This changes if funding arrives.
- **Feedback.** The survey is choices-only by design, so open comments go to the contact email. Survey results get a public page, with what changed because of them.
- **Limits.** English and Spanish only. Strongest on the US and UK. Oral history is not part of this section.
- **Corrections.** How to report an error and how fixes are recorded.

## 6. Concept pages belong in Foundations

Follow the `epistemic-injustice.md` pattern, one page at a time, each reviewed before the next starts. Candidates, in rough order of reader usefulness:

1. Crip time (currently a paragraph in `disability-culture`)
2. Access intimacy (currently a glossary line)
3. The double empathy problem
4. Compulsory able-bodiedness
5. Monstrosity and the freak show, written around the debate over reclaiming those words. This could instead sit beside `history/disability-in-media-history.md`.
6. Debility, with the critiques the wiki bibliography already flags

Added by Zach:

7. **Sick Woman Theory** (Johanna Hedva, 2016). Zach confirmed this is the essay he meant. The citation still needs checking against the source.
8. **The sick role** (Talcott Parsons, 1951). This one is different in kind: it is a non-disabled sociologist's idea about ill people, and disability scholars have criticized it for assuming illness is temporary and that the patient's job is to comply and recover. The page should be written as "an idea about us, and what's wrong with it."
9. **Crip tax**: the extra costs of living as a disabled person. It is a community term, and I don't know who coined it, so the page shouldn't credit anyone without a source. Any figure for the size of those costs needs a CLAIMS row. Check first whether an existing page already covers disability-related costs.

Because of the sick role, the research index should link to concept pages in two groups: "Ideas disabled people built" and "Ideas about us worth questioning." Monstrosity sits in the second group, with the reclaiming debate bridging to the first.

## 7. Rules every research page follows

- Opens with why this matters to the reader, then a "short version" box.
- Plain language is the main text, not a separate version.
- Sources are listed with disabled-led ones first.
- Any fact a reader might act on has a row in `docs/CLAIMS.md` before the page ships.
- English and Spanish ship together, or the page says "English only for now."
- The copied footer is replaced with one specific to the page.

## 8. How we'd know it's working

**Open issue (2026-11-29):** the wiki session found Google Tag Manager being injected into every live page at the Cloudflare edge. That conflicts with `privacy.md`, which promises no tracking. It is being raised with Zach in that session. Until it is resolved, nothing in this section or the charter should describe the site as tracking-free. An earlier version of this section said the site had no analytics; that was wrong.

Decide these before building, so the section can fail honestly:

- **Review:** did the review group change or block anything? If it never does, it isn't a real check.
- **Survey:** does "who should this section be for?" come back matching the plan? If respondents say researchers and students, the plan is wrong, and it should change. This is the main audience check.
- **Page visits (rough, secondary):** Cloudflare traffic numbers exist, but the last 30 days are heavily automated (about 84k of 377k page views from headless Chrome, and near-uniform counts across every crisis-hotline country page). Raw counts can't measure audience without bot filtering. Compare reader-facing pages (4, 5, 6) with the researcher-facing page (7) only after filtering, and treat the result as a hint.
- **Helpful counts:** the anonymous "Was this page helpful?" yes/no counts are the only per-page signal. They have no denominator, so they can't show how many people read a page. Use them only as a warning: a reader-facing page (4, 5, 6) with mostly "no" answers needs rework.
- **Sources:** each page cites at least as many disabled-led sources as institutional ones.

## 9. Build order

1. Charter and rewritten index
2. Reading research about us
3. If you're asked to take part in a study
4. Research by us
5. Concept pages in Foundations, one at a time
6. Doing our own research
7. Ethics page reframe; statistics and programs edits
8. Studies archive restructure
9. Questions we want answered
10. Research on disabled people: what happened and what changed (`history/`)
11. Harms still happening, and how to repair them (`research/`)

Steps 3 and 4 are new compared with the order agreed earlier. They come early because they serve the primary reader most directly. The ethics-and-law FAQ in step 6 can ship after the rest of that page if its claims take longer to verify.

## 10. Out of scope

- Oral history, including any "archive planned" page (tabled).
- Anything about UB or West Seneca (dropped).
- Voting, comments or accounts.
- Free-text survey questions.

## 11. Decisions (Zach, 2026-11-29, relayed by the wiki maintenance session)

1. **Concept pages go in Foundations.** Sick Woman Theory, the sick role and crip tax are added as candidates (section 6).
2. **AI use is disclosed,** worded broadly (section 5).
3. **Research harms are split:** past events and what came of them in `history/`; harms still happening and how to repair them in `research/` (pages 13 and 14).
4. **Review group:** Zach will recruit now. Earlier outreach mostly got no replies. He moderates r/disabilityrights and has linked the wiki there.

One caution on recruiting: a subreddit he moderates is a reasonable place to start, but reviewers drawn only from a space where he holds moderator power are less free to block his work. Recruit from at least one place where he has no role.

Still open:

- The Google Tag Manager finding and what the charter can say about tracking.

## 12. Sources

All sources named here are in Zach's separate reading-notes repo (`disability-studies/bibliography.md`, not in this repository) under "Disability-led research and methods" and "Concepts and critical reading added 2026-11-29," marked unverified. None should be cited on the wiki until checked.
