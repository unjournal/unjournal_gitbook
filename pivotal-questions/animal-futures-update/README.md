# Animal Futures tournament update

Public, dated report for tournament collaborators, forecasters, advocates, funders, and policymakers. `site/index.html` is the compact dashboard, `site/report.html` is a shorter shareable report, and `site/report.md` is its EA Forum-ready Markdown. Hypothes.is is embedded on both HTML pages. `snapshot.json` records the question-card values used for this edition and stays outside the published directory.

Metaculus is the live source for forecasts and resolution rules. This site is a checked interpretation, not a live API feed. Do not silently change its checked date without re-reading the source pages.

## Hosting

Dedicated Netlify site under the `daaronr` team: `https://uj-animal-futures-update.netlify.app/`, site ID `be7830b5-b011-4d32-8437-4c21d4275b8f`. Publish **only `site/`** and pass that explicit ID; the parent repo has an unrelated Netlify link. No repository-root deployment.

Deploy: `netlify deploy --prod --dir=site --site be7830b5-b011-4d32-8437-4c21d4275b8f --no-build` from this project source folder (the folder containing `netlify.toml`), not from inside `site/`. Retain `netlify/edge-functions`: a 3 October deploy omitted the aggregate engagement counter, which was restored on 5 October. After each deploy, verify `/__engagement/summary` returns JSON for `animal_futures_update` with `validation: false`, as well as checking the dashboard, report and feed. The existing ten-day maintenance automation now uses this source-folder command.

## Ten-day update

1. Open the live [tournament](https://www.metaculus.com/tournament/33016/), load all question cards and leaderboard rows, and inspect all new or changed resolutions and substantive comments. Compare the public counts with `snapshot.json`. Do not infer revision frequency or distinct-human counts from per-question counts.
2. Check each forecast and comment used in the lead report against its own question page, its resolution criteria, and a relevant primary source when an external event is claimed. Distinguish a reported event, an actual resolution, and a crowd forecast.
3. Update `snapshot.json` and the pages and feed in `site/` together. Keep the first screen brief. Put methodology, comparisons, and less central questions behind `<details>` or source links. Add a dated feed entry describing material changes; if nothing material moved, say that briefly in the private update and do not manufacture a public narrative.
4. Scan proposed public files for evaluator attribution, private correspondence, individual payment figures, internal assessments of identifiable people, and pseudonymous IDs. Do not publish any such material.
5. Check links and HTML, preview both pages locally at desktop and mobile widths, deploy the site with its explicit ID, then read back the production URL and both pages. Distinguish local, deployed, and live verification in the update to David.
6. Tell David what changed and what did not, with the current public links. Inform the specified collaborators through the agreed channel once recipients and method are supplied; until then, the public RSS feed is the opt-in notification route.

The desired cadence is every ten days from September 23, 2026. The January 2 scheduled check is complete. The next scheduled check is January 12, 2027. Continue through the July 1, 2027 tournament close, then do a post-tournament results report rather than quietly stopping.

## Copy and discussion

Use direct, source-linked prose. Hypothes.is is for annotations to this analysis; Metaculus comments are for forecasts, evidence, and question criteria. Public annotations and participant responses should be reviewed at each update. Do not describe a suggestion as an organizer decision until it is confirmed.

## October 23 continuation

The new Mexico question comment requests resolution, but the platform still lists it open. Its target is the first available official 2027 forecast, not realized consumption. Verify the first-release USDA source before accepting a proposed numeric result; the PDF was inaccessible this cycle. Public Plant Based Cities coverage cites the sales forecast as a possible benchmark, without documenting a changed decision. Direct article access was geographically blocked; its primary text was available in the search index. The three dashboard Hypothes.is comments from October 14 were already addressed in the site; preserve those improvements. The report had no public annotations.

Prior dated data are retained in `snapshots/` outside the published directory. Comparator tournament counts remain explicitly dated October 3; do not present them as refreshed. A public EA Forum quick take by David is visible as of the November 13 check. Publication on other platforms is not established; do not infer approval for additional posts or messages.

Published source commit `e595b01` as Netlify deployment `6adb2c336ae3b19efe1bda60`, using this source folder and its edge-function configuration. Production read-back confirmed October 23 content on `/` and `/report.html`, the October 23 RSS item on `/feed.xml`, and JSON with `site: animal_futures_update` and `validation: false` on `/__engagement/summary`. Desktop and 390px phone previews passed; the full question table stays within its scrolling container. The feed/summary access blocker from the previous run is cleared.

## November 13 check

Reviewed all 21 question cards and the changed forecast pages, the expanded leaderboard, and public feedback. The official resolved count remains 1. The additional Mexico reply repeats the resolution request without new evidence. No material change to the headline implications or new confirmed decision use was found; the public HTML, Markdown, RSS, and `snapshot.json` remain the October 23 edition. Question-level observations and computed comparisons are retained in `checks/2026-11-13.json` outside `site/`.

Production dashboard, report, feed, and engagement-summary reads succeeded. The summary still returns `site: animal_futures_update` and `validation: false`. The USDA PDF remains inaccessible, so its proposed numeric result is unverified. The next check should revisit that resolution, any new discussion or decision use, and the growing coverage of the September questions.

## November 13 requested refresh

After the scheduled check, David requested an update to the public report. Refreshed the dashboard, short HTML/Markdown report, snapshot, and RSS together from today’s checked rows; archived the October 23 snapshot. Counts and selected forecasts are current as of November 13; comparator counts remain explicitly dated October 3. No new official resolution or documented changed decision is claimed. Keep the Hypothes.is prompt near the top. The original no-public-update assessment in the check record describes the earlier automated pass; this requested refresh supersedes that publication decision.

A fresh-context consistency review passed after two tooltip count fixes (shrimp agreements and Save Our Bacon). The discrepancy record is in `checks/2026-11-13-refresh-review.json`. All question rows match today’s observations; local links, inline JS, feed/sitemap XML, desktop, and 390px phone previews passed. Because the parent repository has unrelated dirty work, publish an archive of the pushed project source, including `netlify.toml` and `netlify/edge-functions`, rather than the working tree.

Published the requested refresh from pushed source commit `d245516c801990f9701a40aaa766a366b8c81e7c` as Netlify deployment `6af74473c6e88a5efc629e39`. Production reads at 17:11 UTC on November 13 returned HTTP 200 for dashboard, report HTML, report Markdown, feed, and engagement summary. HTML content matched committed source after Netlify pretty-URL normalization; Markdown and feed matched byte-for-byte. The engagement endpoint returned `site: animal_futures_update`, `validation: false`. Details: `checks/2026-11-13-release.json`. The next scheduled check remains due November 23.

## November 13 sharing

David requested sharing the refreshed report across relevant social and forum pages. Verified updates are recorded in `outreach/2026-11-13.json`: The Unjournal LinkedIn page, existing Bluesky Animal Futures thread, EA Forum tournament announcement, and a reply under David’s Animal Futures quick take. All identify the AI-prepared report. Do not duplicate these posts; consult the receipt file for the latest published links. After approval, personal X and The Unjournal Facebook Page were also published and browser-verified. Mastodon and the Metaculus notebook remain pending completion; their exact copy is approved. Metaculus is signed in as daaronr in the personal browser profile. Browser focus changes interrupted native controls; resume once that window is available. No recurring social publication was enabled.

## November 23 check

Checked all tournament cards, all question pages, the fully expanded leaderboard, notebook discussion, public Hypothes.is feedback, and a bounded search for decision use. No new official resolution or material change to the headline implications was found. Modest participation growth and forecast movements are recorded in `checks/2026-11-23.json`, with denominators and page/card display differences. No new public annotations were returned. The pending Mexico resolution request is unchanged; the USDA PDF still returns HTTP 403, so the proposed numerical result remains independently unverified.

The dashboard, short report, snapshot, and RSS remain the dated November 13 edition; no deployment was warranted. Production dashboard, report, feed, and engagement summary returned HTTP 200; the summary identifies `animal_futures_update` with `validation: false`. The canonical tournament and Pivotal Questions pages now link to these syntheses following the approved website PR. The next check is due December 3. Keep sharing receipts separate from evidence that a forecast changed an actual decision.

## December 3 refresh

The broiler-commitment question closed for forecasting on November 30 without resolving. Its displayed December 31, 2026 resolution schedule conflicts with its written January 1, 2028 Chicken Watch access date. The public update flags this for organizer clarification and keeps the final card estimate separate from observed outcomes. All question rows, counts, selected forecasts, report versions, snapshot, and feed are refreshed together. The prior public snapshot is archived in `snapshots/2026-11-13.json`; comparator tournament figures remain dated October 3.

Question-card comments and public Hypothes.is feedback were unchanged. No new documented changed funding or policy decision was found in the bounded search. The Mexico question remains open and its proposed numeric result unverified because the cited USDA PDF still returns HTTP 403. Details: `checks/2026-12-03.json`. The independent consistency review caught a cascading tooltip count replacement, corrected by question ID; see `checks/2026-12-03-review.json`. Desktop and phone previews passed, including the fragment link that opens the broiler calendar check. Content privacy, local paths/anchors, inline JavaScript, and XML checks passed. The generic website privacy scanner flags Markdown as source by default; `report.md` is the explicitly requested public version, and ignored CLI metadata is excluded from the clean release. Published from clean pushed source commit `358f8f582709ef1f5ee60934a24418b9b8a60a56` as Netlify deployment `6b113a9794476fa782104119`. Production read-back at 09:48 UTC on December 3 confirmed dashboard and report visible text/links match the release after pretty-URL normalization; report Markdown and feed match byte-for-byte. The engagement endpoint returns `site: animal_futures_update` and `validation: false`. See `checks/2026-12-03-release.json`. The next check is due December 13. Do not duplicate existing social posts or initiate participant messages without the specified recipients or channel.

## December 13 check

Reviewed all tournament cards and question pages, the full leaderboard, notebook discussion, public Hypothes.is feedback, and a bounded search for decision use. No new official resolution, status change, discussion, or documented changed funding or policy decision was found. Account coverage grew; modest forecast shifts are retained in `checks/2026-12-13.json` with the comparison date and denominators. The broiler calendar conflict is unchanged, and the Mexico resolution remains pending with its USDA PDF inaccessible (HTTP 403).

The dashboard, report, snapshot, and RSS remain together as the dated December 3 edition; no deployment was warranted. Production dashboard/report/feed hashes match the verified December 3 release. The engagement endpoint returned HTTP 200 JSON for `animal_futures_update` with `validation: false`. No new public annotations were returned. The next check is due December 23. No participant messages or social posts were sent.

## December 16 requested refresh

The December 16 edition adds a shrimp grant comparison, a same-day participation comparison, and a check of the proposed Mexico result. See `checks/2026-12-16.json` and `snapshots/2026-12-03.json`. For later editions update `site/data.json` with the other public files. Keep this public extract limited to question-level data and sources, without user records or operational notes. The current and previous estimates and the comparator observations allow the published comparisons to be checked.

The public Metaculus posts endpoint with `?tournaments=33016&limit=100` returned account, comment and cumulative forecast counts. It omitted the aggregate forecasts. Check the rendered cards separately. When refreshing comparisons check pagination, exclude announcements, and retain the grouped-post sensitivity calculation. The USDA circular link can roll forward. Check the edition and weight bases before citing the tables. No change to the December 23 check date.

## December 23 refresh and feedback signposting

New edition includes the legislative forecast context (the enrolled Farm Bill lacks the pork production preemption provision), the clarified Europe-based retailer banner rule, and closure of the egg-law forecast with the resolution-date mismatch still pending. See `checks/2026-12-23.json`; independent review confirmed counts, the new rule and the primary sources. The October USDA circular remains accessible and unchanged. The leading feedback callouts now sit above the headline on both HTML pages, with a header link and invitations at the suggestions/decision prompts. Preserve these when updating.

### December 23 context revision

Added Save Our Bacon background, the earlier forecast trajectory (selected displayed dates from the Metaculus ALL timeline), and a decision-use question about advocacy. The question remains open. Updated the December 23 feed entry in place; the regular check cadence and all other forecasts remain dated December 23. See the context_sources.save_our_bacon_history record in snapshot.json and site/data.json.

The December 23 report feedback pass clarified the proposed shrimp grant comparison, shortened the retailer discussion to a footnote linking to the dashboard, corrected the participation and comment comparison dates, and recorded David’s reading and edits. See the public Hypothes.is threads.

## January 2, 2027

See `checks/2027-01-02.json` and `snapshots/2026-12-23.json`. Five questions closed on December 31 with no new resolutions. The two earlier calendar conflicts now show as pending. The broiler display moved despite unchanged cumulative submissions. Compare live cards against live pages, since indexed question pages can show older estimates. Check the USDA report required by section 12006 separately from the pork preemption outcome. Keep the December 16 comparator table explicitly dated.
