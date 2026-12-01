# Catalogue export for the wiki

**Exported:** 2026-12-01. **Threshold:** `catalog-checked` and above. This folder is generated; do not edit it. Edit the working catalogue and export again.

| | |
|---|---|
| Works exported | 659 of 1026 in the working catalogue |
| By status | catalog-checked 659 |
| On at least one lane | 188 |
| Lanes | 28, of which 0 have a reviewed argument included |
| Laws and cases held back | 0 |

**What is left out on purpose.**

- Rows below the threshold.
- Laws and court cases, until each has a primary source for what it says.
- The columns `provenance`, `note`, `creator_detail` and `what_to_check`.
- Links on hosts nobody has vetted. A link is exported only when `url_kind` is doi, publisher, repository, government or catalog. A row without a link still has its `catalog_record`.
- Lane arguments that have not been reviewed. Their lanes are listed by name only.
- Reading progress: the statuses "reading" and "read" are exported as `catalog-checked`.

**What the statuses mean.** `catalog-checked`: the work matches a library catalog record. `source-checked`: this project opened the work's own page and found its title, and its author where one is named. `link-seen`: its title, author and link were seen on a source page by a web search. Neither means the work has been read for this project.

**How to describe these lists in public.** They were drafted or gathered with the help of an AI model and then checked as described above. Call them starting lists, not the field.

**Authors.** `creators` is written given name first, with a semicolon between names. `creator_sort` holds the first creator's family name where it is known, and is empty where it is not. `language_of_work` uses language codes separated by semicolons.

Columns in `works.csv`: id, type, title, title_original, title_lang, title_translit, title_gloss, creators, creator_role, creator_sort, year_published, period_covered, publisher_or_venue, shelf, region, language_of_work, status, status_note, catalog_record, url, url_kind, url_last_checked, url_archive, free_to_read, ia_lending, ia_lending_checked.
