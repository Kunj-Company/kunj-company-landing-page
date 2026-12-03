# Product facts

Verified facts and copied assets for the six products on kunj.company. Compiled 4 December 2026 from the local repos under `/Users/abhi/Documents/Projects/`. Paths below are relative to that folder unless they start with `public/` (the studio site's own folder).

Conventions:
- **Verified** means read in the named file. URL status codes were checked with `curl` on 4 Dec 2026.
- **UNVERIFIED** marks anything inferred or not found in a source.
- "Cost" is only free / paid / TBD. The studio site does not show prices.

---

## 1. Cycler (`cycler`), live

| Field | Fact | Evidence |
|---|---|---|
| Brand name | **Cycler** (capital C, one word) | `cycler-landing-page/llms.txt`, `cycling map/README.md` |
| Pitch (existing copy) | "Every ride, kept on your phone." (hero h1 line); README: "A personal cycling app for Android." | `cycler-landing-page/index.html` h1; `cycling map/README.md` |
| Status / version | Live. **0.1.13** (versionCode 13). GitHub releases are marked *pre-release* (v0.1.13 published 27 Nov 2026). Closed test on Google Play | `cycling map/app/build.gradle.kts:23-24`, `CHANGELOG.md`, GitHub API |
| Platforms / min OS | Android only, **Android 8.0+** (minSdk 26, targetSdk 36). No iPhone version (needs a paid Apple developer licence; will follow if donations cover it) | `build.gradle.kts:21-22`, `llms.txt` |
| Licence | App: **MIT** (© 2026 Abhiram N J). Website: AGPL | `cycling map/LICENSE`, `cycler-landing-page/about.md` |
| Cost | Free (donations via Buy Me a Coffee) | `llms.txt`, `about.md` |
| URLs | Site https://cycler.kunj.company (200) · GitHub https://github.com/Kunj-Company/cycler (200) · APK https://github.com/Kunj-Company/cycler/releases · Play beta sign-up https://tally.so/r/OQGl0A · Site source https://github.com/Kunj-Company/cycler-landing-page · Support https://buymeacoffee.com/abhiramnj | `llms.txt` |
| Made by | Abhiram N J, Kerala, India; published by Kunj Company | `llms.txt`, `about.md` |

**Definition (52 words):** Cycler is a free, open-source cycling app for Android that records rides with the screen off, plans A-to-B routes and round-trip loops, and guides you turn by turn. Every ride stays on the phone: there is no account and no ads, and recording works without an internet connection.

**Key features**
1. Records with the screen off: distance, speed, moving time, climb, auto-pause, laps
2. Interval workouts with spoken prompts and a big-number ride screen
3. Follow a route: turn cues, off-route vibration, climbs and traffic signals
4. Plan A-to-B routes and loops from 5 to 200 km; GPX import
5. Rides feed with photos, notes, tags; weekly/monthly/yearly charts, records, segments
6. Share cards in 13 styles or a 3D flyover video
7. Multiple bikes with odometer and maintenance reminders
8. Four home-screen widgets, FIT/TCX/GPX export, offline maps, zip backup

(All from `cycler-landing-page/llms.txt` "What it does".)

**Privacy (what leaves the device):** Rides, routes, GPS tracks, photos, names, notes and health data stay on the phone. Requests go to five free community services: map tiles (OpenFreeMap, CyclOSM), weather (Open-Meteo), routing (BRouter), place search (Photon), traffic signals (Overpass). Since 0.1.13, anonymous weekly usage stats go to a Cycler-run Cloudflare server (version, counts, total distance, ~10 km area squares; never exact location, routes, device IDs or IP). **On by default**, can be turned off in Settings → Privacy. (`llms.txt`, `cycling map/CHANGELOG.md` 0.1.13)

**Who it's for:** Cyclists who want to record and plan rides without an account, subscription or ads; there is India-specific copy (`cycling-app-india.md`, made in Kerala) but routing/maps work worldwide (`where-cycler-works.md`).

**Quotable lines (verbatim)**
- "Every ride, kept on your phone." (`index.html` h1)
- "Record rides with the screen off, plan routes and loops, and look back on every ride." (`cycling map/README.md`)
- "No account, no ads. Your rides stay on your phone." (`cycling map/README.md`)
- "Cycler starts from the other end: a ride is yours, so it stays on your phone, and recording one should not need an account, a plan or a signal." (`about.md`)
- "No ads and nothing to unlock. Every feature is free." (`about.md`)

**Brand:** Accent blue `#2563EB` (`--plan`, "the app's accent"), recording red `#E5484D`, ink `#1C1C1A`, paper `#ECEEE8`, night `#111214`, kilometre-stone yellow `#F4C20D` (site only). Fonts: **Bricolage Grotesque** (display), **Hanken Grotesk** (body, tabular figures). (`cycler-landing-page/docs/DESIGN.md` "Tokens", "Type")

**Assets copied** (`public/products/cycler/`)
| File | Size | Source | Alt text suggestion |
|---|---|---|---|
| `icon.png` | 256×256, 15 KB | `cycling map/docs/images/logo.png` | "Cycler app icon: a white cyclist on a blue rounded square" |
| `screen-1.webp` | 1200×643, 46 KB | `cycler-landing-page/img/screens-ride.webp` | "Four Cycler screens: ride start, recording, big numbers and turn cues" |
| `screen-2.webp` | 1200×643, 57 KB | `cycler-landing-page/img/screens-plan.webp` | "Cycler planning an A-to-B route and a loop, the rides feed and a ride's details" |
| `screen-3.webp` | 1200×643, 48 KB | `cycler-landing-page/img/screens-more.webp` | "Cycler activity chart, bike care list, a share card and settings" |
Total ~166 KB. Each screenshot is a composite of four phone screens with captions under them.

**Discrepancies**
- The **Android launcher icon is different from the web logo**: `app/src/main/res/drawable/ic_launcher_foreground.xml` draws white wheels and a light-green frame on dark green `#1B5E20` (`values/colors.xml`), while the README/site logo (`docs/images/logo.png`, `img/logo.webp`) is a white cyclist on blue. I used the blue logo because the site and README use it. Ask which one is canonical.
- The landing screenshots show **"Version 0.1.10"** (Settings, About). The current version is 0.1.13. The dark composite (`img/screens-dark.webp`, not copied) also has an About screen saying "no analytics", which is no longer true since 0.1.13. I left that one out for this reason.
- The repo folder is `cycling map` but the GitHub repo is `Kunj-Company/cycler`.
- `cycling map/` has `keystore.properties` and `Cycler-debug.apk` at its root. I did not copy either.

---

## 2. LMusic (`lmusic`), live

| Field | Fact | Evidence |
|---|---|---|
| Brand name | **LMusic** (capital L and M, one word) | `LMusic-website/src/data/facts.mjs`, README |
| Pitch | "The music player that plays your music first." | `LMusic-website/src/i18n/en.json` `site.tagline` |
| Status / version | Live. **1.5.3** in the app repo and latest GitHub release (v1.5.3, published 3 Dec 2026). The website says 1.5.1 (see discrepancies). First release 16 Oct 2026 | `LMusic-player/gradle.properties:9`, `release-notes/v1.5.3.md`, GitHub API, `facts.mjs` |
| Platforms / min OS | **Android 13+** (minSdk 33, targetSdk 37) and a standalone **Wear OS 2+** app | `LMusic-player/app/build.gradle.kts:63-64`, `facts.mjs` |
| Licence | **MIT**. LICENSE lists © 2024 Theo Vilardo and PixelPlayer contributors, © 2026 Abhiram NJ (LMusic), © 2026 Shaan Shoukath (Nobody Listens) | `LMusic-player/LICENSE:3-5` |
| Cost | Free ("Free. No account.") | `en.json` `finale.note` |
| URLs | Site https://lmusic.kunj.company (**did not resolve** on 4 Dec 2026, no DNS record) · GitHub https://github.com/Kunj-Company/LMusic-player (200) · APK https://github.com/Kunj-Company/LMusic-player/releases/latest · Site source https://github.com/Kunj-Company/lmusic-website | `facts.mjs`, README |
| Made by | Abhiram NJ ("Twilight Abhi", github.com/twilighty-abhi), published by Kunj Company | `facts.mjs` |

**Definition (55 words):** LMusic is a free, open-source music player for Android 13 and newer, with a companion Wear OS app. It plays the music files on your phone first, adds a built-in equalizer, synced lyrics, a tag editor and lifetime listening stats, and can stream from YouTube Music or JioSaavn when you choose to.

**Key features**
1. Offline first: your phone's songs never go online
2. Built-in equalizer (simple, graphic, parametric) that sounds the same on every output
3. Tag editor that writes into the file, with offline and MusicBrainz autofill
4. Lifetime listening stats: top songs, artists, skip rate, streaks, recaps
5. Optional YouTube Music and JioSaavn search, streaming and downloads
6. Spaces: on-device lofi generator, focus timer, sleep space, ambience
7. Standalone Wear OS app with offline playlists and phone/watch hand-off
8. Widgets, Android Auto, Chromecast, synced lyrics

(`LMusic-player/README.md` "What LMusic adds", "New in 1.3–1.5")

**Privacy:** "Nothing is sent to the people who make LMusic. There is no LMusic server." No account, analytics or ads. It goes online only for features you use: synced lyrics (LRCLIB), tag autofill (MusicBrainz, Cover Art Archive), a weekly update check (GitHub), screensaver weather (Open-Meteo), streaming sources you turn on, lofi radio, your own media server, AI features if you enter an API key, and bug reports you choose to post. (`LMusic-website/src/content/pages/en/privacy.md`)

**Who it's for:** Android users with a local music library who want an offline-first player with deep stats, EQ and tag editing, and Wear OS owners who want music on the watch without the phone.

**Quotable lines (verbatim)**
- "The music player that plays your music first." (`en.json`)
- "Your music is already on your phone. Press play." (`en.json` `finale.title`)
- "Offline first: your phone's songs never go online, and streaming services are only searched when you pick their chip." (`LMusic-player/README.md`)
- "LMusic collects nothing about you." (`privacy.md`)
- "It processes the audio itself, so it sounds the same on every phone, speaker and headphone, with a separate profile per output." (README)

**Brand:** Yuyu ink-and-paper palette. Ink `#18181B`, Ember accent `#C2410C`, paper bg `#FAFAF9`. App fonts: **Bricolage Grotesque** (headings) + **Figtree** (text). Website fonts are different: **Anybody** (display) + **Hanken Grotesk** (text). (`LMusic-player/README.md` "Yuyu design system"; `LMusic-website/src/styles/global.css:10-23`)

**Assets copied** (`public/products/lmusic/`)
| File | Size | Source | Alt text suggestion |
|---|---|---|---|
| `icon.svg` | 108×108 viewBox, 0.5 KB | Hand-translated from `LMusic-player/app/src/main/res/drawable/lmusic_icon_background.xml` + `lmusic_icon_foreground.xml` (path data copied unchanged) | "LMusic app icon: a white bold L with an orange dot on near-black" |

No screenshots copied. The only screenshots in the repos (`LMusic-player/assets/screenshot*.jpg`, `ic_launcher-playstore.png`, `LMusic-website/public/*` icons) are old PixelPlayer material, as you warned. Full-bleed square: it has no rounded corners, because the Android adaptive mask normally does that. Apply `border-radius` in CSS if needed.

**Discrepancies**
- **Version:** app repo and GitHub release = 1.5.3. `LMusic-website/src/data/facts.mjs` = 1.5.1 (dated 2026-12-03). The README "New in" sections stop at 1.5.1.
- **Min Android:** `CHANGELOG.md` 1.0.0 says "Android 15+", but `minSdk = 33` and all copy say Android 13. Treat Android 13 as correct.
- **lmusic.kunj.company has no DNS record** (curl: "Could not resolve host"). The site is built, but I could not confirm it is live.
- App fonts (Bricolage/Figtree) differ from website fonts (Anybody/Hanken Grotesk).
- LICENSE includes a third copyright holder, "Shaan Shoukath (Nobody Listens)", which the README credits do not mention.
- `LMusic-player/` root has `keystore.properties` and APKs. I did not copy them.

---

## 3. Yuyu (`yuyu`), live

| Field | Fact | Evidence |
|---|---|---|
| Brand name | **Yuyu** (capital Y only) | README, `app/page.tsx` |
| Pitch | "Host events people show up to" (page title) / hero: "Your whole event, in one place." | `yuyu/app/page.tsx:6`, `components/landing/HomePage.tsx:88` |
| Status / version | Live (production deploys are named by date; latest noted "production release 2026-10-27"). `package.json` stays at **0.1.0**; CHANGELOG mentions a "1.0.0 release" (production `bf7a04d`, 2026-10-21). Android and iOS apps are both **0.1.0**, and I found no store listing | `yuyu/CHANGELOG.md`, `package.json`, `yuyu-android/app/build.gradle.kts:17`, `yuyu-ios/project.yml:12` |
| Platforms / min OS | Web app (self-hosted: Docker image, Helm chart). Android 8.0+ (API 26, targetSdk 36). iOS 18+ | `yuyu-android/README.md`, `yuyu-ios/project.yml:5` |
| Licence | **None.** "No license file is currently included. Do not redistribute the project as open source until a license is added." The GitHub repo is public with `license: null` | `yuyu/README.md:174-177`, GitHub API |
| Cost | Free (to organise and to attend) | `HomePage.tsx:101` |
| URLs | Live instance https://yuyu.idliapps.com (200, title "Yuyu — Host events people show up to"). This host appears in the repos only as the Android App Links default and a UI prefix example, so whether it is the official production URL is **UNVERIFIED** · Staging https://events.dev.idliapps.com · Web source https://github.com/twilighty-abhi/yuyu (200, public) · Android https://github.com/Kunj-Company/yuyu-android (200) · iOS https://github.com/Kunj-Company/yuyu-ios | `yuyu-android/app/build.gradle.kts:12`, `yuyu/docs/DEPLOYMENT_STAGING.md` |

**Definition (54 words):** Yuyu is a free, self-hosted platform that clubs, meetups and community groups use to run free events. It covers the whole event: an event page in the organiser's colours, registration and waitlists, QR tickets, offline check-in at the door, a live programme, and feedback and certificates afterwards. It has no payments and no ad trackers.

**Key features**
1. Event pages in your colours: cover, schedule, speakers, venue, FAQ
2. Registration forms, capacity limits, waitlists and approvals
3. QR tickets and offline door check-in, PIN-locked door stations, badge printing
4. Programme with parallel tracks and live delays
5. Feedback forms, certificates and a post-event report
6. Team registration, project submissions and rubric judging for hackathons
7. Recurring series, co-organisers and roles, webhooks and API
8. Native Android and iOS apps for attendees and organisers' day-of work

(`yuyu/README.md` "What it includes", `HomePage.tsx` features)

**Privacy:** Self-hosted. "Your organisation's data lives on your server." "No ad trackers. Private ticket and invite links are stripped before any analytics." Guests can register with only a name and email; accounts are optional. I did not find which analytics tool is used. (`HomePage.tsx:47-52`)

**Who it's for:** Clubs, meetups, community groups and volunteer teams running free events, including hackathons.

**Quotable lines (verbatim)**
- "Your whole event, in one place." (`HomePage.tsx:88`)
- "From the invite to the thank-you, Yuyu gives clubs, meetups and volunteer teams one free tool for sign-ups, check-in and feedback." (`HomePage.tsx`)
- "Free events, run by communities." (`components/chrome/SiteFooter.tsx`)
- "There are no tickets for sale, no payments and no fees. Every event on Yuyu is free to attend." (`HomePage.tsx:48`)
- "A self-hosted platform for creating, running, and following up on free events." (`README.md`)

**Brand:** The "dot sign": a 5×5 grid of round dots that draws a "Y" in marigold `#FFB547` (deep marigold `#E8930C` below 32 px on white) on ink `#18181B`. Organiser accent colours appear on event pages. Fonts: **Bricolage Grotesque** + **Figtree** (+ JetBrains Mono). (`README.md` "Design and brand", `docs/DESIGN.md:83-85, 538`)

**IdliStack / T4GC / credit wording (verbatim)**
- Site footer: "Built by Abhiram · Hosted on Idlistack" (lowercase "s" in the footer; `SiteFooter.tsx`, `docs/DESIGN.md:370`)
- Event page footer: "Free event, powered by Yuyu" … "Hosted on Idlistack"
- About page heading: "Built by Abhiram, hosted on IdliStack" (capital "S" here; `components/landing/about/MakerSection.tsx`)
- Maker card: "Abhiram N J — Engineer at Tech4Good Community" and "I'm an engineer at Tech4Good Community and one among the many behind IdliStack. I'm also building Yuyu as a calmer way to bring people together, making free events easier to organise without turning every gathering into a transaction."
- Hosted-on card: "This copy of Yuyu runs on IdliStack, digital infrastructure that hosts and runs powerful open-source tools with just one click."
- Building note: "Last year, at the T4GC Summit, we built RForum." … "That question became Yuyu." (`BuildingNote.tsx`)
- Rule: "Powered by Idlistack" lives in the footer only, never in the top nav (`docs/DESIGN.md:373`).
- Kunj Company is **not mentioned** in the Yuyu web repo. The web repo is under the personal `twilighty-abhi` account. The Android and iOS repos are under `Kunj-Company`.
- Spelling is inconsistent: "Idlistack" (footers, DESIGN.md) vs "IdliStack" (About page).

**Assets copied** (`public/products/yuyu/`)
| File | Size | Source | Alt text suggestion |
|---|---|---|---|
| `icon.svg` | 180×180, 1.4 KB | `yuyu/public/brand/app-icon.svg` (unchanged) | "Yuyu app icon: marigold dots forming a Y on a dark rounded square" |
| `screen-1.webp` | 1200×1095, 55 KB | `yuyu/public/help/discover-page.png` | "Yuyu Discover page listing upcoming free community events" |
| `screen-2.webp` | 480×1025, 27 KB | `yuyu/public/help/ticket-page.png` | "A Yuyu ticket page with event details and a QR code" |
| `screen-3.webp` | 1008×998, 25 KB | `yuyu/public/help/check-in-desk.png` | "Yuyu check-in desk with a QR scanner and attendee search" |
Total ~108 KB. The screenshots use fictional demo data (Riverside Tech Collective, "Finn O'Brien"). The ticket QR encodes a demo ticket link.

**Discrepancies**
- Version: `package.json` 0.1.0 vs CHANGELOG "1.0.0 release". Releases are named by date and are not tagged in git.
- There is no licence, yet the "Building note" calls it "an open-source event management suite". Don't call Yuyu open source on the studio site until a licence is added.
- The official production URL is not stated in the web repo (it uses `NEXT_PUBLIC_BASE_URL`). yuyu.idliapps.com is live but only implied.
- The Android README mentions "Release signing reads `YUYU_KEYSTORE_*`". I copied nothing from it.

---

## 4. Dotweek (`dotweek`), upcoming (public beta)

| Field | Fact | Evidence |
|---|---|---|
| Brand name | **Dotweek** (one word, capital D only). The repo is `dot-week`; the sign-in screen shows "DOTWEEK" in caps as a label | `dot-week/site/src/data/site.ts` `SITE.name` |
| Pitch | "Plan tonight. Win tomorrow." | `site.ts` `SITE.tagline` |
| Status / version | Beta ("free while it is in beta"). Web app deployed 2026-11-26 at tasks.abhiramnj.com. Android **0.3.3** (default `versionName`; CI may override). Marketing site built, **not deployed** | `site.ts` `PRICING.betaNote`, `docs/LAUNCH.md`, `app/build.gradle.kts:25` |
| Platforms / min OS | Web (works offline; on iPhone via Safari "Add to Home Screen"), Android **10+** (minSdk 29). iOS "coming soon" (an `ios/` folder exists) | `site.ts` FAQ, `app/build.gradle.kts:16` |
| Licence | **None found** (no LICENSE file). Proprietary/unstated, **UNVERIFIED** | repo root |
| Cost | Free during beta; **paid after beta** (Personal and Teams plans with a 14-day trial) | `site.ts` `PRICING` |
| URLs | Site https://dotweek.kunj.company (**no DNS** on 4 Dec 2026) · Web app https://tasks.abhiramnj.com (200) · Play https://play.google.com/store/apps/details?id=com.twilighty.dotweek ("Until the listing is public this link 404s") · GitHub https://github.com/Kunj-Company/dot-week (404 publicly, so likely private) · Contact abhiramnj@gmail.com | `site.ts` |

**Definition (50 words):** Dotweek is a calm, monochrome task manager built around a nightly plan, three primaries a day and a weekly review. It treats your week as 336 half-hours instead of an endless list, counts every task you push later, works offline on web and Android, and connects to AI assistants over MCP.

**Key features**
1. Nightly plan: choose three "primaries" for tomorrow
2. Guided weekly review (Clear, Current, Creative, Commit) with an honest slip count
3. 11 productivity methods (GTD, Ivy Lee, 1-3-5, Eisenhower, Pomodoro, Kanban, OKR…)
4. Local-first: works offline, syncs across web and Android
5. Natural-language quick add (`Call the landlord fri 5pm @calls p2 ~15m`)
6. Focus timer, habits, goals and insights
7. Remote MCP server so assistants like Claude can plan with you
8. Teams: organisations, shared projects, assigned tasks; personal plan stays private

(`site.ts` FAQ, `PRICING`, `PRINCIPLES`, `QUICK_ADD_EXAMPLES`)

**Privacy:** This is an account-based cloud service, unlike the other apps. It stores email, display name, your content (tasks, notes, reviews…), optional passkeys, push tokens, and a device identifier and app version. Hosted on Cloudflare (Workers, D1); email via Resend; Google/Apple sign-in and push; optional weekly recap sent to Anthropic's Claude API (off by default). It may use analytics and crash reporting (not task content). "never sells your data and never uses your content to train AI models." The personal workspace is visible only to you. (`site/src/pages/privacy.astro`)

**Who it's for:** People who plan their week deliberately (fans of GTD, time-blocking etc.) and want a calm, black-and-white planner. Small teams.

**Quotable lines (verbatim)**
- "Plan tonight. Win tomorrow." (`site.ts`)
- "It treats your week as 336 half-hours, not an endless list." (`site.ts` description)
- "A to-do list has no bottom; a week does." (`site.ts` FAQ)
- "Black, white and greys on a dot grid. Emphasis comes from weight and motion, never from a red badge." (`PRINCIPLES`)
- "Your tasks live on your device and sync when they can. Nothing you type waits on a server." (`PRINCIPLES`)

**Brand:** Strict monochrome: black `#000`, white, greys on a dot grid. Fonts: **Space Grotesk** (display), **Inter** (text), **JetBrains Mono** (labels). (`site/public/favicon.svg`, `site/src/styles/global.css:3-8`, `PRINCIPLES`)

**Assets copied** (`public/products/dotweek/`)
| File | Size | Source | Alt text suggestion |
|---|---|---|---|
| `icon.svg` | 64×64 viewBox, 0.4 KB | `dot-week/site/public/favicon.svg` (unchanged) | "Dotweek icon: a white dot in a ring of faint dots on black" |
| `screen-1.webp` | 720×1440, 32 KB | `app/src/test/screenshots/screen_more_w360_fs1_0_light.png` (Roborazzi) | "Dotweek More screen in light mode: plan tomorrow, weekly review, shutdown and methods" |
| `screen-2.webp` | 720×1440, 31 KB | `screen_more_w360_fs1_0_dark.png` | "Dotweek More screen in dark mode" |
| `screen-3.webp` | 720×1440, 5 KB | `screen_inbox_w360_fs1_0_dark.png` | "Dotweek inbox in dark mode with one task to process" |
Total ~68 KB. The Roborazzi set is thin. The inbox has one task ("Buy milk") and is mostly empty. The sign-in screens look better but show the Google "G" logo, so I skipped them. Better marketing screenshots are needed.

**Discrepancies**
- Contact is `abhiramnj@gmail.com` in `site.ts`, not the Kunj address.
- The web app lives on a personal domain (tasks.abhiramnj.com), while the site is planned for dotweek.kunj.company.
- The Play link is a placeholder until the listing is public.
- The Android `versionName` 0.3.3 is only the local default; CI sets the real value.

---

## 5. finCrow (`fincrow`), upcoming

| Field | Fact | Evidence |
|---|---|---|
| Brand name | **finCrow** (lowercase f, capital C) | `Fin-tracker-android/README.md` title, CHANGELOG |
| Pitch | "A native Android money tracker … that reads your bank SMS, drafts every transaction, and lets you approve, edit or reject it … before it reaches your ledger." | README line 3 |
| Status / version | **1.2.0** (versionCode 3, 18 Oct 2026). Distributed as a sideloaded APK through GitHub Releases. Kunj lists it as upcoming | `app/build.gradle.kts:24-25`, `CHANGELOG.md` |
| Platforms / min OS | Android **10+** (minSdk 29, targetSdk 37). Sideload only: it needs `READ_SMS`/`RECEIVE_SMS`, which Google Play restricts | README "Install", "Build" |
| Licence | **None found** (no LICENSE file), **UNVERIFIED** | repo root |
| Cost | **TBD** (nothing stated; no ads, no accounts) | README |
| URLs | GitHub https://github.com/twilighty-abhi/Fin-tracker-android returns **404** publicly (private or renamed). No site, store or beta URL found | `git remote`, curl |
| Package id | `com.twilighty.tracker` | `app/build.gradle.kts:21` |

**Definition (53 words):** finCrow is an offline money tracker for Android that reads Indian bank, card and UPI SMS on the phone and turns each one into a draft transaction you approve, edit or reject. It adds budgets, a safe-to-spend figure, credit-card cycles, splits with friends and monthly reports, with no account, cloud or ads.

**Key features**
1. SMS → inbox → ledger: approve, edit or reject from the notification or the inbox
2. Rule parser for 55+ Indian bank, card and UPI senders; teach it new formats
3. On-device learning (Naive Bayes) for transaction detection and categories
4. Receipt scanning with bundled ML Kit text recognition
5. "Safe to spend today", next-30-days forecast, credit-card cycles
6. Accounts drawn as cards in their bank's colours (49 banks and wallets)
7. Split with friends with UPI settle-up
8. Budgets, goals, monthly report and Year in review; Glance widgets; biometric lock

(`README.md` "Features", "New in 1.2")

**Privacy:** "Parsing, categorising, learning, receipt reading and reports all run on the phone. No account, no cloud, no ads." "Network use: none for your data. The app has no ads, accounts or analytics. The only connection is ML Kit's one-time download of the small entity-extraction model." Android cloud backup is off on purpose. Backups are local JSON (optionally AES-256-GCM encrypted) or CSV. Receipt photos are kept for 7 days and never backed up. (README)

**Who it's for:** People in India who pay by UPI and cards and want automatic expense tracking from bank SMS without giving an app their data.

**Quotable lines (verbatim)**
- "Parsing, categorising, learning, receipt reading and reports all run on the phone. No account, no cloud, no ads." (README)
- "Messages are read only on this phone. Nothing is uploaded." (in-app copy, visible in `docs/screenshots/03-inbox.png`)
- "Safe to spend today — balance minus bills due before payday and your savings target, per day left." (README)
- "Inspired by Cashew, built for Indian banks, UPI and cards, styled with the Yuyu design system." (README, link text simplified)
- "The crow-and-coin icon is original." (README)

**Brand:** Yuyu design system ("Commons, refined"): warm neutrals, ink primary `#18181B` that inverts in dark mode. The icon uses Ember `#C2410C` background, ink crow, cream `#F5F0E8` coin. Fonts: **Bricolage Grotesque** / **Figtree** / **JetBrains Mono**. (README "Design", `res/drawable/ic_launcher_*.xml`)

**Assets copied** (`public/products/fincrow/`)
| File | Size | Source | Alt text suggestion |
|---|---|---|---|
| `icon.svg` | 108×108 viewBox, 1 KB | Hand-translated from `app/src/main/res/drawable/ic_launcher_background.xml` + `ic_launcher_foreground.xml` (group scale 0.9 kept) | "finCrow app icon: a black crow holding a coin on burnt orange" |
| `screen-1.webp` | 720×1561, 39 KB | `docs/screenshots/14-home-cards.png` | "finCrow home: net balance, transactions to review, safe to spend today and upcoming payments" |
| `screen-2.webp` | 720×1561, 48 KB | `docs/screenshots/03-inbox.png` | "finCrow inbox with transactions read from bank SMS, each with approve and reject buttons" |
| `screen-3.webp` | 720×1561, 42 KB | `docs/screenshots/05-insights.png` | "finCrow insights: income, spending, savings rate and cash flow for the month" |
Total ~130 KB. The screenshots are Roborazzi renders with demo data (fictional names like "Meera Nair"; merchant names such as Netflix, Rapido, HDFC and SBI appear as text). `docs/screenshots/00-icon.png` is an icon sheet with three variants, so I used the vector instead.

**Discrepancies**
- The repo is under the personal account and has no Kunj branding (README credits nobody).
- The GitHub URL returns 404 for anonymous users, but the README tells users to "Download the APK from the latest GitHub Release". The public download path is **UNVERIFIED**.
- CHANGELOG "Unreleased" has changes after 1.2.0.

---

## 6. Quizzed (`quizzed`), upcoming

| Field | Fact | Evidence |
|---|---|---|
| Brand name | **Quizzed** (confirmed). "Cloud 9" is the internal code name only: "everything a person can read (UI, emails, Telegram, the public site) comes from here". The name can be changed with `PRODUCT_NAME` | `cloud9/shared/brand-config.ts:1-6, 22`, `docs/README.md:3`, `web/index.html` title "Quizzed · Live Quiz" |
| Pitch | "Live quizzes and word clouds for events. Everyone joins in seconds." (default tagline); landing h1 "The quiz that starts in a second." | `brand-config.ts:23`, `web/src/pages/site/build.ts:97` |
| Status / version | `package.json` **1.0.0**. It ran in production for **CCD Kochi '26** (`main` @ `4aa5770`). Large feature set still "Unreleased" on the `quizzed/integration` branch. Legal texts are drafts | `docs/AUDIT-2026-11-14.md:3`, `docs/CHANGELOG.md`, `docs/README.md` |
| Platforms | Web app (attendees join on phones by QR, with no app or sign-up); hosted on a single Docker container; an offline "venue kit" runs on a laptop (macOS `.dmg` / Linux tarball) | README, `docs/VENUE-KIT.md` |
| Licence | **None found** (no LICENSE file), **UNVERIFIED** | repo root |
| Cost | **Paid** (pay per event, first events free; Razorpay/Stripe in test mode) | `docs/BILLING.md`, `build.ts:209` |
| URLs | **No confirmed public URL.** Docs redact the production domain as `quiz.example.com`. The only real host is `https://cloud9.abhiramnj.com`, described as the "secondary domain" (`docs/AUDIT-2026-11-14.md:83`). It returned **HTTP 502** on 4 Dec 2026. GitHub https://github.com/twilighty-abhi/cloud9 returns 404 (private). Support email is a placeholder (`support@quizzed.example`) | `brand-config.ts:25`, README "Domains", curl |

**Definition (49 words):** Quizzed is a live quiz and word-cloud platform for events. A host runs the room from a laptop and projector; attendees scan a QR code, type a name and answer on their phones with no app or sign-up. It is built to stay fast for hundreds of players on crowded venue Wi-Fi.

**Key features**
1. Join by QR code: no app, no attendee sign-up
2. Live quizzes and word clouds on one projector view
3. Host controls: pause, add time, skip, undo reveal, lock joins, phone remote
4. Latency-fair scoring, offline taps and reconnects
5. Offline venue kit that runs on a laptop without internet
6. Rehearsal with 50–1000 simulated phones
7. Post-event reports and provably fair prize draws with verified winners
8. Organisations, API keys, webhooks, and a Yuyu registration connector

(`docs/CHANGELOG.md` Unreleased, `docs/README.md`, `build.ts` landing)

**Privacy:** Players give a display name (email optional or required per quiz). A consent notice is shown on the join screen and recorded. "No third-party analytics, advertising or tracking scripts. No cookies are set for players." Retention purge, data-subject export and erasure follow India's DPDP Act. The organiser is the data fiduciary and Quizzed is the processor. Legal texts are drafts that **need legal review**. (`docs/PRIVACY.md`)

**Who it's for:** Event organisers, conference hosts and hall moderators (for example community tech conferences like CCD Kochi) who want audience quizzes that start instantly.

**Quotable lines (verbatim)**
- "The quiz that starts in a second." (`build.ts:97`)
- "Live quizzes and word clouds for events. Everyone joins in seconds." (`brand-config.ts:23`)
- "Scan a code, type a name, answer. No app, no sign-up for attendees, nothing heavy to load on a crowded venue network." (`build.ts` landing)
- "Two activities, one join flow, one projector view." (`build.ts:150`)
- "Pay once per event. That is it." (`build.ts:209`; pricing, so avoid on the studio site)

**Brand:** Accent blue `#1A73E8`, primary ink `#202124` (light) / `#E8EAED` (dark). Font: **Google Sans Flex** (display and body). (`web/src/styles/tokens.css:3-11`). The favicon is a white four-point sparkle on a blue rounded square.

**Assets copied** (`public/products/quizzed/`)
| File | Size | Source | Alt text suggestion |
|---|---|---|---|
| `icon.svg` | 32×32 viewBox, 0.2 KB | `cloud9/web/public/favicon.svg` (unchanged) | "Quizzed icon: a white sparkle on a blue rounded square" |

No screenshots exist in the repo (only icons and `og-image.png`), so none were copied.

**Discrepancies / notes**
- Brand config says the name may change ("renaming the product later is a single env change"). "Quizzed" is the current default, not necessarily final.
- The palette and font (Google blue `#1A73E8`, Google Sans Flex) look close to Google's own branding, even though the code has "Yuyu" class names (`styles/yuyu.css`).
- The repo is under the personal account. It is unclear whether Quizzed is a Kunj product (no Kunj mention found).
- `cloud9/` contains `docker-compose.prod.yml` and `.env.example` but no secrets were copied.

---

## Cross-product notes

- **Domains:** On 4 Dec 2026, `kunj.company`, `lmusic.kunj.company` and `dotweek.kunj.company` had no DNS records; `cycler.kunj.company` was live (200).
- **GitHub orgs:** `Kunj-Company` holds cycler, cycler-landing-page, LMusic-player, lmusic-website, dot-week (private), yuyu-android, yuyu-ios. The personal `twilighty-abhi` account holds yuyu (web, public), Fin-tracker-android (private) and cloud9 (private).
- **Name spellings:** Abhiram's name appears as "Abhiram N J" (Cycler, Yuyu maker card) and "Abhiram NJ" (LMusic).
- **Shared design system:** LMusic, finCrow and Yuyu use the Yuyu system (ink `#18181B`, Bricolage Grotesque + Figtree). LMusic and finCrow share Ember `#C2410C`.
- Asset totals: cycler ~166 KB, yuyu ~108 KB, fincrow ~130 KB, dotweek ~68 KB, lmusic ~0.5 KB, quizzed ~0.2 KB. All are under the 600 KB budget. The webp files were made with `cwebp` (q80; finCrow q78); none were upscaled.
