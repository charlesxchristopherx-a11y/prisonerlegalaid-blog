# PROJECT_STATE — prisonerlegalaid-blog

_Updated: 2026-12-24 by Claude, link check fix_

## Status
CLAIM-008 homepage case-review heading rename is live on main in merge commit `7250fafc4701e1f48dff48c6d9b3845e11b61701`. Local build and exact output checks passed 2026-09-09. The requested cross-repository `claude/00-IN-FLIGHT.md` ledger is not present locally or in the related repository's `origin/main` history.

## Active work
- (none claimed on this repo right now)

**CLAIM BOARD:** `claude/00-IN-FLIGHT.md` in Chris's Claude Project (mirrored in the
prisonerlegalaid-com repo at the same path). Rewritten 2026-10-09 for the single joined Claude
session; the 09-12 version is archived. Read it before starting anything.

## 🔴 DEPLOY RULE (2026-12-10) — ONLY `main` GOES LIVE
Cloudflare Workers Builds deploys this site. Since 2026-12-10 the "Deploy non-production branches"
trigger runs `npx wrangler versions upload` (a preview only, live site untouched). Before that it ran
`npx wrangler deploy`, so ANY pushed branch replaced the live site. On 2026-12-10 05:36 UTC a side
branch cut from the Dec 4 commit went live and took the Dec 7 and Dec 8 articles down for ~10 hours.
- Never set that trigger's deploy command back to `npx wrangler deploy`.
- Never run `wrangler deploy` from any branch except an up-to-date `main`.
- A side branch must be cut from the current `origin/main`, not from a stale shallow clone.
Record: claude/00-RECORD-2026-12-10-side-branch-took-blog-live.md in the Project.

## Recently completed (last 7 days)

- 2026-12-28 Weekly SEO run 5 (spec 1F): commit 1b04c78, H25. /transfer-request/ title now "How to Get an Inmate Transferred Closer to Home | Writ Large" (target query of the same words, 9.3). Form untouched. Verified live. Undo = revert 1b04c78. Ledger: claude/SEO-LEARNING-LEDGER.md (Project).
- LINK CHECK FAILURES FIXED - 2026-12-24, Claude session, on Chris's forwarded failure email. they-called-him-a-career-criminal (staged before the 12-21 cleanup) linked two retired articles; the 301s worked for readers but the link check failed on 12-23 and 12-24 and blocked the 12-23 daily rebuild. Links repointed to /topics/2255-motions/. Permanent: the `retired-links` transform in .eleventy.js reads CONSOLIDATED_REDIRECTS from worker/index.js and rewrites links to retired articles at build time, so queued payloads (next: denied-without-a-hearing, due 12-28) cannot trip it. Build log line: LINK REWRITE. Rollback: revert this commit.
- BLOG UNINDEXED MAP APPLIED - 2026-12-21, Weekly SEO session (claude.ai/code/session_018dBQER6Dt8LCxokTjxciBq), Chris GO 5 then "make a decision based on best practices". Map: claude/BLOG-UNINDEXED-MAP-2026-12-21.md in the Project. 12 explainers Google would not index are 301s in worker/index.js CONSOLIDATED_REDIRECTS (sources kept in archive/retired-posts-2026-12-21/); every inbound link repointed (self-links unlinked). The six single checklists carry `noindex, follow` (base.njk) and are out of sitemap.xml; they stay live and linked. pleaded-guilty-lawyer-misled-him and husband-lost-his-appeal-is-it-over gain hub links. Sitemap 87 to 69 URLs. Rollback: revert this commit.
- FREE REVIEW BUTTON FIXED + /start/ PAGE - 2026-12-15, joined Claude session, on Chris's instruction. The phone bar's "Free review" went to /#contact, but the homepage videos load late and pushed the form ~2,300px down, so visitors landed on a video. New /start/ page (call buttons + conversion-block form). Bar now: "Call now 24/7" 786-408-5073 (Rosie) | Client Intake | Free review -> /start/. Every /#contact link (nav, hero, pages, 20 articles, llms.txt) now points to /start/. Homepage re-scrolls to #contact after the videos render, for the in-page "Get a Quote" links.
- CLIENT INTAKE LINE HOURS - 2026-12-15 18:49 ET, Chris: take out every "4 to 8 PM" and say "available 24 hours a day, 7 days a week". Do not name who answers. No 4 to 8 hours anywhere on either site.
- CLIENT INTAKE LINE ON .blog - 2026-12-15, joined Claude session, on Chris's instruction (same number as prisonerlegalaid.com). src/_data/phones.js `customerServiceLine: true`, relabeled Client Intake Line, hours in `intakeHours` (team member Mon to Fri 4 to 8 PM ET; call attendant other times). Shows in: top strip, footer, phone action bar, homepage contact block, article call to action, the shared form block (pricing, case file; skipped on articles to avoid repeating the line above it), pricing beside the quote buttons, every topic hub cost box, llms.txt, Organization JSON-LD (missing `}` fixed). New include src/_includes/intake-line.njk; new tests/intake.test.mjs. NO texting language on .blog (that stays .com only). 645 ext. 101 on .blog is now the expected state.
- SEO EXECUTION PASS (audit of 2026-12-13) - 2026-12-13, joined Claude session, on Chris's GO. H1 (`title:`) aligned with the family facing seoTitle on five posts (second-or-successive-motions-one-shot, 2255-savings-clause-when-2241-works-instead, the-certificate-of-appealability-explained, martinez-v-ryan-post-conviction-lawyer-mistakes-excuse-default, retaliation-after-a-grievance-building-the-record-before-you-need-it). Title and opening paragraph rewritten to address the family on six inside-rights posts (mental-health-care-behind-bars-what-youre-entitled-to, can-you-be-punished-for-filing-a-grievance, can-you-record-or-document-what-happens-behind-bars, can-you-sue-over-a-wrongful-disciplinary-write-up, your-right-to-practice-religion-behind-bars, your-right-to-send-and-receive-mail); no law changed, URLs unchanged. /privacy/ title now "Privacy Policy | Writ Large". Family guidance added to /topics/ and /free-tools/. Record: claude/00-RECORD-2026-12-13-seo-execution.md in the Project.
- SIDE-BRANCH PRODUCTION DEPLOY FIXED - 2026-12-10, joined Claude session, on Chris's instruction. Root cause: Cloudflare non-production trigger used `wrangler deploy`. Changed to `wrangler versions upload` on BOTH sites (.blog trigger 3e189270, .com trigger 97656e40). Rebuilt main (Cloudflare build 5c1cf714, live version 7c8f81e2); both articles 200 again, live link check PASS.
- SEO PASS 5 D (dash sweep) + C (case promo), 2026-12-01, Chris GO. Em and en dashes removed from all body copy except inside quotation marks, blockquotes, forms, code and comments; numeric ranges became "X to Y". .eleventy.js SEO CHECK now also counts dashes in rendered body copy (quotes exempt) and warns per page; build currently reports zero. .com only: fb_post copy added to the ten queued case articles (the Facebook workflow posts it two a day).
- SEO PASS 5 (Chris GO A to D, 2026-12-01). A1: 7 Google-rejected pages 301 to their closest match (6 to prisonerlegalaid.com, legal mail to /blog/your-right-to-send-and-receive-mail/) via CONSOLIDATED_REDIRECTS in worker/index.js; sources kept in archive/retired-posts-2026-12-01/; 16 inbound links repointed. A2: the-one-year-clock-2254-habeas-deadline, what-is-a-2241-habeas-petition, actual-innocence-gateway-claims-schlup-v-delo, first-step-act-time-credits-which-offenses-are-excluded rebuilt (family headings, What you can do this week, 5 FAQs each; no new law). B: hub.njk gains cost box and FAQ + FAQPage schema; hubs.js FAQs for all five hubs; First Step Act hub body written.
- SEO PASS 4 (site-wide assessment fixes) - 2026-11-30, joined Claude session. .com: medical records guide seoTitle "How to Get His Medical Records From a Jail or Prison"; Pro Se Plan linked from 4 grievance guides. .blog: "What it costs" line linking /pricing/ on 16 post-conviction articles (pricing had zero article links); links to the two articles Google has not crawled (pleaded-guilty-lawyer-misled-him, husband-lost-his-appeal-is-it-over). Assessment: claude/SEO-SITE-ASSESSMENT-2026-11-30.md in the Project.
- SEO REVENUE PASS 1 - 2026-11-29, joined Claude session, on Chris's GO. Six legacy posts now open to the family member: H1 titles are her question; seoTitle keeps the searched terms (2255 motion, 2241 vs 2255, federal habeas deadline, FSA excluded offenses, actual innocence, Fernandez) because Search Console shows 5 of 6 rank. URLs unchanged. answer fields and first paragraphs address her; dashes removed in touched lines; no legal content changed. Record: claude/00-RECORD-2026-11-29-seo-pass-1.md in the Project.
- TRANSFER REQUEST: FEDERAL vs STATE - 2026-11-28, joined Claude session, on Chris's "fix the entire workflow". A Nevada state prisoner's family (Ely State Prison) built and was emailed the federal 18 U.S.C. 3621(b) BOP form, which does not apply to state prisons. /transfer-request/ now asks "Where is he held?" first. Federal keeps the BP-A0148 PDF and now checks the register number is 12345-678 format. State shows a note, requires a state and an email, builds NO PDF, and posts custody/state to n8n CR8TaNM0kdTpldY9, which emails that state's verified transfer rules (or queues the lead for the State Transfer Lookup agent). Letters typed in the miles box go to home_note instead of miles. Record: claude/00-RECORD-2026-11-28-transfer-request-state-routing.md in the Project.
- CUSTOMER SERVICE LINE SWITCHED OFF - 2026-11-27, joined Claude session, on Chris's instruction (RingCentral voicemail on that line is broken). The sites show ONE number again: 786-408-5073. The (645) 231-3957 ext. 101 code is kept behind one switch, src/_data/phones.js `customerServiceLine: false`; set it true (and re-add the llms.txt Contact line) to bring it back. 727 stays retired.
- WEEKLY VIDEO RENDER HARDENED - 2026-11-25, joined Claude session, on Chris's "fix this permanently". The Nov 16 / Nov 23 / 66ddabf failures were already fixed on 11-24 (36abc88 caption-wrap crash, a4f906c -/filter_complex flag). Added: ffmpeg static build tries release branches (n8.0, n7.1) before master; "no post to render" now exits 0 and skips render/commit instead of failing with 78; render retries once after 30 s; actions/checkout@v5. A self-healing PLA Video Renderer Watchdog task is written (claude/00-RENDERER-WATCHDOG-SPEC-2026-11-25.md in the Project) but its creation was refused by the approval classifier; not yet live.
- TEXT LINE REMOVED - 2026-11-25, joined Claude session, on Chris's instruction ("I don't want the text number... I'm not going to use that anymore"). 727-635-0600 stripped from every page, post, fb_post field, the top strip and the build transform; the mobile action bar's Text button now dials the Customer Service Line. Phones on the site are now only 786-408-5073 (Family Help Line) and (645) 231-3957 ext. 101 (Customer Service Line). Test now asserts 727 is absent.
- CUSTOMER SERVICE LINE ADDED - 2026-11-25, joined Claude session, on Chris's instruction. (645) 231-3957 ext. 101, labeled "Customer Service Line", no staff name, now shows in the top strip on every page, the post call-to-action, the contact block, llms.txt and a second Organization contactPoint. The one-number rule is retired: 786-408-5073 stays the main line, 727-635-0600 the text line, 645-231-3957 ext. 101 the customer service line.
- VIDEO POSTER FACADE — 2026-10-09, joined session, Brief 29 task 6 (ded456a, 63a0b1a). Featured
  video and shorts on the homepage now show a YouTube thumbnail button; the youtube-nocookie
  player loads only on tap. Homepage 533 KB -> 410 KB. Thumbnail URL is built in JS so the link
  checker does not read a partial address. Record: claude/00-RECORD-2026-10-09-ops-check-fixes.md.
- robots.txt NOW LISTS THE RSS FEED — 2026-10-05, hands, Hands Brief 34 task 6. robots.txt is served
  by worker/index.js (not a file in src/); it now carries a second Sitemap: line for /sitemap.rss.
  NOTE: the shared IndexNow key file bc10900418a84a23a3fb1da926b6ed98.txt is still served but no
  workflow submits with it any more (per-domain keys replaced it); kept, not deleted, per Chris.
- RSS FEED + PER-DOMAIN INDEXNOW KEY — 2026-10-05, hands, Hands Brief 33 (Tasks 1, 2, 4).
  /sitemap.rss (src/sitemap-rss.njk): RSS 2.0, 20 newest PUBLISHED posts, RFC-822 dates, meta
  description, atom:link self; discovery <link rel="alternate"> in base.njk <head>. IndexNow now uses
  this host's OWN key (value in Drive credentials folder, indexnow-keys-2026-10-05.json; key file at
  site root); the earlier shared key file is still served, not deleted. indexnow.yml also submits
  /sitemap.rss whenever a post (or the feed template) changes.
- INDEXNOW ON BOTH SITES — 2026-10-05, hands, Hands Brief 33. .github/workflows/indexnow.yml is
  byte-identical in both repos (host from the repo name). Key bc10900418a84a23a3fb1da926b6ed98, served at
  each site's root. Runs on push to main (src/**) and daily 09:50 UTC; submits only URLs changed since
  the last SUCCESSFUL run, each after it returns 200 live. 200/202 = accepted, not indexed. Bing
  Webmaster Tools verification + sitemap submission is Chris's (Task 0).
- /first-72-hours/ OFF FORMSUBMIT — 2026-10-04, hands, Hands Brief 30. The guide form now posts to
  Formspree xzzqvkjd (data-ack-self; success = r.ok; FormData body; _gotcha honeypot; request_type +
  source_page added; _template/_captcha/_autoresponse removed). FormSubmit had never delivered a
  notification here. Error path still offers the PDF. Duplicate-submit guard (dataset.plaSending) in
  the shared lead-ack handler (both sites), the help-page handler and the first-72 handler.
- CONFIRMED-SEND ACKNOWLEDGMENT + GUIDE EMAIL — 2026-10-04, hands, Hands Brief 26.
  src/_includes/lead-ack.njk (shared, byte-identical) now submits every Formspree form by fetch
  and fires the n8n acknowledgment ONLY after Formspree answers OK; on failure nothing is sent and
  the visitor gets an on-page message with 786-408-5073. /first-72-hours/ calls window.plaSendAck
  in its own success branch. n8n alCcC7ZeCKezofNX routes guide requests (form_type/request_type)
  to a guide email with no contact promise; intakes keep the intake email. .com post CTA no longer
  says "our ... attorneys" or "zero upfront cost".
- TEAM VOICE + ORG BYLINES — 2026-10-04, hands, Hands Brief 24. Article author is the
  ORGANIZATION (Prisoner Legal Aid), set in ONE template per site (.com base.njk JSON-LD +
  post.njk meta; .blog post.njk JSON-LD + byline). Per-post override only via front matter
  author_name/author_role for genuinely first-person pieces. src/_includes/lead-ack.njk (shared,
  byte-identical both repos, included from base.njk) beacons every validated intake submit to n8n
  "PLA Lead Acknowledgment" (alCcC7ZeCKezofNX), which now sends the team-voice confirmation.
- HONEYPOT + HELP-PAGE FALLBACK — 2026-10-04, hands session, Hands Brief 20 (CAPTCHA turned off on
  Formspree xzzqvkjd by Chris). src/_includes/honeypot.njk is the ONE honeypot definition
  (byte-identical in both repos): off-screen wrapper, aria-hidden, tabindex -1, autocomplete off.
  Formspree forms use _gotcha; /first-72-hours/ (FormSubmit) uses _honey. .com help page: a failed
  send now stays on the page with a message and 786-408-5073 instead of form.submit(), and the
  n8n acknowledgment call now sends form-urlencoded (JSON in no-cors mode reached n8n as
  text/plain and returned 500, so no acknowledgment went out from real browsers).
- VIDEO FEED FAILS LOUDLY — 2026-10-04, hands session, Hands Brief 19. /api/youtube-videos now
  returns 502 + {error, stale, videos:<last-good or []>} when YouTube's feed can't be read, and
  200 + {empty:true} only for a genuine zero. Cause of the 10-03/04 empty feed: YouTube's public
  RSS endpoint (feeds/videos.xml) returns 404 for EVERY channel tested, including YouTube's own —
  not a key, not quota, not private videos. Restoring data needs a new source (YouTube Data API v3
  key in PLA's own Google Cloud project). Do NOT hard-code a video list.
- INTAKE ATTRIBUTION — 2026-10-03, hands session, Hands Brief 18. Every intake and guide form
  (6 on .com, 2 templates on .blog) now includes src/_includes/source-select.njk — the ONE place
  the "How did you hear about us?" options live (byte-identical file in both repos; change both).
  Field is referral_source, required; "Saw a video" and "ChatGPT or another AI" at the top.
  Field names unified: name / phone / email / message / service_needed / referral_source /
  traffic_source / landing_page / form_type. help-medical-neglect keeps source_page + request_type
  (n8n PLA Lead Acknowledgment reads them). Do not hand-copy dropdown options into a form.
- DISCLAIMER SWEEP (class 1 of 2) — 2026-10-01/02, hands session, Hands Brief 17 Task 3.
  Removed "not a law firm / not attorneys / not legal advice / general information" boilerplate
  from article footers and landing-page footer blocks per claude/00-NO-DISCLAIMER-RULE-2026-09-13.
  Accurate service sentences, deadline urgency, the 988 line and "we can help you reach one" kept.
  HELD for a ruling (not touched): legal pages (terms/privacy/disclosures), form consent text,
  "Are you attorneys?" FAQ, about-page identity lines, pro-se plan/services scope lines, site
  footers in base.njk, llms.txt, team/ pages, pricing line. Link gate PASS.
- D1 CHECKLIST INBOUND LINKS — 2026-09-29, hands session (THE ORDER item 3). Eight checklist
  pages each went from 1 to 3 contextual inbound links (header/nav/footer stripped). 14 in-body
  links across 12 posts plus /blog/ and /free-tools/ -> /checklists/. Brain's case-file pick
  (what-happens-after-you-exhaust-administrative-remedies) was NOT used: grievance paperwork is not
  a federal case file. Used filing-a-2255-motion-costs... (transcripts) and what-is-a-2255-motion
  (evidence outside the trial record) instead. PACER second source: what-is-a-2255-motion,
  at "date the judgment became final". Build link gate: 78 pages, 149 targets, 0 broken.
- Homepage hero photo band ADDED — 2026-09-12, direct to main at Chris's express instruction
  (branch+PR step waived by him for this change). New files `src/img/hero-team-{wide,portrait}.{jpg,webp}`;
  `src/index.njk` gained a `.hero-photo-band` figure after the hero CTA row; `src/css/style.css` gained the
  matching styles (16:9 wide, 3:2 on mobile portrait so no one in the group shot is cropped out).
  Same photo is in use on prisonerlegalaid.com. Verified with a local Eleventy build (76 files, no errors)
  before pushing, then live-verified. NOTE: the hero photo is STOCK IMAGERY, not Writ Large or PLA
  personnel — do not add any caption or alt text identifying these people as staff, leadership, or
  attorneys. PLA has no attorneys.
- CLAIM-008 homepage case-review heading rename — one content file updated exactly per payload;
  merged into main in merge commit `7250fafc4701e1f48dff48c6d9b3845e11b61701` on 2026-09-09.
- PR #3 merged into main in merge commit `c153dd7d804ff456c44c60aec35911006442a748` on 2026-09-09; the Weekly Video Bot workflow claim guard is live on main and stops before rendering when another session's claim is active.
- CLAIM-006 llms.txt + custom 404 page — implementation commit ff8c18ced42f781bcd88c92d403634b0ee4ccd1d; live-verified 2026-09-09 04:03 UTC (llms.txt 200 text/plain; missing path 404 with non-empty custom page).
- CLAIM-005 homepage pricing-copy fix — this commit; final commit SHA reported in the job completion.
- Credential + attorney-claim correction — PR #2, merge commit b364328 — deployed
  2026-09-08 00:18 UTC, live-verified (author credential "Paralegal" not "Certified
  Paralegal"; attorney-oversight framing corrected; homepage "Experienced paralegal team")
- 301 redirects + GA4 conversion events for 15 dead WordPress-era URLs — commit 26b45bc —
  2026-09-07
- Primary-source citation standard enforced at build time via tools/authority-audit.js —
  commit a78adec
- Filing checklists for the five post-conviction routes plus a PACER guide — commit 388f80a

## Blockers
- (none)

## Decisions in force
- Byline credential is "Paralegal," not "Certified Paralegal" — decided 2026-09-06, live
  2026-09-08. Only one of the two paralegals holds a NALA certificate; a colleague's
  credential cannot attach to a named byline.
- .blog does not compete for section-1983 search intent; prisonerlegalaid.com owns that
  lane — decided 2026-09-04. Existing 1983 posts on .blog stay untouched.
- "Under the oversight of a licensed attorney" is the authorized framing for document-prep
  oversight. Do not restate as "attorney-reviewed," "in-house counsel," or "all content is
  reviewed" — those claims were removed 2026-09-08 because they overstated attorney
  involvement.

## Claimed by another session
- (none active as of 2026-09-09)

## Next action
No repo-specific action queued.

---
This file is the current-state snapshot for THIS REPO ONLY. Detailed history belongs in
git log, commit messages, and worklogs — not here. When a line above stops being true,
delete it; do not append a correction below it. Read this file, including the Claimed
section, before starting any job on this repo — and update it as part of the same commit
when you finish substantive work here.
