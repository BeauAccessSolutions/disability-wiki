#!/usr/bin/env python3
"""
Internal Link Validator for Disability Wiki (Wiki.js content)
Checks English and Spanish markdown pages for broken internal links and
missing descriptions.

Content lives at the repository root (benefits/, rights/, crisis/, ...), so
BASE_DIR is the repo root (this file is in scripts/). Non-content trees are
excluded so the broken-link total is trustworthy. The Spanish locale (es/) is
scanned as a separate tree with its own totals: /es/<path> links resolve to
es/<path>.md, and /<path> links resolve to the English tree (es pages
intentionally link some shared English assets).
"""

import re
import sys
from pathlib import Path
from collections import defaultdict

# Repo root is the parent of scripts/. Content pages live directly under it.
BASE_DIR = Path(__file__).resolve().parent.parent

# Directories that are not English content pages — excluded from the English
# scan so its totals reflect real, fixable links rather than docs/backup noise.
EXCLUDE_DIRS = {
    'es',                     # Spanish locale (scanned separately below)
    'docs', 'scripts', 'backups', 'node_modules', '.git', '.claude',
    'archetypes',             # template scaffolding
    'page-review-2026-06-05', # point-in-time review snapshot
    'resources',              # generated assets
    'disability-wiki',        # legacy/empty export dir
    'data',                   # data files (creators.yaml, catalogue export), not pages
}

# Asset/file links are not page links; never flag these as "broken pages".
ASSET_EXTS = ('.png', '.svg', '.jpg', '.jpeg', '.gif', '.webp', '.pdf',
              '.ico', '.css', '.js', '.json', '.xml', '.txt', '.zip')

def extract_frontmatter(content):
    """Extract YAML frontmatter from markdown (simple parsing)"""
    if not content.startswith('---'):
        return {}, content

    parts = content.split('---', 2)
    if len(parts) < 3:
        return {}, content

    # Simple YAML parsing - extract description field
    frontmatter_text = parts[1]
    body = parts[2]

    frontmatter = {}
    for line in frontmatter_text.split('\n'):
        if ':' in line:
            key, value = line.split(':', 1)
            frontmatter[key.strip()] = value.strip()

    return frontmatter, body

def extract_links(content):
    """Extract all markdown links from content"""
    # Pattern for [text](url) and [text](/path)
    pattern = r'\[([^\]]+)\]\(([^\)]+)\)'
    return re.findall(pattern, content)

def is_internal_link(url):
    """Internal page link = absolute Wiki.js path, not external, anchor, or asset."""
    if not url.startswith('/'):
        return False
    if url.startswith(('http://', 'https://', 'mailto:', '//')):
        return False
    # Strip an anchor before checking the extension.
    path_only = url.split('#', 1)[0]
    if path_only.lower().endswith(ASSET_EXTS):
        return False
    return True

def link_form_problem(url):
    """Return why a page link's *form* breaks on the static site, or None.

    Astro passes link URLs through verbatim, so these resolve to a file here but
    404 once rendered:
      - a ``.md`` suffix: ``/housing/housing-rights.md`` renders as that href,
        and the site serves ``/housing/housing-rights`` (no ``.md`` route).
      - a relative link: pages are served at ``/section/page/`` (trailing
        slash), so ``./other`` and ``../x`` resolve one level too deep. Use an
        absolute ``/section/page`` path instead.
    """
    if url.startswith('#') or re.match(r'^[A-Za-z][A-Za-z0-9+.-]*:', url) \
            or url.startswith('//'):
        return None  # same-page anchor or external/mailto/tel
    path_only = url.split('#', 1)[0].split('?', 1)[0]
    if not url.startswith('/'):
        if path_only.lower().endswith(ASSET_EXTS):
            return None
        return 'relative link (use an absolute /section/page path)'
    if path_only.endswith('.md'):
        return "'.md' suffix (renders as a 404 href; drop '.md', keep any #fragment)"
    return None

def normalize_wiki_path(link_url):
    """Normalize a page link URL to a candidate file path (``#anchor`` and
    trailing slashes stripped). A ``.md`` suffix is stripped here only so the
    target-exists check still runs; link_form_problem() rejects it separately.
    """
    path = link_url.split('#', 1)[0].lstrip('/').rstrip('/')
    if path.endswith('.md'):
        path = path[:-3]
    return path  # repo-root-relative, no extension

ASTRO_PAGES_DIR = BASE_DIR / "site" / "src" / "pages"

def check_link_exists(path):
    """A page link resolves if ``path.md`` or ``path/index.md`` exists, or if the
    route is a hand-built Astro page (``site/src/pages/<path>.astro`` or
    ``<path>/index.astro``), e.g. /survey/ and /contribute/. Those routes are real
    and still checked; only dynamic ``[param]`` routes would be invisible here.
    """
    if not path:
        return True  # bare "/" -> site root
    if (BASE_DIR / f"{path}.md").exists():
        return True
    if (BASE_DIR / path / "index.md").exists():
        return True
    if (ASTRO_PAGES_DIR / f"{path}.astro").exists():
        return True
    if (ASTRO_PAGES_DIR / path / "index.astro").exists():
        return True
    return False

def find_potential_links(content, all_pages):
    """Find potential internal links based on content keywords"""
    suggestions = []
    content_lower = content.lower()

    # Common disability wiki topics that should be linked
    topic_keywords = {
        'ssdi': '/benefits/us/ssdi',
        'social security': '/benefits/us',
        'disability rights': '/rights',
        'ada': '/rights/us/ada',
        'medicaid': '/benefits/us/medicaid',
        'medicare': '/benefits/us/medicare',
        'housing': '/housing',
        'employment': '/employment',
        'education': '/education',
        'crisis': '/crisis',
        'mental health': '/conditions',
    }

    for keyword, suggested_link in topic_keywords.items():
        # Check if keyword appears but link doesn't
        if keyword in content_lower and suggested_link not in content:
            suggestions.append(f"Consider linking '{keyword}' to {suggested_link}")

    return suggestions

def scan_files(md_files, collect_suggestions=False):
    """Scan published pages for broken internal links and missing descriptions.

    Link targets resolve against the repo root, so /es/<path> links land in the
    es/ tree and /<path> links land in the English tree regardless of which
    tree the linking page lives in.
    """
    results = {
        'broken_links': [],
        'all_links': [],
        'files_without_description': [],
        'suggestions_by_file': defaultdict(list),
        'scanned': 0,
    }

    for md_file in md_files:
        rel_path = md_file.relative_to(BASE_DIR)
        content = md_file.read_text(encoding='utf-8')

        # Parse frontmatter
        frontmatter, body = extract_frontmatter(content)

        # Only validate live (published) content pages. This skips internal
        # docs (READMEs, AUDIT_*, setup guides — all published:false or no
        # frontmatter) and unpublished drafts, so the broken-link total
        # reflects what's actually on the live site.
        if frontmatter.get('published', '').strip().lower() != 'true':
            continue
        results['scanned'] += 1

        # Check for missing description
        if not frontmatter.get('description') or frontmatter.get('description').strip() == '':
            results['files_without_description'].append(str(rel_path))

        # Extract links from body
        links = extract_links(body)

        for text, url in links:
            problem = link_form_problem(url)
            if problem:
                results['broken_links'].append({
                    'file': str(rel_path),
                    'text': text,
                    'url': url,
                    'target': problem,
                })
                continue
            if is_internal_link(url):
                results['all_links'].append((str(rel_path), text, url))

                # Normalize and check
                target = normalize_wiki_path(url)

                if not check_link_exists(target):
                    results['broken_links'].append({
                        'file': str(rel_path),
                        'text': text,
                        'url': url,
                        'target': f"not found: {target}.md"
                    })

        # Find suggestions (English-keyword heuristic; skipped for es/)
        if collect_suggestions:
            suggestions = find_potential_links(body, md_files)
            if suggestions:
                results['suggestions_by_file'][str(rel_path)] = suggestions

    return results


def main():
    print("=" * 80)
    print("DISABILITY WIKI - INTERNAL LINK VALIDATOR")
    print("=" * 80)
    print()

    # Find English content markdown files (skip excluded top-level trees).
    md_files = [
        f for f in BASE_DIR.glob('**/*.md')
        if f.relative_to(BASE_DIR).parts[0] not in EXCLUDE_DIRS
    ]
    print(f"Found {len(md_files)} content markdown files (excluding {', '.join(sorted(EXCLUDE_DIRS))})")

    # Spanish locale is a separate tree with its own totals so the English
    # baseline (0 broken) stays comparable across runs.
    es_files = sorted((BASE_DIR / 'es').glob('**/*.md'))
    print(f"Found {len(es_files)} Spanish (es/) markdown files\n")

    en = scan_files(md_files, collect_suggestions=True)
    es = scan_files(es_files)

    broken_links = en['broken_links']
    all_links = en['all_links']
    files_without_description = en['files_without_description']
    suggestions_by_file = en['suggestions_by_file']
    scanned = en['scanned']

    # Report results
    print("=" * 80)
    print("LINK VALIDATION RESULTS")
    print("=" * 80)

    if broken_links:
        print(f"\n❌ {len(broken_links)} BROKEN INTERNAL LINKS FOUND:\n")
        for link in broken_links[:10]:  # Show first 10
            print(f"File: {link['file']}")
            print(f"  Text: '{link['text']}'")
            print(f"  URL: {link['url']}")
            print(f"  Problem: {link['target']}\n")

        if len(broken_links) > 10:
            print(f"  ... and {len(broken_links) - 10} more (see report file)\n")
    else:
        print("\n✓ No broken internal links found!\n")

    # Spanish tree, reported separately.
    print("=" * 80)
    print("SPANISH (es/) LINK VALIDATION RESULTS")
    print("=" * 80)

    if es['broken_links']:
        print(f"\n❌ {len(es['broken_links'])} BROKEN INTERNAL LINKS FOUND IN es/:\n")
        for link in es['broken_links'][:10]:  # Show first 10
            print(f"File: {link['file']}")
            print(f"  Text: '{link['text']}'")
            print(f"  URL: {link['url']}")
            print(f"  Problem: {link['target']}\n")

        if len(es['broken_links']) > 10:
            print(f"  ... and {len(es['broken_links']) - 10} more (see report file)\n")
    else:
        print("\n✓ No broken internal links found in es/!\n")

    # Report missing descriptions
    print("=" * 80)
    print("FRONTMATTER ANALYSIS")
    print("=" * 80)
    print(f"\n📝 {len(files_without_description)} files missing descriptions\n")

    if files_without_description:
        print("Files without descriptions (first 10):")
        for file_path in files_without_description[:10]:
            print(f"  • {file_path}")
        if len(files_without_description) > 10:
            print(f"  ... and {len(files_without_description) - 10} more\n")

    # Summary
    print("\n" + "=" * 80)
    print("SUMMARY")
    print("=" * 80)
    print(f"Published content pages scanned: {scanned} (of {len(md_files)} candidate files)")
    print(f"Total internal links: {len(all_links)}")
    print(f"Broken links: {len(broken_links)}")
    print(f"Files missing descriptions: {len(files_without_description)}")
    print(f"Files with link suggestions: {len(suggestions_by_file)}")
    print(f"[es] Published pages scanned: {es['scanned']} (of {len(es_files)} candidate files)")
    print(f"[es] Total internal links: {len(es['all_links'])}")
    print(f"[es] Broken links: {len(es['broken_links'])}")
    print(f"[es] Files missing descriptions: {len(es['files_without_description'])}")

    # Suggestions sample
    if suggestions_by_file:
        print("\n" + "=" * 80)
        print("SUGGESTED INTERNAL LINKS (Sample)")
        print("=" * 80)
        sample_files = list(suggestions_by_file.items())[:5]
        for file_path, suggestions in sample_files:
            print(f"\n{file_path}:")
            for suggestion in suggestions[:3]:  # Max 3 per file
                print(f"  • {suggestion}")

    # Save detailed report (gitignored name, at repo root)
    report_file = BASE_DIR / 'link_validation_report.txt'
    with open(report_file, 'w', encoding='utf-8') as f:
        f.write("DISABILITY WIKI - INTERNAL LINK VALIDATION REPORT\n")
        f.write("=" * 80 + "\n\n")

        if broken_links:
            f.write(f"BROKEN LINKS ({len(broken_links)} found):\n")
            f.write("-" * 80 + "\n")
            for link in broken_links:
                f.write(f"\nFile: {link['file']}\n")
                f.write(f"  Text: '{link['text']}'\n")
                f.write(f"  URL: {link['url']}\n")
                f.write(f"  Target: {link['target']}\n")

        if es['broken_links']:
            f.write(f"\nBROKEN LINKS IN es/ ({len(es['broken_links'])} found):\n")
            f.write("-" * 80 + "\n")
            for link in es['broken_links']:
                f.write(f"\nFile: {link['file']}\n")
                f.write(f"  Text: '{link['text']}'\n")
                f.write(f"  URL: {link['url']}\n")
                f.write(f"  Target: {link['target']}\n")

        f.write("\n" + "=" * 80 + "\n")
        f.write(f"FILES MISSING DESCRIPTIONS ({len(files_without_description)}):\n")
        f.write("-" * 80 + "\n")
        for file_path in files_without_description:
            f.write(f"{file_path}\n")

        if suggestions_by_file:
            f.write("\n" + "=" * 80 + "\n")
            f.write("SUGGESTED INTERNAL LINKS\n")
            f.write("=" * 80 + "\n")
            for file_path, suggestions in suggestions_by_file.items():
                f.write(f"\n{file_path}:\n")
                for suggestion in suggestions:
                    f.write(f"  • {suggestion}\n")

        f.write("\n" + "=" * 80 + "\n")
        f.write("SUMMARY\n")
        f.write("=" * 80 + "\n")
        f.write(f"Published content pages scanned: {scanned} (of {len(md_files)} candidates)\n")
        f.write(f"Total internal links: {len(all_links)}\n")
        f.write(f"Broken links: {len(broken_links)}\n")
        f.write(f"Files missing descriptions: {len(files_without_description)}\n")
        f.write(f"[es] Published pages scanned: {es['scanned']} (of {len(es_files)} candidates)\n")
        f.write(f"[es] Total internal links: {len(es['all_links'])}\n")
        f.write(f"[es] Broken links: {len(es['broken_links'])}\n")

    print(f"\n✓ Detailed report saved to: {report_file}")
    print()

    # CI gate: with --strict, exit non-zero when broken internal links exist in
    # either tree so a GitHub Action can block the merge (publishing = merge to
    # main, no review gate otherwise). Missing-description and suggestion
    # output stay advisory.
    if '--strict' in sys.argv and (broken_links or es['broken_links']):
        print(f"✗ STRICT: {len(broken_links)} broken internal link(s) in English, "
              f"{len(es['broken_links'])} in es/ — failing.")
        sys.exit(1)

if __name__ == '__main__':
    main()
