# Checking an evaluation against the paper

[Public guide and annotations](https://uj-check-evaluation.netlify.app/) · [Skill](../../skills/check-evaluation/SKILL.md) · [Fictional exercise](https://uj-check-evaluation.netlify.app/example.txt)

The public release lives in this repository under `skills/check-evaluation`. Change the version in its frontmatter and update the release notes and date in page.html together. Keep the URL and section IDs stable for annotations. Review the public Hypothes.is sidebar and GitHub issues when preparing a revision. Keep examples fictional. No case data, private evaluation links, report uploads or analytics tags belong on this page. The only external script is the Hypothes.is annotator.

From a clean, pushed main snapshot containing this folder, the skill and landing-pages/unjournal-logo.jpg, run `python3 build.py NEW_DIRECTORY` from this folder. Deploy just that new directory to the dedicated site uj-check-evaluation, using an explicit site flag from outside the checkout. The build copies only the allowlisted files, renders the example counts and creates a reproducible ZIP. Test the download against source, sidebar, public feedback routes and small-screen navigation. Check the links from the evaluator guidelines, AI policy and manager process after GitBook sync.
