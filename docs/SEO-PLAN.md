# kunj.company: SEO / AEO / GEO plan

Researched 2026-12-04 from live web searches (US-region index). There are **no search volumes** here; nothing was measured. Difficulty and intent are qualitative and based on who ranks today. Check every keyword in Search Console about 8 weeks after launch and adjust. Facts marked *(confirm)* need the founder's sign-off before they go live.

---

## 1. Entity strategy

### Canonical description (use it word for word everywhere)

> **Kunj Company is a one-person indie product studio in Kochi, India, making small, privacy-first apps for a calmer life: no ads, no accounts, local-first, and mostly free and open source.**

Use it in: the home meta and opening, Organization `description` in JSON-LD, `llms.txt` line 1, GitHub org bio, Product Hunt maker bio, AlternativeTo and F-Droid author fields, the press kit, and the footer of every product subdomain ("Cycler is made by Kunj Company, a one-person indie product studio…"). Answer engines build an entity from repeated, consistent sentences, so don't paraphrase it.

Short form (bios of 160 characters or less): *"One-person indie studio in Kochi, India. Small, privacy-first apps for a calmer life. No ads, no accounts."*

### Brand queries to own

| Query | What the SERP shows today | Plan |
|---|---|---|
| `Kunj Company` | Indian business registries: Kunj Commercial Co Ltd (Kolkata, listed 1983), Kunj Cold-Ware Solutions (Rajkot), Kunj Roller Flour Mills, Kunj Auto Parts, Kunj Stories LLP, IndiaMART stalls. **Nothing about the studio.** | Home title starts with "Kunj Company". Organization schema. Get GitHub, Product Hunt and AlternativeTo profiles ranking under it. |
| `kunj.company` | Returns *other* Kunj entities (Kunj Enterprises, Kunj Infotech, Kunj Group). The domain isn't indexed; the apex has no A record. | Fix DNS, submit to GSC and Bing on day 1. Navigational: owning it only needs indexation. |
| `Kunj studio` | KUN Studio (an architecture office in Delhi), Kunjut Textile, Kunkun Visual. No exact match. | Use "Kunj studio" naturally in the About H2 and the home body text. Low competition. |
| `Abhiram N J` | Peerlist (abhiramnj) and GitHub (twilighty-abhi) rank, mixed with unrelated people named Abhiram (an actor, academics). | /about/ with Person schema; `sameAs` links to GitHub, Peerlist and LinkedIn *(confirm)*. Use the exact spelling "Abhiram N J" everywhere. Also mention "Twilight Abhi" once. |
| `Cycler by Kunj`, `LMusic by Kunj`, … | No results yet | The pattern "<Product> by Kunj" is how the studio pages win product-plus-brand queries without competing with the subdomains (see §4). |

### Disambiguation risks (observed)

1. **"Kunj" is a common Indian first name and business prefix.** LinkedIn people (Kunj Patel, Kunj Maheshwari, Kunj Chauhan), the GitHub user `kunjgit`, and many registered companies. **Highest risk is Kunj Infotech** (an Upwork agency for app, web and game development), because it's in the same category. Kunj Services (enterprise software, kunjservices.com) and Kunj Group (US IT consulting) come next.
2. **"Kunji"** (Crunchbase) and the older placeholder "Kunju Company / kunjucompany.com" in the current index.html. Remove every "Kunju" string and never redirect from it.
3. **The word itself:** Sanskrit *kunja* means grove or bower (as in "Kunj Bihari"), and one source says it means "little one" in Malayalam. That's a good About-page story *(confirm the meaning you intend)*, and it helps engines see "Kunj" as the brand, not a person.
4. **Product name collisions.** Always pair the product name with "by Kunj" or with its category:
   - **Cycler** vs *Cyclr* (iOS bike computer) and *Cyclemeter*.
   - **LMusic** vs the `cy745/lmusic` GitHub project and iOS "LMP".
   - **Yuyu** vs *YuYu Hakusho*, *GYuYu*, *Yubo*.
   - **Dotweek** vs *Dot Planner* (iOS).
   - **finCrow** vs *FinCrew* and *FinGrow*.
   - **Quizzed** vs **Quizizz** (a large brand, and typo searches will go there). Consider renaming before launch.
5. **Disambiguating schema:** Organization gets `name: "Kunj Company"`, `alternateName: ["Kunj", "kunj.company"]`, `foundingDate: 2024`, `founder → Person (Abhiram N J)`, `address: {addressLocality: Kochi, addressRegion: Kerala, addressCountry: IN}`, `sameAs: [GitHub org Kunj-Company, Product Hunt, AlternativeTo, BMC, Instagram]`. WebSite gets `alternateName: "Kunj"`. Never use `LegalName` or `Corporation`; it's not a registered entity.

---

## 2. Per-page keyword map

Format: **P** = primary keyword, **S** = secondary and long-tail, **I** = intent. Titles are 60 characters or less and metas 140–158 characters. Product facts use only what's in the brief.

### `/` Home
- **P:** Kunj Company · **S:** privacy-first apps; indie app studio; apps with no ads and no account; local-first Android apps; calm technology apps · **I:** navigational / brand
- **Title:** `Kunj Company: small, private apps for a calmer life`
- **Meta:** Kunj Company is a one-person indie studio in Kochi, India, making privacy-first apps with no ads and no accounts. Most are free and open source.
- **H1:** Small products for a calmer life
- **Opening:** Kunj Company is a one-person indie product studio in Kochi, India, founded in 2024 by Abhiram N J. It makes small, privacy-first apps for a calmer life: no ads, no accounts, your data stays on your device, and most apps are free and open source. Live today: Cycler, LMusic and Yuyu.
- **FAQ**
  - *What is Kunj Company?* A one-person indie studio in Kochi, India, making small, privacy-first apps.
  - *Who makes Kunj Company apps?* Abhiram N J designs and builds them alone.
  - *Are Kunj Company apps free?* Cycler, LMusic and Yuyu are free, and most are open source.
  - *Do Kunj apps collect my data?* No accounts and no ads. Data stays on your device, and each app lists anything that leaves it.
  - *Is Kunj Company a registered company?* No. It's the studio name of an independent developer.
  - *How is it funded?* Optional donations through Buy Me a Coffee.

### `/products/`
- **P:** Kunj Company apps · **S:** privacy-first Android apps; open source Android apps no ads; offline-first apps; apps without accounts · **I:** navigational / commercial investigation
- **Title:** `Apps by Kunj Company: Cycler, LMusic, Yuyu and more`
- **Meta:** Every app from Kunj Company in one place: Cycler, LMusic and Yuyu are live; Dotweek, finCrow and Quizzed are coming. No ads, no accounts, data stays local.
- **H1:** Apps by Kunj Company
- **Opening:** Kunj Company makes six small products. Cycler (cycling), LMusic (offline music) and Yuyu (community events) are live and free. Dotweek (weekly planning), finCrow (offline money tracking) and Quizzed (live quizzes) are coming. All share the same rules: no ads, no accounts, and your data stays with you.
- **FAQ**
  - *Which Kunj apps are available now?* Cycler, LMusic and Yuyu.
  - *Are they on iPhone?* Cycler and LMusic are Android-only. Yuyu has Android and iOS apps.
  - *Are they open source?* Most are. Each product page links to its source code.
  - *What's coming next?* Dotweek, finCrow and Quizzed. No dates have been announced.
  - *How do I hear about launches?* Join the newsletter on /support/.
- **Schema:** an ItemList of the six SoftwareApplication `@id`s.

### `/products/cycler/`
- **P:** Cycler by Kunj (brand) + *private cycling app for Android* (category) · **S:** cycling app no account; open source bike tracker Android; cycling app that records with screen off; Strava alternative without social feed; loop route planner Android · **I:** commercial investigation
- **Title:** `Cycler by Kunj: a private, open-source cycling app`
- **Meta:** Cycler is a free, open-source Android cycling app from Kunj Company. It records with the screen off, plans routes and loops, and keeps rides on your phone.
- **H1:** Cycler: the cycling app that keeps your rides on your phone
- **Opening:** Cycler is a free, open-source cycling app for Android, made by Kunj Company. It records rides with the screen off, plans routes and loops, and gives turn-by-turn directions. There's no account and no feed: your rides stay on your phone. Get it from cycler.kunj.company.
- **FAQ** (based on the "stops recording when the screen is off" support pages and on Strava privacy questions)
  - *Is Cycler free?* Yes, and it's open source.
  - *Do I need an account?* No.
  - *Does it keep recording with the screen off?* Yes. It's built to record with the screen locked.
  - *Where are my rides stored?* On your phone. They aren't uploaded to a Kunj server.
  - *Does it have turn-by-turn navigation?* Yes, on planned routes and loops.
  - *Is there an iPhone version?* No, it's Android only.

### `/products/lmusic/`
- **P:** LMusic by Kunj + *offline music player for Android* · **S:** ad-free offline music player Android; open source music player Wear OS; music player with synced lyrics; music player with equalizer and tag editor; lofi focus sleep sounds app · **I:** commercial investigation
- **Title:** `LMusic by Kunj: offline music player for Android`
- **Meta:** LMusic is a free, open-source music player for Android 13+ and Wear OS, with EQ, synced lyrics, a tag editor, listening stats and calm lofi and sleep Spaces.
- **H1:** LMusic: an offline-first music player for your own files
- **Opening:** LMusic is a free, open-source music player for Android 13 and later and for Wear OS, made by Kunj Company. It plays the music on your device and adds an equalizer, synced lyrics, a tag editor and listening stats. Spaces adds lofi, focus and sleep sounds. No ads, no account.
- **FAQ**
  - *Is LMusic free?* Yes, and it's open source.
  - *Which Android versions does it support?* Android 13 and later, plus Wear OS.
  - *Does it stream music?* No. It's offline-first and plays files on your device.
  - *Does it show synced lyrics?* Yes.
  - *Can I edit song tags?* Yes, with the built-in tag editor.
  - *What are Spaces?* Built-in lofi, focus and sleep sound modes.
- *(confirm)* If LMusic is derived from PixelPlayer (the research notes found PixelPlayer assets on the site), credit the upstream project on the page. Engines and Redditors will spot it anyway, and honest credit protects trust.

### `/products/yuyu/`
- **P:** Yuyu event platform + *free self-hosted event management* · **S:** free event registration with QR tickets; open source event check-in app; event certificate generator; hackathon judging software free; community meetup platform · **I:** commercial investigation
- **Title:** `Yuyu: free, self-hostable platform for community events`
- **Meta:** Yuyu runs free community events end to end: registration, QR tickets, check-in, certificates and hackathon judging. Self-host it, with Android and iOS apps.
- **H1:** Yuyu: run free community events, start to finish
- **Opening:** Yuyu is a free, self-hostable platform for running free community events. It handles registration, QR tickets, check-in at the door, attendee certificates and hackathon judging in one place, with Android and iOS apps for organisers. It runs at yuyu.idliapps.com, and you can host your own copy.
- **FAQ**
  - *Is Yuyu free?* Yes.
  - *Can I self-host it?* Yes.
  - *Does it sell paid tickets?* It's built for free community events.
  - *Can it judge hackathons?* Yes, judging is built in.
  - *Can attendees get certificates?* Yes.
  - *Is there a mobile app?* Yes, on Android and iOS.
- *(confirm)* Yuyu is publicly credited to IdliStack/T4GC. State the exact relationship on this page ("built by Abhiram N J for …") so it doesn't read as taking credit.

### `/products/dotweek/` (upcoming)
- **P:** Dotweek planner + *calm weekly planner app* · **S:** minimalist weekly planner; 3 most important tasks app; weekly review app; planner with MCP server; week in half-hour blocks · **I:** informational / waitlist
- **Title:** `Dotweek: a calm weekly planner, three tasks a night`
- **Meta:** Dotweek is a calm, monochrome weekly planner from Kunj Company. Pick three tasks each night, review your week, and plan in 336 half-hours. Web and Android.
- **H1:** Dotweek: plan tonight, win tomorrow
- **Opening:** Dotweek is a calm, black-and-white weekly planner from Kunj Company, coming to the web and Android. Each night you choose three tasks for tomorrow. Each week you review what happened. Your week is shown as 336 half-hours, with 11 productivity methods built in and an MCP server so AI assistants can help.
- **FAQ**
  - *What is Dotweek?* A weekly planner built around three tasks a night and a weekly review.
  - *When does it launch?* No date yet. Join the newsletter.
  - *Which platforms?* Web and Android.
  - *Why only three tasks?* A short list is one you finish.
  - *What does the MCP server do?* It lets AI assistants that support MCP work with your Dotweek plan.
  - *How much will it cost?* Pricing hasn't been announced.
- The observed SERP is crowded with iOS apps (Three Things, Tweek, Weeklo, WeekVibes) and MCP directories (mcp.so WeeklyPlanner, UpTier). No single product combined "3 tasks + weekly review + MCP". That combination is the angle.

### `/products/fincrow/` (upcoming)
- **P:** finCrow + *offline expense tracker that reads bank SMS* · **S:** SMS expense tracker no cloud; automatic expense tracking privacy; money tracker without bank login; offline budget app Android · **I:** informational / waitlist
- **Title:** `finCrow: offline money tracker that reads bank SMS`
- **Meta:** finCrow is an offline Android money tracker from Kunj Company. It reads bank SMS on your phone and drafts transactions for you to approve. No cloud.
- **H1:** finCrow: your bank SMS, turned into a private money log
- **Opening:** finCrow is an offline money tracker for Android, coming soon from Kunj Company. It reads bank SMS on your phone and drafts each transaction for you to approve, so nothing is added without your say. There's no cloud, no bank login and no account. Your finances stay on your device.
- **FAQ**
  - *Does finCrow upload my SMS?* No. It reads them on the phone, and there's no cloud.
  - *Does it add transactions automatically?* It drafts them, and you approve each one.
  - *Do I need to link my bank?* No.
  - *Is there an iPhone version?* No. iOS doesn't let apps read SMS.
  - *Which banks work?* The supported SMS formats will be listed at launch.
  - *When does it launch?* No date yet.
- Global caveat: bank-SMS alerts are mainly an India and South Asia/Africa habit. Say plainly which regions the parser supports.

### `/products/quizzed/` (upcoming)
- **P:** Quizzed live quiz + *lightweight Kahoot alternative* · **S:** live quiz for events; join quiz with QR code; quiz game for meetups; phone quiz for audiences · **I:** informational / waitlist
- **Title:** `Quizzed: live quizzes, players join with a QR code`
- **Meta:** Quizzed is a lightweight, Kahoot-style live quiz from Kunj Company. Players scan a QR code and answer on their own phones. Built for events and meetups.
- **H1:** Quizzed: a live quiz anyone can join from their phone
- **Opening:** Quizzed is a lightweight, Kahoot-style live quiz platform from Kunj Company. The host puts a QR code on screen, players scan it with their phones, and everyone answers live. It's built for meetups, classrooms and community events where setup time matters. Quizzed is coming soon; join the newsletter.
- **FAQ**
  - *How do players join?* By scanning a QR code with their phone.
  - *Is it like Kahoot?* Yes, in format: live questions, answers on phones, a shared screen.
  - *Who is it for?* Event hosts, meetups and classrooms.
  - *When can I use it?* No public date yet.
  - *How much will it cost?* Pricing hasn't been announced.

### `/manifesto/`
- **P:** calm software manifesto · **S:** privacy-first software principles; why no ads no accounts; local-first software; humane technology; open source indie apps · **I:** informational
- **Title:** `Manifesto: why Kunj Company makes calm software`
- **Meta:** The rules behind every Kunj Company app: no ads, no accounts, no data sales, local-first by default, open source where possible, and a calm, plain voice.
- **H1:** Small products for a calmer life
- **Opening:** Kunj Company makes software that asks for less: less attention, less data, less money. Every app follows the same rules. There are no ads, no accounts and no data sales. Data stays on your device by default, the code is open where possible, and every app lists exactly what leaves your phone.
- **FAQ**
  - *What is calm software?* Software that does its job and then gets out of your way.
  - *Why no accounts?* Your data stays on your device, so there's nothing to log into.
  - *Why open source?* So anyone can check what the app does.
  - *How do free apps survive?* On optional donations.
  - *Will this change?* These rules apply to every product.
- This is the most citable page for AI engines. Use numbered principles, one sentence each, and keep them quotable.

### `/about/`
- **P:** Abhiram N J · **S:** about Kunj Company; Kunj studio; indie developer Kochi; who makes Cycler; who makes LMusic · **I:** navigational / brand
- **Title:** `About Kunj Company and its founder, Abhiram N J`
- **Meta:** Kunj Company is the one-person studio of Abhiram N J, an engineer and designer in Kochi, Kerala. Founded in 2024, it makes small, privacy-first apps.
- **H1:** About Kunj Company
- **Opening:** Kunj Company is the studio of Abhiram N J, an engineer and designer in Kochi, Kerala. He started it in 2024 to make small, humane software that is private by default and costs little or nothing. He designs, builds and supports every product himself. That includes Cycler, LMusic and Yuyu.
- **FAQ**
  - *Who founded Kunj Company?* Abhiram N J.
  - *Where is it based?* Kochi, Kerala, India. Its users are worldwide.
  - *When was it founded?* 2024.
  - *Is it a team?* No, it's one person.
  - *What does "Kunj" mean?* A grove or bower, a small sheltered place *(confirm)*.
- **Schema:** AboutPage + Person (`name`, `alternateName: "Twilight Abhi"`, `jobTitle: Founder`, `worksFor → #org`, `homeLocation: Kochi`, `sameAs`).

### `/journal/`
- **P:** Kunj Company journal · **S:** Cycler changelog; LMusic changelog; indie developer devlog; building privacy-first apps · **I:** informational
- **Title:** `Journal: notes and changelogs from Kunj Company`
- **Meta:** Release notes, build notes and small essays from Kunj Company: what changed in Cycler, LMusic and Yuyu, what's next, and why it's built the way it is.
- **H1:** Journal
- **Opening:** The journal is where Kunj Company writes down what changed and why. You'll find release notes for Cycler, LMusic and Yuyu, progress on Dotweek, finCrow and Quizzed, and short notes on building private, offline-first software as a one-person studio. The newest posts come first. Each post is dated and tagged by product.
- **FAQ:** none on the index. Each post gets BlogPosting schema, a visible date and a product tag. Give posts how-to titles that match PAA patterns, such as "How to stop Android killing your cycling app with the screen off". That query showed a SERP full of vendor help pages (Specialized, AllTrails, HiiKER), so a useful post from Cycler's author can rank and earns links.

### `/press/`
- **P:** Kunj Company press kit · **S:** Cycler press kit; LMusic screenshots; Kunj Company logo; Abhiram N J bio · **I:** navigational
- **Title:** `Press kit: Kunj Company logos, facts and screenshots`
- **Meta:** Press kit for Kunj Company: the one-line description, a founder bio, product facts, screenshots and logos for Cycler, LMusic and Yuyu, plus a press contact.
- **H1:** Press kit
- **Opening:** Writing about Kunj Company? This page has the one-line description, a short bio of founder Abhiram N J, a facts table for each product (status, platforms, licence, price), approved screenshots and logos, and a direct email address. Everything here is free to use in coverage. No permission is needed.
- **FAQ:** *Can I use the logos?* Yes, in coverage. · *Who do I contact?* The press email. · *Is there a founder photo?* *(confirm)* · *How should I describe the studio?* Use the canonical sentence.
- There's no Kunj logo yet. Ship the page once one exists.

### `/support/`
- **P:** support Kunj Company · **S:** Buy Me a Coffee Kunj Company; donate to open source Android app; Kunj Company newsletter · **I:** transactional (donate or subscribe)
- **Title:** `Support Kunj Company: buy a coffee or get the newsletter`
- **Meta:** Kunj Company's apps are free, with no ads. If they help you, buy Abhiram a coffee or join the newsletter for launches of Dotweek, finCrow and Quizzed.
- **H1:** Support the studio
- **Opening:** Kunj Company's apps have no ads, no accounts and no data sales, so they're funded by people who find them useful. If Cycler, LMusic or Yuyu helps you, you can buy the studio a coffee. You can also join the newsletter to hear when Dotweek, finCrow and Quizzed launch.
- **FAQ:** *Is donating required?* No, the free apps stay usable without it. · *Where does the money go?* Toward building and running the apps. · *How often is the newsletter?* Only when there's something to say *(confirm)*. · *Can I contribute code?* Yes, through the GitHub repos.

### `/contact/`
- **P:** contact Kunj Company · **S:** Cycler support; LMusic bug report; Kunj Company email · **I:** navigational
- **Title:** `Contact Kunj Company`
- **Meta:** How to reach Kunj Company: one email address for support, press and ideas, plus GitHub issues for bugs in Cycler, LMusic and Yuyu. A real person replies.
- **H1:** Contact
- **Opening:** Kunj Company is one person, so every message reaches Abhiram N J directly. For bugs, open an issue on the app's GitHub repository so others can follow the fix. For anything else (support, press, ideas or partnerships), email hellokunjcompany@gmail.com *(confirm)*. Expect a reply within a few days.
- **FAQ:** *Where do I report a bug?* GitHub issues. · *Can I request a feature?* Yes, by email or an issue. · *Is there phone support?* No. · *Press enquiries?* See /press/.

### `/privacy/` and `/terms/`
- **P:** Kunj Company privacy policy / terms · **I:** navigational. Don't target keywords here; just keep them crawlable and linked from the footer.
- **Titles:** `Privacy policy | Kunj Company` · `Terms of use | Kunj Company`
- **Metas:** write one-line factual descriptions once the analytics decision has been made.
- Privacy FAQ (the policy text itself): *Does this site use cookies?* · *Does it use analytics?* · *What do the apps collect?* (link to each app's own data list). Never claim GDPR "compliance".

---

## 3. Comparison and alternative pages (6 at most, in priority order)

Rules for all six: publish a dated "last checked" line; credit competitors fairly; include a "when the other app is the better choice" section; no invented benchmarks; one comparison table.

1. **`/products/cycler/vs-strava/`** targets *Strava alternative without account* / *private Strava alternative*.
   - **SERP:** AlternativeTo dominates (the Strava list plus open-source and fitness-tracker filters, with OpenTracks named best), followed by forum threads (mtbr, singletrackworld "Headwind") and listicles (lilachbullock). Privacy questions like "is Strava safe" surface MIT Tech Review (2018 heatmap), eSafety Australia, Kaspersky and Cycling Weekly.
   - **Angle:** Cycler isn't social. There are no segments, feed or kudos, and nothing is uploaded. Strava is better if you want community and segments.
   - **Difficulty:** high for the head term, medium for the "no account" and "privacy" long-tail.
2. **`/products/cycler/private-cycling-apps-android/`** targets *best private cycling app Android* / *open source bike tracker*.
   - **SERP:** AlternativeTo (FitoTrack, OpenTracks, VMFit), GitHub OpenTracks forks, a privacy-tools guide, and one tchncs Lemmy thread. There's no strong editorial page, which is the gap.
   - **Angle:** an honest roundup of Cycler, OpenTracks, FitoTrack and OsmAnd, with the facts AI answers lack (account needed? network permission? screen-off recording? turn-by-turn?). This is the page most likely to be cited by AI engines.
3. **`/products/cycler/vs-komoot/`** targets *free Komoot alternative turn-by-turn*.
   - **SERP:** AlternativeTo, OsmAnd and CoMaps listings, BikeRadar's guide, and Komoot's paid-region model (from App Store and road.cc).
   - **Angle:** route and loop planning plus turn-by-turn with no region purchase. Only build this if Cycler's map coverage is truly global *(confirm offline maps before claiming)*.
4. **`/products/lmusic/vs-musicolet/`** (or *best ad-free offline music players for Android*) targets *open source Musicolet alternative* / *offline music player no ads*.
   - **SERP:** F-Droid listings (Fossify, Kasette, Local Player, sh.hnet.music), PixelPlayer on GitHub, softwaretestinghelp and androidexperto roundups. Guiding Tech covers lyrics.
   - **Angle:** **Wear OS support and Spaces sounds.** No competitor in the results mentioned Wear OS.
5. **`/products/yuyu/vs-eventbrite/`** targets *free Eventbrite alternative for community events* / *open source event registration with certificates*.
   - **SERP:** AlternativeTo and OpenAlternative lists, Hi.Events (GitHub and Product Hunt), Revel, pretix, gath.io, and Terrier and Hangar for judging. One search's summary said it found **no open-source option with certificate generation**, which is a real gap.
   - **Angle:** one free tool for registration, QR check-in, certificates and judging. Point people to pretix or Hi.Events for paid ticketing.
6. **`/products/quizzed/vs-kahoot/`** (build after launch only) targets *Kahoot alternative no signup* / *join quiz by QR code*.
   - **SERP:** AlternativeTo (Razzia, Pengou, ClassQuiz), Fuiz, a dev.to "no signups" post, the Supabase blog, and Product Hunt launches. It's crowded.
   - **Angle:** lightweight, for live events.

Skip for now: Dotweek vs Sunsama/Todoist (not researched; the SERP is saturated) and finCrow comparisons (the Cashiro, MyFinanceMate and UPI Expense Tracker F-Droid listings rank, but there's no product to compare until launch).

---

## 4. Cannibalisation rules: studio hubs vs product subdomains

**Principle:** the subdomain is the product's home and owns the product head terms (`Cycler app`, `free cycling app Android`, `LMusic music player`, download, install, features, changelog detail). The studio hub owns **"<Product> by Kunj"**, studio context, cross-product principles, and the comparison and category pages.

1. **Canonicals:** every studio page is **self-canonical**. Never point the canonical of a kunj.company hub at the subdomain, or the reverse. They're different pages with different purposes, and a cross-domain canonical on a non-duplicate gets ignored or drops the hub.
2. **No duplicated copy.** A hub has at most about 350 words, with:
   - the answer-first opening;
   - a facts table (status, platforms, licence, data, updated date);
   - one "why I built it" paragraph only the founder can write;
   - how it follows the manifesto;
   - the three latest journal entries.
   Don't paste the subdomain's feature list or FAQ. The FAQ questions above are deliberately short and don't overlap with the subdomain FAQ wording; check against each subdomain before shipping.
3. **Primary CTA links out.** "Get Cycler at cycler.kunj.company →" sits above the fold. The download or APK lives **only** on the subdomain.
4. **Title split:**
   - Hub: `Cycler by Kunj: …`.
   - Subdomain: `Cycler: free, open-source cycling app for Android` (head term first, per the pro-seo-skill rule).
   - Never give both the same title or H1.
5. **Comparisons live on the studio only.** Subdomains link to them ("How Cycler compares with Strava →") and don't publish their own versions.
6. **One entity graph:**
   - The SoftwareApplication node is defined once, on the subdomain (`https://cycler.kunj.company/#app`).
   - The studio hub references it by `@id` inside a WebPage `about`, with only `name`, `url` and `publisher → https://kunj.company/#org` inlined.
   - Every subdomain's Organization node becomes a reference to `https://kunj.company/#org`.
7. **Products without a subdomain** (Dotweek, finCrow and Quizzed today; Yuyu on idliapps.com):
   - The studio page is the full product page, and it may target the head term.
   - When a subdomain launches (dotweek.kunj.company), trim the hub to hub mode and keep its URL. Don't 301 it.
   - Yuyu sits on a different registrable domain, so overlap with it costs less. Still, don't copy its copy.
8. **Monitoring:** in GSC, filter each product name. If a hub outranks its subdomain for a head term like `Cycler app`, strengthen the subdomain (internal links, title). Don't noindex the hub.

---

## 5. Internal linking and anchor text

- **Global nav:** Products · Manifesto · Journal · About · Support. The footer has Press, Contact, Privacy and Terms, plus the canonical sentence.
- **Home:**
  - Link to each product hub with a descriptive anchor, such as "Cycler, a private cycling app", "LMusic, an offline music player" and "Yuyu, for free community events".
  - Link to the manifesto ("why there are no ads or accounts") and to /about/ ("who makes this").
- **Product hub:**
  - Links out to the subdomain (anchors: "Get Cycler", "cycler.kunj.company") and to the source repo ("Cycler source code on GitHub").
  - Links to the related comparison page ("Cycler vs Strava").
  - Links to the manifesto principle it shows ("rides stay on your phone").
  - Links to one sibling (Cycler→LMusic "for music on the ride", Yuyu→Quizzed "for quizzes at your event").
- **Comparison page:** links up to the hub ("Cycler by Kunj") and out to the subdomain. Breadcrumbs: Home › Products › Cycler › Cycler vs Strava.
- **Journal post:** links the product hub on first mention and the subdomain changelog if one exists. Every product hub links the latest 3 posts back, so no post is orphaned.
- **Subdomains → studio:** every subdomain footer says "Made by Kunj Company", linking kunj.company/. Add "More apps from Kunj Company" linking /products/, and "How Cycler compares" linking the comparison page. These are the most valuable links the studio site will have at launch. Add them on day 1.
- **About:** links each product by name, and to GitHub, Peerlist and LinkedIn (`rel="me"`).
- **Anchor rules:**
  - Describe the destination ("offline music player for Android"), never "click here".
  - Vary the anchors. Don't repeat the same exact-match anchor more than about twice site-wide.
  - Use the plain brand "Kunj Company" for links to the home page.
  - Product name plus category for hubs.
  - The domain or "Get <Product>" for subdomains.
- **Breadcrumbs** on every page below the top level, rendered from the same BreadcrumbList JSON-LD.

---

## 6. Off-site checklist (in priority order)

**Week 0–1 (blocking)**
1. Add the apex A record (`@ → 76.76.21.21`) and 301 www to the apex.
2. **Google Search Console** (domain property, so it covers all `*.kunj.company` subdomains) and **Bing Webmaster Tools** (import from GSC). Submit sitemaps and set up IndexNow from CI. Check Bing's AI Performance report monthly.
3. **GitHub org `Kunj-Company`:**
   - bio = the short form, with the URL set to kunj.company;
   - pinned repos for Cycler and LMusic;
   - a profile README with the canonical sentence;
   - a homepage field in each repo pointing to its subdomain.
   This ranks quickly and is a strong `sameAs`.
4. Update every product subdomain: an Organization `@id` reference, the "Made by Kunj Company" footer, and a link to the studio.

**Weeks 1–4**
5. **IzzyOnDroid** for Cycler and LMusic. It's faster than F-Droid and only needs signed APKs on GitHub Releases. Then file **F-Droid** inclusion requests (reproducible builds, no proprietary dependencies). F-Droid listings rank on page 1 for "open source X Android" queries; this was observed for music players and expense trackers.
6. **AlternativeTo:** list Cycler (as an alternative to Strava, OpenTracks and Komoot), LMusic (to Musicolet, Fossify Music and Poweramp) and Yuyu (to Eventbrite, Hi.Events and Luma). AlternativeTo held the #1 spot for almost every "X alternative" query tested, so this is the cheapest top-of-SERP exposure.
7. **OpenAlternative.co** for Yuyu (it ranks for "open source Eventbrite alternative") and for Cycler and LMusic.
8. **Reddit:** be a helpful participant first, and disclose that you're the developer in every post.
   - Cycler: r/fossdroid, r/opensource, r/bikecommuting, r/cycling, r/privacy (only in direct answers to questions).
   - LMusic: r/androidapps, r/WearOS.
   - Yuyu: r/selfhosted.
   Search results surfaced forums rather than Reddit, but AI engines lean on Reddit heavily.
9. **Lemmy and Privacy Guides forum** (discuss.tchncs.de and discuss.privacyguides.net both appeared in SERPs).

**Months 1–3**
10. **Product Hunt:** launch one product at a time (LMusic or Cycler first, Dotweek at its launch) and create the maker profile with the canonical bio. A Show HN for Cycler or Yuyu, with an honest, technical post.
11. **Peerlist and LinkedIn:** update Abhiram's profiles to "Founder, Kunj Company" with a link. Indie Hackers product pages.
12. **Get listed in "awesome" lists** (awesome-selfhosted for Yuyu, awesome-android-apps), and MCP directories (mcp.so, mcpservers.org) for Dotweek's MCP server when it ships.

**Later (gated)**
13. **Wikidata:** wait until there are at least 2 independent sources (a press article, an F-Droid listing, a Product Hunt page, or a review). Then create items for Kunj Company (instance of: software studio; founder; inception 2024; country India; official website) and for Cycler and LMusic (instance of: mobile app; developer; license; source repository). Too early, and it gets deleted.
14. Reach out to privacy and FOSS blogs (itsfoss and Android Police "open source apps" roundups) and cycling sites once Cycler is on Play or F-Droid.

**Measure:** at 8 and 16 weeks, look at the GSC queries per page, check which anchors subdomains send, and ask ChatGPT, Perplexity and Gemini "who makes Cycler" and "what is Kunj Company". Record whether each answer uses the canonical sentence.
