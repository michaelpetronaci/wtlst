# THE GUEST LIST — editorial and acquisition playbook
WTLST / Experiment B / created December 14, 2026

## Franchise identity and ownership
The Guest List is the curiosity-led flagship of Experiment B. Experiment A continues to publish search-led field notes; it should not create competing Guest List articles. The hourly execution watchdog verifies checked merges and Vercel production, not new editorial ideas. There is no Experiment C.

Live foundation:
- /the-guest-list — accountless interactive six-seat table.
- /the-guest-list/essay — research-led cornerstone.
- /the-guest-list/the-artists-table — first supporting edition.
- Brand system: dark charcoal #111311, ivory #F0E9DB, muted ivory #B8B2A7, hairlines #69675E; tiny WTLST green #D4FF49 for focus/navigation only. Oval table viewed from above with one YOU seat and five guest seats; Georgia serif editorial headlines, restrained uppercase masthead.
- Reusable page code: guest-list.mjs, guest-list.css, guest-list.js. The same HTML and graphic engine underpins every edition without paid APIs, a new CMS, AI faces or celebrity likenesses.

## Rules for each edition
Select one original question, not a list of prestigious names. Show why each guest belongs at THIS table and how their perspectives would interact. Use reliable sources (museums, foundations, archives, credible editorial interviews), link references, never invent speech, endorsement, participation or interviews. Explain that imagined conversations are hypothetical. Make the article worth reading without WTLST. Use a distinctive canonical URL and natural links to the cornerstone, editor and Door Test. Publish only when it clears these tests.

First edition: **The Artists’ Table: Can Art Change the Way We Live?** Featuring Hilma af Klint, Gordon Parks, Issey Miyake, Ousmane Sembène and Alice Waters. The core question is whether art ends at the frame or changes life outside it.

Possible later editions (not approved quotas): "The Rebels’ Table" (what is worth refusing), "The Philosophers’ Table" (what counts as evidence), "Six Seats in 1920s Paris" (who really belonged in the room and who was excluded). One new edition only when its argument is demonstrably different.

## Reusable multi-channel content pack: The Artists’ Table
All assets below are approved **draft concepts**, not published social posts or outreach. Use the site's own original table SVG and art direction instead of unlicensed portraits.

**Instagram editorial carousel, 5 slides, 1080 × 1350**
1. Cover: "THE ARTISTS’ TABLE / CAN ART CHANGE HOW WE LIVE?" Six-seat oval and five names.
2. "THE INVISIBLE / Hilma af Klint" — creating abstraction about realities beyond ordinary sight; Guggenheim citation.
3. "THE DOCUMENTED / Gordon Parks" — photography as attention to social reality; Gordon Parks Foundation citation.
4. "THE EVERYDAY / Miyake, Sembène, Waters" — garment, cinema and garden. One original conceptual comparison; no invented quotations.
5. "YOUR SEAT IS RESERVED" — Why five different worlds? Invitation to build a table, without membership claims. Suggested attributed URL: https://www.thewtlst.com/the-guest-list?utm_source=instagram&utm_medium=social&utm_campaign=guest_list_artists

**Pinterest graphic, 1000 × 1500**
Reuse the vector oval with a legible editorial headline, the five names, site mark and footer. Title: "Five Artists at One Dinner Table." Description: "A painter, photographer, designer, filmmaker and cook ask what art does beyond the frame. Read The Artists’ Table and create your own guest list." Intended destination: https://www.thewtlst.com/the-guest-list/the-artists-table?utm_source=pinterest&utm_medium=social&utm_campaign=guest_list_artists

**Short video, 20–25 seconds, typography only**
0–3 seconds: empty oval table, "Six seats. One is yours."
3–10: name cards animate into five chairs; no portraits or impersonation.
10–18: "What if the best table wasn't about fame?" then "Can art change the way we live?"
18–25: show YOU seat and "MAKE YOUR GUEST LIST — THEWTLST.COM". Use original or licensed audio; do not automatically publish.

**Conversation-first community prompt**
"If five people from different creative disciplines could be at the same dinner, who would challenge what counts as art? Would you put a chef at an artists’ table? Why or why not?" Disclose affiliation before linking if a community permits it. Never post automatically, disguise promotion or send unsolicited messages.

**Newsletter opening**
Subject: "A painter, a photographer, a filmmaker, a designer and a cook."
Body: "Five makers. Five different mediums. What if the question at dinner was not who made the greatest work, but whether art changes the way people live? Our first Guest List edition imagines an evening that never happened—and a question worth keeping." Link to the article first, editor second. This is prepared copy, not an email sent.

**Interview franchise, future only**
Invite real contributors only after audience validation and authorization. Verify identity and consent, retain actual approved words, no invented quotes, endorsements, affiliations or implied WTLST membership.

## Measurement and attribution
Consent-first GA4 remains the existing implementation. Event names:
- guest_list_started: editor interaction.
- guest_list_completed: five unique guests, three or more worlds; first valid state per visit.
- guest_list_saved: PNG render and download action.
- guest_list_shared: completed native share or successfully copied link. Does not prove anyone visited.
- guest_list_referral_visit: incoming valid table URL with guest_list_share / referral campaign, after analytics consent. Does not automatically mean a unique person.
- Existing page_view, door_test_started, door_test_completed, application_started and application_verified continue.

Only safe UTM campaign parameters enter GA4; no names, rationales, share fragments, email addresses, profile information or invitation tokens. Google Search Console search impressions and clicks are separate metrics; do not infer them from sitemap presence. GA4 misses opt-out traffic. Never report UNKNOWN as zero.

**Proposed validation:** at 100 measured completed tables, look for 15 or more actual share actions and some verified referred visits. These are a first experiment’s thresholds, not industry benchmarks. Compare with Experiment A in matched windows and avoid double-counting. A visitor who arrived via search is search-led; a visitor with a confirmed guest_list_share referral is curiosity-led.

## Seven-day readiness register
Day 1: repo, experiments, competitor review — completed Dec 14.
Day 2: essay and editorial identity — deployed Dec 14.
Day 3: accountless editor and preview — deployed Dec 14.
Day 4: client-side share URL and PNG export — deployed Dec 14; real device QA pending.
Day 5: mobile Safari and Android Chrome, keyboard/screen reader checks, image file export, long names, URL reopening and denied-consent checks — OPEN; tests and HTTP verification do not substitute for real browser QA.
Day 6: first supporting edition and reuse drafts — edition content and distribution assets prepared; require production verification after merger.
Day 7: collect actual GA4/GSC KPIs if available, assess 100-completion gate only with enough evidence; refine cadence, SEO and distribution — NOT COMPLETE.

## Daily status format
Report in plain business language: what changed; what visitors can now use; why it might attract qualified attention; measured results (or unknown); what remains blocked; next action; spend ($0 unless authorized). Include exact production URL, commit and Vercel ID for deployments. No false claims of external posting, inbox outreach, consent or analytics access.
