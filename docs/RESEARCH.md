# kunj.company: research notes (2026-12-03)

Collected from the product repos, the Kunj handbook (`kunj-docs`), the Instagram research (`kunj-ig-agent`) and past Claude sessions. These notes need the founder's confirmation before any of it goes on the site.

## Company
- **Name:** Kunj Company. GitHub org `Kunj-Company`. The signing cert reads `O=Kunj Company`.
- **Domain:** kunj.company, registered and on DNS at Porkbun.
  - The apex has **no A record**, so the domain is down. Add `A @ → 76.76.21.21` (Vercel) at launch.
  - `www` is a CNAME to Vercel.
- **Wording used today:** "made by Abhiram N J and published by Kunj Company".
- **Legal:** no registered entity found. The Cycler terms say governing law is India, courts in Kerala.
- **Founder:** Abhiram N J (Twilight Abhi). Solo, based in Kerala.
- **Contact today:** hellokunjcompany@gmail.com. Dotweek lists abhiramnj@gmail.com instead.
- **Mission (founder's words):** "a product studio which makes products for calmer life … really inexpensive compared to what the industry actually offers, and … more humane."
- **Handbook line:** "Kunj Company publishes small, privacy-first software."
- **Instagram direction:** "an engineer-designer's notebook on living and working at a human pace". The palette is off-white #F4F1EA, near-black and one orange accent. It hasn't been finalised.

## Principles shared by the products
No account, no ads and no data sales. Local-first or offline-first. Mostly open source: apps are MIT, sites are AGPL. A plain list of everything that leaves the device. Free or cheap, with donations through Buy Me a Coffee. Calm voice: plain words, short sentences, never claim more than the code does.

## Products
| Product | What it is | Price | Status | Site |
|---|---|---|---|---|
| **Cycler** | Cycling app for Android. Records with the screen off; plans routes and loops; your rides stay on your phone | Free (donations) | Live, v0.1.13 APK. Play closed test since 2026-11-27 | cycler.kunj.company |
| **LMusic** | Offline-first music player for Android 13+ and Wear OS, with EQ, lyrics, tag editor, stats, and a "Spaces" mode for lofi, focus and sleep | Free, MIT | Live, v1.5.3 APK (the site still says 1.5.1) | lmusic.kunj.company |
| **Dotweek** | Calm, black-and-white planner. Three tasks chosen each night, a weekly review, the week as 336 half-hours. Has an MCP server. "Plan tonight. Win tomorrow." | Free in beta. Draft price $4/mo, $36/yr; Teams $6/member/mo (**unconfirmed**) | Beta. Web at tasks.abhiramnj.com, Android 0.3.3 APK | dotweek.kunj.company (built, not deployed) |
| **Halfsie** | Invite-only bill splitting with UPI settle-up and receipt scanning. Companion to finCrow | none stated | v0.9.0 beta, not yet tested on a device | none |
| finCrow (?) | Offline money tracker that reads bank SMS (India) | none stated | v1.2.0 APK. Under a personal repo, no Kunj branding | none |
| Yuyu (?) | Self-hosted platform for free community events | Free | Live at yuyu.idliapps.com, credited to IdliStack/T4GC. Its mobile repos sit in the Kunj org | none |
| Lo-Fi Art Tool (?) | Browser tool that turns images and noise into lo-fi art. No AI, no server | none | Built, not deployed. Personal repo | none |
| Quizzed / cloud9 (?) | Kahoot-style event quiz | ₹999 / 2,499 / 5,999 per event | Used at CCD Kochi. Unclear if it is Kunj | none |

## Brand assets that exist
- **Kunj:** no logo. The current placeholder uses Poppins, a "落ち着いて (Be calm)" loader and "Kunj (smôl) Company".
- **Dotweek:**
  - Strictly monochrome.
  - Fonts: Space Grotesk, Inter, JetBrains Mono.
  - Logo is a dot mark.
  - 336-dot field.
  - Assets in `dot-week/site/public`.
- **LMusic:**
  - Yuyu ink-and-paper system: Bricolage Grotesque and Figtree; Ember #C2410C.
  - The real icon is an "L" with an Ember dot (vector only).
  - The site still uses PixelPlayer's old logo and screenshots, which need replacing.
- **Cycler:**
  - Bricolage Grotesque and Hanken Grotesk.
  - Colours: paper #ECEEE8, blue #2563EB, red #E5484D, yellow #F4C20D.
  - Assets in `cycler-landing-page/img`; promo videos in `cycler-videos`.

## SEO / AEO / GEO, December 2026 (summary)
- **Framework:** Astro, built as static pages, on Vercel.
- **Reuse the LMusic site's SEO setup:**
  - `site.ts` as the single source of truth.
  - One `@graph` of JSON-LD with stable `@id`s.
  - Markdown copies of each page, OG images generated at build time, IndexNow.
  - A build check that validates titles, canonicals and JSON-LD.
- **One studio entity:**
  - `https://kunj.company/#org` holds Organization, founder (Person) and sameAs.
  - Each app's SoftwareApplication block sets `publisher → #org`.
  - Update the product sites to point at this entity.
- **SoftwareApplication** is still eligible for rich results.
  - Don't copy App Store or Play ratings into the schema; that breaks Google's policy.
  - FAQ and HowTo rich results are effectively gone. Keep that markup only where the content really is a FAQ or how-to.
- **robots.txt:** allow the search and user-fetch bots: OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Bingbot, Googlebot, Applebot. Training bots are a policy choice.
- **llms.txt** costs nothing but shows little evidence of being used. Google ignores it.
- **Content:**
  - Open each page with a 1–2 sentence direct answer, then a facts table: price, platforms, data collected, updated date.
  - Pages: manifesto, one transparent pricing page, changelogs, honest comparison pages, and a founder About page with a Person schema.
- **Register with Google Search Console and Bing Webmaster Tools.** Bing has an AI Performance report.
- **Get mentioned elsewhere:** Product Hunt, Reddit, indie blogs. Add Wikidata later, once independent sources exist.
- **Reference sites:** Rogue Amoeba, Panic, Cultured Code, sindresorhus.com/apps, Iconfactory, Plausible, once.com, Light Phone.

## Housekeeping found along the way
- A dot-week session transcript (ef3d8f21) contains a Resend API key and a Google client secret in plain text. **Rotate both.**
- The current `index.html` refers to "Kunju Company" and kunjucompany.com, which are stale.
