# To-do

Things we've discussed but not done yet, and things set aside for later. AI agents add to this list when something is deferred and mark items done when they're finished (see `AGENTS.md`).

**Status:** ⬜ To do · ✅ Done · ⏸️ Parked (waiting for a trigger or a later decision) · 🚫 Won't do

To change a status, swap the symbol and fill in **Done** with the date (or ask the agent: "mark #4 done"). Numbers never get reused, so an item keeps its number for good.

## Case study

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 1 | ⬜ | Alt text for the version management videos | The two command line videos have draft alt text written by Claude; reword it in your voice (`src/lib/case-studies/command-line.ts`). | 29th Dec, 2026 |  |
| 2 | ⬜ | Alt text for the design system sequences | Same for the documentation site and Storybook sequences (`src/lib/case-studies/design-system.ts`). | 27th Dec, 2026 |  |
| 3 | ⬜ | Return to the same scroll position on Home | Coming back from a case study (Index link, name link or browser Back) should land where you left Home. Needs your design. | 21st Dec, 2026 |  |
| 4 | ⬜ | Case study legend | A section index that highlights where the reader is while scrolling. Needs your design. | 21st Dec, 2026 |  |
| 5 | ⬜ | Rest of the mobile review | Case study (and other pages) on phones. Done so far: details stack below 600px, pills got the card edge. | 21st Dec, 2026 |  |
| 6 | ⏸️ | Right edge of the card rows | No fade for now; the last card stops at the column's right edge. You said you'd figure out something better. | 21st Dec, 2026 |  |
| 7 | ✅ | Sidebar over the card rows | Cards slide under a fading, blurred sidebar (`effects/sidebarFade`). | 21st Dec, 2026 | 25th Dec, 2026 |
| 8 | ✅ | Card images for all three studies | Connector configuration and command line images added. | 21st Dec, 2026 | 25th Dec, 2026 |
| 9 | ✅ | Arrow buttons for the card rows | Chevron scroll buttons on each row's heading. | 21st Dec, 2026 | 26th Dec, 2026 |
| 21 | ⬜ | Sequences keep cycling off screen | Add-on image sequences keep switching frames while scrolled away; the videos pause, the sequences don't. | 27th Dec, 2026 |  |
| 22 | ⏸️ | Small and mid add-on sizes | You plan to add them; only the default 940×620 size exists. Each is one line in `AddonAsset.tsx` once designed. | 27th Dec, 2026 |  |
| 23 | ⬜ | Gaps around the sequences look bigger than 40px | Caused by white space inside the images. Trim the assets, or tighten the gap. | 27th Dec, 2026 |  |
| 24 | ⬜ | Stale comment in CaseStudyDetail.tsx | Around line 232 it still says the card images are 1086×900; they're exactly 480:400 now. Yours to edit. | 24th Dec, 2026 |  |
| 25 | ⬜ | Tools line wraps badly on phones | On the command line study the second line starts with "· Shadcn". A non-breaking space before each "·" keeps the dot on the line above. | 25th Dec, 2026 |  |
| 26 | ⬜ | "~50%" or "50%" | Connector configuration impact card: Figma says "~50%", the site says "50%". Confirm which is right. | 24th Dec, 2026 |  |
| 27 | ⬜ | Look over the design system card images | The 8 card images were checked for loading but never viewed on screen. | 24th Dec, 2026 |  |
| 28 | ⬜ | Fractional add-on heights | Between 1000 and 1440px the add-on height isn't a whole pixel; rounding it keeps edges crisp. | 27th Dec, 2026 |  |
| 29 | ⬜ | Demo video loads in full at page open | The command line demo (now 3.6MB) downloads straight away, phones included. Kept as is for now; low priority. | 29th Dec, 2026 |  |

## Card row arrows

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 30 | ⬜ | Arrows on iPads and touch laptops | Hidden there because the main pointer is touch, even with a trackpad attached. Checking for "any fine pointer" would show them. | 26th Dec, 2026 |  |
| 31 | ⬜ | Hide the arrows when every card fits | On very wide windows both show grey instead of disappearing. | 26th Dec, 2026 |  |
| 32 | ⬜ | Next arrow flashes black on load | On wide windows it shows black for a split second before the page's script runs. | 26th Dec, 2026 |  |
| 33 | ⬜ | Arrow names for screen readers | "Previous" and "Next" are Claude's wording; your copy to set. | 26th Dec, 2026 |  |
| 34 | ⬜ | Try a real trackpad swipe | The test tool can't simulate a sideways swipe on the card rows, so it's untested. | 26th Dec, 2026 |  |

## Sidebar and navigation

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 35 | ⬜ | Halo over dark images under the sidebar | The single masked blur leaves a faint ghost. Options: several stacked blur layers, or a wider 260px sidebar (Figma change first). | 24th Dec, 2026 |  |
| 36 | ⬜ | Stale "Selected work" and "dashed" comments | "Selected work" in `NavLink.tsx:6,8`, `BottomNavPill.tsx:58`, `nav.ts:2`; "dashed border" in `particleScroll/engine.ts:12`. Yours to edit. | 25th Dec, 2026 |  |
| 37 | ⬜ | Bottom pill's under-368px rule | It was sized for the longer "Selected work" label and may not be needed with "Index". Check on a narrow phone. | 25th Dec, 2026 |  |
| 38 | ⬜ | Page link hover is 520ms | Over the usual 300ms for UI; about 200ms if the nav ever feels slow. | 16th Dec, 2026 |  |
| 39 | ⏸️ | Sidebar dot on phones and further polish | Desktop only by your choice; you'll say if phones need it. Also your idea of more polish, and checking the 14px active link isn't soft. | 16th Dec, 2026 |  |
| 40 | ⬜ | Long decimals in the sidebar fill | `SIDEBAR_FILL` produces values like 14.499999%; writing the strengths as percentages removes that. | 25th Dec, 2026 |  |
| 41 | ⬜ | Rename navDotMotion | The export in `motion/pageNavSwitch/settings.ts` could be renamed to match `pageNavSwitch`. | 16th Dec, 2026 |  |
| 42 | ⬜ | Skip link edge while focused | It shows the focus ring instead of the #eee edge while focused; keeping the edge is possible. | 25th Dec, 2026 |  |

## Accessibility and motion

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 10 | ⬜ | Pause/play control for videos and sequences | Motion that runs longer than 5 seconds needs a way to pause it (WCAG 2.2.2). Needs your design. | 27th Dec, 2026 |  |
| 11 | ⬜ | Decide on reduced motion | Your earlier call was full motion for everyone, but the nav links, Back pill, résumé overlay, bottom pill and sand reveal still turn off under Reduce Motion while the sidebar dot doesn't. Pick one way. | 24th Dec, 2026 |  |
| 12 | ⏸️ | Lenis smooth scroll test | Offered a test branch (vertical only, card rows excluded) or CSS `scroll-behavior: smooth`; not decided. | 29th Dec, 2026 |  |

## Sound

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 13 | ⏸️ | Click sound on mobile | Desktop only for now. Plan is ready: unlock audio on the bottom pill's tap, play the click when picking Index / Experiments / About. The iPhone silent switch mutes it. | 29th Dec, 2026 |  |
| 14 | ⬜ | Mute option for the click sound | A way for visitors to turn it off. Needs your design. | 29th Dec, 2026 |  |
| 43 | ⬜ | Click on the current page | The click plays even when you click the page you're already on; it could skip that. | 29th Dec, 2026 |  |

## Résumé

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 44 | ⬜ | Tablet layout for the résumé | Between 600 and 900px the phone layout just stretches wide. Needs your design. | 6th Dec, 2026 |  |
| 45 | ⏸️ | Keep the sand effect on the résumé? | Kept to see how visitors respond (Clarity / PostHog); remove it if it feels like a hurdle. | 6th Dec, 2026 |  |
| 46 | ⬜ | Load the sand effect only when used | Its code downloads with every overlay even when the effect is off. | 6th Dec, 2026 |  |
| 47 | ⬜ | Technical skills column | In Figma only that column isn't justified; the site justifies it. On purpose? | 6th Dec, 2026 |  |
| 48 | ⬜ | Grey top gap on overlays at tablet widths | Phones have a grey gap above the overlay; add it at 600–900px too? | 6th Dec, 2026 |  |
| 49 | ⬜ | Page jump opening the résumé from /bland | Reported but never reproduced; check again after a hard refresh. | 10th Dec, 2026 |  |

## Safari

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 15 | ⬜ | Check the sidebar dot in Safari | The dot's steps were chained so Safari shows them; tested in Chrome only. | 22nd Dec, 2026 |  |
| 16 | ⬜ | Check the add-on videos keep looping in Safari | Switch to another app and back, and go Back from another site; tested in Chrome only. | 29th Dec, 2026 |  |
| 17 | ⏸️ | Experiments images off-centre in Safari | Chrome measures fine. Likely lead: the image's `size-full` inside an `aspect-square p-6` card; candidate fix is an absolutely positioned image (`absolute inset-6`). Bring a Safari screenshot when resuming. | 23rd Dec, 2026 |  |
| 50 | ⬜ | Check the sidebar fade blur in Safari | The fading fill and blur have only been seen in Chrome. | 24th Dec, 2026 |  |

## Experiments

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 18 | ⏸️ | Focus ring clipping | When the cards become clickable: the grid's `clip-path` would cut off keyboard focus rings on the outer columns. | 7th Dec, 2026 |  |
| 19 | ⏸️ | Video cards | When the first video is added: it needs a poster, lazy loading, and a reduced-motion decision. | 7th Dec, 2026 |  |
| 51 | ⬜ | Re-export the images at 4× | They're 996px (3×), exported before the 4× rule. | 24th Dec, 2026 |  |
| 52 | ⬜ | Real alt text | The alt texts are the file names ("Icon Set"); a short description of each image would be better. | 8th Dec, 2026 |  |
| 53 | ⬜ | Page description | The search description reuses the home tagline as a stand-in (`src/app/experiments/page.tsx`). | 7th Dec, 2026 |  |

## /bland

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 20 | ⬜ | Tab title and share preview | Once the page is built, decide its title, description and share image; it uses the site's defaults until then. | 10th Dec, 2026 |  |
| 54 | ⬜ | Images below the 4× rule | /bland images are 1x/2x (a deliberate exception so far); 4× would mean about 37 new exports. | 21st Dec, 2026 |  |
| 55 | ⬜ | Heavy images | Lossless throughout: the Generative work gallery is about 36MB. A lossy side-by-side was offered. | 12th Dec, 2026 |  |
| 56 | ⬜ | Image loop start point | The Brand-level thinking loop starts at page load, so visitors arrive mid-loop; it could start at frame 1 when in view. | 12th Dec, 2026 |  |
| 57 | ⬜ | Enlarged view | On phones it's barely bigger than the card, and Claude's choices (open animation, frame, spacing, hover) are unconfirmed. | 12th Dec, 2026 |  |
| 58 | ⬜ | Enlarged video jump and off-screen timers | The video jumps in size while loading; image loops keep running off screen and behind the enlarged view. | 12th Dec, 2026 |  |
| 59 | ⬜ | Each card row is its own Tab stop | Keyboard users tab through every row separately. | 10th Dec, 2026 |  |
| 60 | ⬜ | Footer line height | 17.5px; could be exactly 17px. | 10th Dec, 2026 |  |
| 61 | ⬜ | Checks after deploy | Share preview in LinkedIn Post Inspector or Slack; the Generative work video on an iPhone in Low Power Mode. | 12th Dec, 2026 |  |
| 62 | ⬜ | "use it" fix in Figma | The site copy was fixed; make the same fix in Figma so they match. | 10th Dec, 2026 |  |

## Code and tidying

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 63 | ⬜ | Profile link matching too loose | `IDENTITY_HOSTS` in `structured-data.ts` checks if a link contains "x.com", so unrelated links could count; compare the real host. | 6th Dec, 2026 |  |
| 64 | ⬜ | Shared 14/20 body text | The same size pair is written in `CaseStudyCard.tsx` and `AboutIntro.tsx` too; could be one `body-text` style. | 25th Dec, 2026 |  |
| 65 | ⬜ | 12px line heights | The company context is 12/16, other 12px labels (`Stat`, `BottomNavPill`) are 12/15. | 26th Dec, 2026 |  |
| 66 | ⬜ | Share image separator | Case study share images use "·", the home one uses "|". | 25th Dec, 2026 |  |
| 67 | ⬜ | Delete old local branches | v1.1 to v1.6.1 are all merged. | 9th Dec, 2026 |  |
| 68 | ⬜ | Phone testing on 172.17.x networks | Only 192.168.x is allowed in `allowedDevOrigins`. | 7th Dec, 2026 |  |
| 69 | ⬜ | README "On main" as a list | The long paragraph could be bullets. | 16th Dec, 2026 |  |
| 70 | ⬜ | The three copy-review notes | `src/lib/*-copy-review.md` stay out of commits; decide what to do with them. | 27th Dec, 2026 |  |
| 71 | ⬜ | A 404 design | There's no 404 frame in Figma; the card matches the case study cards for now. | 25th Dec, 2026 |  |

## "Anatomy of a page switch" article

| # | Status | To-do | Description | Created | Done |
|---|---|---|---|---|---|
| 72 | ⬜ | Finish the article | Outside this repo (Desktop folder). Replace Claude's "What's next" ideas, approve the drafted copy, re-record the slowed video at 2×, remove two unused videos, decide where to publish. Its demo is a copy of the engine, so it won't follow future tuning. | 17th Dec, 2026 |  |
