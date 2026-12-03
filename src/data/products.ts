/**
 * Every product Kunj Company shows. Order = display order.
 * Facts only: nothing here may claim more than the product does.
 * Source of truth for facts: docs/PRODUCT-FACTS.md (checked 4 December 2026).
 * No prices are shown on this site (each product has its own pricing).
 */
export type Status = 'live' | 'beta' | 'upcoming';

export interface QA { q: string; a: string }
export interface Shot { src: string; alt: string; width: number; height: number; caption?: string }
export interface Link { label: string; href: string }

export interface Product {
  slug: string;
  name: string;
  status: Status;
  /** Short category noun, e.g. "Cycling app". */
  category: string;
  /** One line, shown on cards. */
  tagline: string;
  /** 40–60 word answer-first definition: "X is a … that …". */
  answer: string;
  platforms: string[];
  /** schema.org operatingSystem */
  os: string;
  /** schema.org applicationCategory */
  appCategory: string;
  openSource: boolean;
  licence?: string;
  /** "Free" or "To be announced". Never an amount. */
  cost: string;
  /** The product's own website, if it resolves today. */
  site?: string;
  /** Working public URLs only (used for schema sameAs and llms.txt). */
  links: Link[];
  features: string[];
  /** "What leaves your device": plain statements, most important first. */
  privacy: string[];
  audience: string;
  /** Short line about who makes it (credit wording). */
  credit: string;
  color: string;
  icon?: string;
  /** Alt text for the icon. */
  iconAlt?: string;
  shots: Shot[];
  faqs: QA[];
  seo: { title: string; description: string; keywords: string[] };
  released?: string;
  updated: string;

  /* ---- Hub page fields (optional so other consumers are unaffected) ---- */
  /** Page H1 (differs from the product subdomain's H1). */
  h1?: string;
  /** Current version, shown in the facts table. */
  version?: string;
  madeBy?: string;
  publishedBy?: string;
  /** "No", "Yes", or a short qualified answer. */
  account?: string;
  /** Short answer for the comparison table. */
  dataLives?: string;
  /** Primary call to action (the product's own working site or download). */
  cta?: Link;
  /** Secondary call to action. */
  cta2?: Link;
  /** Shown in the facts table "Website" row. */
  website?: Link;
  /** Shown in the facts table "Source code" row. */
  source?: Link & { note?: string };
  /** One or two paragraphs in the studio's own words (not copied from the subdomain). */
  story?: string[];
  /** Plain-language credits, including upstream projects. */
  credits?: string[];
  /** One sibling product to suggest, with an anchor phrase. */
  sibling?: { slug: string; text: string };
  /** Short label for the products index table. */
  shortPlatforms?: string;
}

export const products: Product[] = [
  {
    slug: 'cycler',
    name: 'Cycler',
    status: 'live',
    category: 'Cycling app',
    tagline: 'A private cycling app for Android. Every ride stays on your phone.',
    answer:
      'Cycler is a free, open-source cycling app for Android, made by Abhiram N J and published by Kunj Company. It records rides with the screen off, plans A-to-B routes and round-trip loops, and guides you turn by turn. There is no account and no ads, and every ride stays on your phone.',
    h1: 'Cycler: the cycling app that keeps your rides on your phone',
    platforms: ['Android 8.0+'],
    shortPlatforms: 'Android',
    os: 'Android 8.0+',
    appCategory: 'SportsApplication',
    openSource: true,
    licence: 'MIT',
    cost: 'Free',
    version: '0.1.13 (pre-release, 27 November 2026)',
    site: 'https://cycler.kunj.company',
    links: [
      { label: 'Website', href: 'https://cycler.kunj.company' },
      { label: 'Download (GitHub releases)', href: 'https://github.com/Kunj-Company/cycler/releases' },
      { label: 'Source code', href: 'https://github.com/Kunj-Company/cycler' },
    ],
    cta: { label: 'Get Cycler at cycler.kunj.company', href: 'https://cycler.kunj.company' },
    cta2: { label: 'Cycler source code on GitHub', href: 'https://github.com/Kunj-Company/cycler' },
    website: { label: 'cycler.kunj.company', href: 'https://cycler.kunj.company' },
    source: { label: 'github.com/Kunj-Company/cycler', href: 'https://github.com/Kunj-Company/cycler' },
    madeBy: 'Abhiram N J, Kerala, India',
    publishedBy: 'Kunj Company',
    account: 'No',
    dataLives: 'On your phone',
    features: [
      'Keeps recording with the screen locked: distance, speed, moving time, climb, auto-pause and laps',
      'Interval workouts with spoken prompts, and a big-number screen you can read mid-ride',
      'Plans A-to-B routes and round-trip loops from 5 to 200 km, or imports a GPX file',
      'Turn cues while you follow a route, with a vibration if you drift off it',
      'A rides feed with photos, notes and tags, private segments and records, and weekly, monthly and yearly charts',
      'Several bikes with odometers and maintenance reminders',
      'Offline maps, home-screen widgets, Health Connect (read-only), FIT/TCX/GPX export and zip backups',
    ],
    privacy: [
      'Rides, routes, GPS tracks, photos, notes and health data stay on the phone. Kunj Company never receives them.',
      'Map tiles (OpenFreeMap, CyclOSM), weather (Open-Meteo), routing (BRouter), place search (Photon) and traffic signals (Overpass) come from free community services, which see the request but not your ride history.',
      'Since version 0.1.13, Cycler sends anonymous weekly usage stats (app version, counts, total distance and roughly 10 km area squares) to a Cycler-run server. It never sends exact locations, routes, device IDs or IP addresses. This is on by default and you can turn it off in Settings → Privacy.',
    ],
    audience:
      'Cyclists who want to record and plan rides without an account, a subscription or ads: commuters, weekend riders and anyone who would rather not post every ride to a social feed. Maps and routing work worldwide, and the app is made in Kerala.',
    story: [
      'Most cycling apps begin with an account and end with a feed. Cycler starts at the other end: a ride belongs to the rider, so it is recorded and kept on the phone, and nothing needs a sign-up or a signal to work.',
      'It is still young. Releases on GitHub are marked pre-release, and a closed test on Google Play is under way. Every feature is free, and there is nothing to unlock.',
    ],
    credits: [
      'Designed and built by Abhiram N J; published by Kunj Company.',
      'The app is MIT-licensed. The website source is AGPL.',
      'Maps, weather, routing and search rely on OpenStreetMap-based community services: OpenFreeMap, CyclOSM, Open-Meteo, BRouter, Photon and Overpass.',
    ],
    credit: 'Made by Abhiram N J, published by Kunj Company.',
    color: '#2563eb',
    icon: '/products/cycler/icon.png',
    iconAlt: 'Cycler app icon: a white cyclist on a blue rounded square',
    shots: [
      { src: '/products/cycler/screen-1.webp', width: 1200, height: 643, alt: 'Four Cycler screens: starting a ride, recording, the big-number view and turn cues', caption: 'Recording and following a route' },
      { src: '/products/cycler/screen-2.webp', width: 1200, height: 643, alt: 'Cycler planning an A-to-B route and a loop, the rides feed and the details of one ride', caption: 'Planning routes and loops, and the rides feed' },
      { src: '/products/cycler/screen-3.webp', width: 1200, height: 643, alt: 'Cycler activity chart, bike care list, a share card and the settings screen', caption: 'Charts, bike care, share cards and settings' },
    ],
    sibling: { slug: 'lmusic', text: 'LMusic, for your own music on the ride' },
    faqs: [
      { q: 'Is Cycler free?', a: 'Yes. Every feature is free, there are no ads and there is nothing to unlock. Development is supported by optional donations, and the app is open source under the MIT licence.' },
      { q: 'Do I need an account to use Cycler?', a: 'No. You install it and ride. There is no sign-up, no login and no profile.' },
      { q: 'Does Cycler keep recording with the screen off?', a: 'Yes. It is built to record with the screen locked and works without an internet connection. Some phone makers add aggressive battery savers; if a ride ever stops early, let Cycler run unrestricted in your battery settings.' },
      { q: 'Where are my rides stored?', a: 'On your phone. Rides, routes, GPS tracks and photos are not uploaded to any Kunj Company server. You can back them up as a zip file or export rides as FIT, TCX or GPX.' },
      { q: 'Does Cycler send any data at all?', a: 'Only what the features need: map tiles, weather, routing, place search and traffic-signal lookups go to free community services. Anonymous weekly usage stats are on by default and never include exact locations, routes, device IDs or IP addresses; turn them off in Settings → Privacy.' },
      { q: 'Does it have turn-by-turn directions?', a: 'Yes, when you follow a planned route, a loop or an imported GPX file. You get turn cues and a vibration when you go off route.' },
      { q: 'Is there an iPhone version?', a: 'Not yet. Cycler runs on Android 8.0 and newer. An iPhone version needs a paid Apple developer licence and may follow if donations cover it.' },
    ],
    seo: {
      title: 'Cycler by Kunj Company: private Android cycling app',
      description:
        'Cycler is a free, open-source Android cycling app by Kunj Company. It records with the screen off, plans routes and loops, and keeps every ride on your phone.',
      keywords: ['Cycler by Kunj Company', 'private cycling app for Android', 'cycling app no account', 'open source bike tracker Android', 'cycling app that records with screen off', 'loop route planner Android'],
    },
    released: '2026-11',
    updated: '2026-12-04',
  },
  {
    slug: 'lmusic',
    name: 'LMusic',
    status: 'live',
    category: 'Music player',
    tagline: 'The music player that plays your music first.',
    answer:
      'LMusic is a free, open-source music player for Android 13 and newer, with a standalone Wear OS app, published by Kunj Company. It plays the music files on your phone first and adds an equalizer, synced lyrics, a tag editor and lifetime listening stats. Streaming from online sources is optional, only when you ask.',
    h1: 'LMusic: an offline-first music player for your own files',
    platforms: ['Android 13+', 'Wear OS 2+'],
    shortPlatforms: 'Android, Wear OS',
    os: 'Android 13+, Wear OS 2+',
    appCategory: 'MultimediaApplication',
    openSource: true,
    licence: 'MIT',
    cost: 'Free',
    version: '1.5.3 (3 December 2026)',
    // The website https://lmusic.kunj.company is built and deployed on Vercel but had no DNS record on
    // 4 December 2026. Add `site` and a Website link back once it resolves.
    links: [
      { label: 'Download (GitHub releases)', href: 'https://github.com/Kunj-Company/LMusic-player/releases/latest' },
      { label: 'Source code', href: 'https://github.com/Kunj-Company/LMusic-player' },
    ],
    cta: { label: 'Download LMusic from GitHub', href: 'https://github.com/Kunj-Company/LMusic-player/releases/latest' },
    cta2: { label: 'LMusic source code', href: 'https://github.com/Kunj-Company/LMusic-player' },
    website: { label: 'Releases on GitHub (website coming soon)', href: 'https://github.com/Kunj-Company/LMusic-player/releases/latest' },
    source: { label: 'github.com/Kunj-Company/LMusic-player', href: 'https://github.com/Kunj-Company/LMusic-player' },
    madeBy: 'Abhiram N J, building on PixelPlayer',
    publishedBy: 'Kunj Company',
    account: 'No',
    dataLives: 'On your phone',
    features: [
      'Plays the songs already on your phone, with no library to upload or sync',
      'An equalizer with simple, graphic and parametric modes and a separate profile for each output',
      'Synced lyrics, and a tag editor that writes into the file itself',
      'Lifetime listening stats: top songs and artists, skip rate, streaks and recaps',
      'Spaces: an on-device lofi generator, a focus timer, a sleep space and ambient sound',
      'A standalone Wear OS app with offline playlists and phone-to-watch hand-off',
      'Widgets, Android Auto and Chromecast; optional streaming from online sources',
    ],
    privacy: [
      'Nothing is sent to the people who make LMusic. There is no LMusic server, no account, no analytics and no ads.',
      'The songs on your phone are never uploaded to play them.',
      'It goes online only for features you use: synced lyrics (LRCLIB), tag autofill (MusicBrainz and Cover Art Archive), a weekly update check (GitHub), screensaver weather (Open-Meteo), streaming sources you switch on, lofi radio, your own media server, AI features if you add your own API key, and bug reports you choose to send.',
    ],
    audience:
      'Android listeners who keep their own music library and want a player with real depth: equalizer, tags, lyrics and stats. Also Wear OS owners who want music on the watch without carrying the phone.',
    story: [
      'Streaming apps treat the music already on your phone as an afterthought. LMusic turns that around: your files come first and play instantly offline, and online sources appear only when you ask for them.',
      'It is an open-source project that builds openly on PixelPlayer, and it is released through GitHub, where every version and its notes are public.',
    ],
    credits: [
      'Built by Abhiram N J ("Twilight Abhi"); published by Kunj Company.',
      'LMusic is based on PixelPlayer, an open-source MIT-licensed Android music player by Theo Vilardo and the PixelPlayer contributors. LMusic keeps that licence and credit.',
      'The MIT licence also credits Shaan Shoukath (Nobody Listens).',
    ],
    credit: 'Built by Abhiram N J on PixelPlayer (MIT), published by Kunj Company.',
    color: '#c2410c',
    icon: '/products/lmusic/icon.svg',
    iconAlt: 'LMusic app icon: a white bold L with an orange dot on near-black',
    shots: [],
    sibling: { slug: 'cycler', text: 'Cycler, a private cycling app to ride with' },
    faqs: [
      { q: 'Is LMusic free?', a: 'Yes. It is free and open source under the MIT licence, with no ads and no account.' },
      { q: 'Which devices does LMusic support?', a: 'Phones and tablets on Android 13 or newer, plus a standalone app for Wear OS watches that can hold offline playlists.' },
      { q: 'Does LMusic stream music?', a: 'It is offline-first: it plays the files on your phone. If you want, you can also search, stream and download from online sources, but those sources are only contacted when you pick them.' },
      { q: 'Does it show synced lyrics?', a: 'Yes. Time-synced lyrics are fetched from LRCLIB when you open lyrics for a song.' },
      { q: 'Can I edit song tags?', a: 'Yes. The tag editor writes changes into the audio file and can fill details offline or from MusicBrainz.' },
      { q: 'What are Spaces in LMusic?', a: 'Calm modes built into the player: an on-device lofi generator, a focus timer, a sleep space and ambient sounds.' },
      { q: 'Is LMusic based on PixelPlayer?', a: 'Yes. LMusic is built on PixelPlayer, an MIT-licensed open-source player by Theo Vilardo and contributors, and adds its own equalizer, stats, Spaces, Wear OS app and more.' },
    ],
    seo: {
      title: 'LMusic by Kunj Company: offline Android music player',
      description:
        'LMusic is a free, open-source music player for Android 13+ and Wear OS by Kunj Company, with EQ, synced lyrics, a tag editor, listening stats and calm Spaces.',
      keywords: ['LMusic by Kunj Company', 'offline music player for Android', 'ad-free offline music player Android', 'open source music player Wear OS', 'music player with synced lyrics', 'music player with equalizer and tag editor'],
    },
    released: '2026-10',
    updated: '2026-12-04',
  },
  {
    slug: 'yuyu',
    name: 'Yuyu',
    status: 'live',
    category: 'Event platform',
    tagline: 'Your whole event, in one place. Free to organise, free to attend.',
    answer:
      'Yuyu is a free platform for running free community events, built by Abhiram N J. It covers the whole event: an event page, registration and waitlists, QR tickets, offline check-in at the door, a live programme, then feedback and certificates. The web platform is hosted on IdliStack, and Kunj Company publishes its Android and iOS apps.',
    h1: 'Yuyu: run free community events, start to finish',
    platforms: ['Web', 'Android 8.0+', 'iOS 18+'],
    shortPlatforms: 'Web, Android, iOS',
    os: 'Web, Android 8.0+, iOS 18+',
    appCategory: 'BusinessApplication',
    openSource: false,
    cost: 'Free',
    site: 'https://yuyu.idliapps.com',
    links: [
      { label: 'Website', href: 'https://yuyu.idliapps.com' },
      { label: 'Android app (GitHub)', href: 'https://github.com/Kunj-Company/yuyu-android' },
      { label: 'iOS app (GitHub)', href: 'https://github.com/Kunj-Company/yuyu-ios' },
    ],
    cta: { label: 'Open Yuyu at yuyu.idliapps.com', href: 'https://yuyu.idliapps.com' },
    cta2: { label: 'Yuyu Android app on GitHub', href: 'https://github.com/Kunj-Company/yuyu-android' },
    website: { label: 'yuyu.idliapps.com', href: 'https://yuyu.idliapps.com' },
    source: { label: 'github.com/twilighty-abhi/yuyu', href: 'https://github.com/twilighty-abhi/yuyu', note: 'Public, but with no licence, so it is not open source' },
    madeBy: 'Abhiram N J, engineer at Tech4Good Community',
    publishedBy: 'Web platform hosted on IdliStack; mobile apps published by Kunj Company',
    account: 'Optional for guests',
    dataLives: 'On the server that hosts the event',
    features: [
      'An event page in the organiser’s colours with cover, schedule, speakers, venue and FAQ',
      'Registration forms with capacity limits, waitlists and approvals',
      'QR tickets and offline check-in at the door, with PIN-locked door stations and badge printing',
      'A programme with parallel tracks and live delay updates',
      'Feedback forms, attendee certificates and a post-event report',
      'Hackathon tools: team registration, project submissions and rubric judging',
      'Recurring series, co-organisers and roles, webhooks and an API',
    ],
    privacy: [
      'Event data lives on the server running Yuyu, not with Kunj Company. The public copy at yuyu.idliapps.com runs on IdliStack.',
      'Guests can register with just a name and email address; accounts are optional.',
      'There are no ad trackers, and private ticket and invite links are stripped before any analytics.',
      'There are no payments at all, so no card details are ever collected.',
    ],
    audience:
      'Clubs, meetups, campus groups and volunteer teams that run free events, from a monthly meetup to a weekend hackathon, and want one tool from the invite to the thank-you note.',
    story: [
      'Yuyu grew out of work at the T4GC Summit, where its maker helped build RForum. It aims to make free events easier to organise without turning every gathering into a transaction, and because every event on it is free, it never has to become a checkout page.',
      'Yuyu is a collaboration. Abhiram N J builds it, the web platform is hosted on IdliStack, digital infrastructure from the Tech4Good Community, and Kunj Company publishes the Android and iOS apps.',
    ],
    credits: [
      'Built by Abhiram N J, an engineer at Tech4Good Community and one of the many people behind IdliStack.',
      'The web platform is hosted on IdliStack (Tech4Good Community).',
      'The native Android and iOS apps are published by Kunj Company.',
      'Yuyu has no licence yet. Its source code is public on GitHub, but it is not open source.',
    ],
    credit: 'Built by Abhiram N J. The web platform is hosted on IdliStack (Tech4Good Community); the mobile apps are published by Kunj Company.',
    color: '#e8930c',
    icon: '/products/yuyu/icon.svg',
    iconAlt: 'Yuyu app icon: marigold dots forming a Y on a dark rounded square',
    shots: [
      { src: '/products/yuyu/screen-1.webp', width: 1200, height: 1095, alt: 'Yuyu Discover page listing upcoming free community events (demo data)', caption: 'Discover upcoming events' },
      { src: '/products/yuyu/screen-2.webp', width: 480, height: 1025, alt: 'A Yuyu ticket page on a phone with event details and a QR code (demo data)', caption: 'A guest’s QR ticket' },
      { src: '/products/yuyu/screen-3.webp', width: 1008, height: 998, alt: 'Yuyu check-in desk with a QR scanner and attendee search (demo data)', caption: 'Check-in at the door' },
    ],
    sibling: { slug: 'quizzed', text: 'Quizzed, for live quizzes at your event' },
    faqs: [
      { q: 'Is Yuyu free?', a: 'Yes, to organise and to attend. There are no tickets for sale, no payments and no fees.' },
      { q: 'Can Yuyu sell paid tickets?', a: 'No. Yuyu is built only for free events. If you need to sell tickets, use a ticketing platform such as Eventbrite instead.' },
      { q: 'Do attendees need an account?', a: 'No. Guests can register with a name and email address. Accounts are optional.' },
      { q: 'Can Yuyu run a hackathon?', a: 'Yes. It handles team registration, project submissions and rubric-based judging alongside the usual sign-ups and check-in.' },
      { q: 'Can attendees get certificates?', a: 'Yes. After the event Yuyu can collect feedback, issue certificates and produce a short report for the organisers.' },
      { q: 'Is Yuyu open source?', a: 'No. The code is public on GitHub, but it has no licence yet, so it is not open source and should not be redistributed as such.' },
      { q: 'Who makes Yuyu?', a: 'Abhiram N J builds it. The web platform is hosted on IdliStack from the Tech4Good Community, and the Android and iOS apps are published by Kunj Company.' },
    ],
    seo: {
      title: 'Yuyu: free event platform for communities',
      description:
        'Yuyu runs free community events end to end: registration, QR tickets, door check-in, certificates and hackathon judging, with Android and iOS apps.',
      keywords: ['Yuyu event platform', 'free event management for communities', 'free event registration with QR tickets', 'event check-in app', 'event certificate generator', 'hackathon judging software free'],
    },
    released: '2026-10',
    updated: '2026-12-04',
  },
  {
    slug: 'dotweek',
    name: 'Dotweek',
    status: 'upcoming',
    category: 'Weekly planner',
    tagline: 'Plan tonight. Win tomorrow. A calm, black-and-white weekly planner.',
    answer:
      'Dotweek is a calm, monochrome weekly planner coming soon from Kunj Company. Each night you choose three tasks for tomorrow, each week you review what happened, and the week is shown as 336 half-hours instead of an endless list. It works offline on the web and Android and syncs through a Dotweek account.',
    h1: 'Dotweek: plan tonight, win tomorrow',
    platforms: ['Web', 'Android 10+', 'iOS (planned)'],
    shortPlatforms: 'Web, Android',
    os: 'Web, Android 10+',
    appCategory: 'BusinessApplication',
    openSource: false,
    cost: 'To be announced',
    links: [],
    madeBy: 'Abhiram N J',
    publishedBy: 'Kunj Company',
    account: 'Yes',
    dataLives: 'On your device, synced to Dotweek’s cloud',
    features: [
      'A nightly plan: choose three “primaries” for tomorrow',
      'A guided weekly review in four steps (Clear, Current, Creative, Commit) with an honest count of every task you pushed later',
      '11 planning methods built in, including GTD, Ivy Lee, 1-3-5, Eisenhower, Pomodoro, Kanban and OKRs',
      'Natural-language quick add, for example “Call the landlord fri 5pm @calls p2 ~15m”',
      'A focus timer, habits, goals and insights',
      'A remote MCP server, so AI assistants such as Claude can plan with you',
      'Teams: organisations, shared projects and assigned tasks, while your personal plan stays private',
    ],
    privacy: [
      'Unlike most Kunj Company apps, Dotweek uses an account: it stores your email, display name and what you write (tasks, notes, reviews), plus optional passkeys, push tokens, a device identifier and the app version.',
      'Tasks are saved on your device first and sync to Dotweek’s servers on Cloudflare when a connection is available. Email goes through Resend; sign-in and push use Google and Apple.',
      'An optional weekly recap is sent to Anthropic’s Claude API only if you switch it on; it is off by default.',
      'It may use analytics and crash reporting, never your task content. Your data is never sold or used to train AI models, and your personal workspace is visible only to you.',
    ],
    audience:
      'People who plan their week on purpose, fans of GTD or time-blocking, who want a quiet, black-and-white planner instead of a list with no bottom. Small teams can share projects without exposing anyone’s personal plan.',
    story: [
      'A to-do list has no bottom; a week does. Dotweek is built around that limit: a short list each night, a review each week, and a slip count that notices when “tomorrow” keeps moving.',
      'Dotweek is in development and not yet publicly launched. Pricing will be announced at launch.',
    ],
    credits: ['Designed and built by Abhiram N J; to be published by Kunj Company.'],
    credit: 'Made by Abhiram N J, published by Kunj Company.',
    color: '#3a3a3c',
    icon: '/products/dotweek/icon.svg',
    iconAlt: 'Dotweek icon: a white dot in a ring of faint dots on black',
    shots: [
      { src: '/products/dotweek/screen-1.webp', width: 720, height: 1440, alt: 'Dotweek More screen in light mode with plan tomorrow, weekly review, shutdown and methods', caption: 'Light mode' },
      { src: '/products/dotweek/screen-2.webp', width: 720, height: 1440, alt: 'Dotweek More screen in dark mode', caption: 'Dark mode' },
      { src: '/products/dotweek/screen-3.webp', width: 720, height: 1440, alt: 'Dotweek inbox in dark mode with one task waiting to be processed', caption: 'The inbox' },
    ],
    sibling: { slug: 'fincrow', text: 'finCrow, a private money tracker' },
    faqs: [
      { q: 'What is Dotweek?', a: 'A weekly planner built around three tasks chosen each night and a guided review each week. It shows your week as 336 half-hours rather than an endless list.' },
      { q: 'When does Dotweek launch?', a: 'There is no public date yet. Join the newsletter on the support page to hear when it opens.' },
      { q: 'Which platforms will it run on?', a: 'The web, which also works offline and on iPhone through Safari’s Add to Home Screen, and Android 10 or newer. A native iPhone app is planned.' },
      { q: 'Do I need an account for Dotweek?', a: 'Yes. Unlike most Kunj Company apps, Dotweek syncs between devices, so it needs an account with email, Google or Apple sign-in.' },
      { q: 'What happens to my data?', a: 'It is stored on your device and synced to Dotweek’s servers on Cloudflare. It is never sold or used to train AI models, and an optional AI weekly recap stays off unless you turn it on.' },
      { q: 'What does the MCP server do?', a: 'It lets AI assistants that support the Model Context Protocol, such as Claude, read and update your Dotweek plan when you connect them.' },
      { q: 'How much will Dotweek cost?', a: 'Pricing has not been announced yet.' },
    ],
    seo: {
      title: 'Dotweek: a calm weekly planner, coming soon',
      description:
        'Dotweek is a calm, monochrome weekly planner from Kunj Company. Pick three tasks each night, review your week, and plan in 336 half-hours. Web and Android.',
      keywords: ['Dotweek planner', 'calm weekly planner app', 'minimalist weekly planner', '3 most important tasks app', 'weekly review app', 'planner with MCP server'],
    },
    updated: '2026-12-04',
  },
  {
    slug: 'fincrow',
    name: 'finCrow',
    status: 'upcoming',
    category: 'Money tracker',
    tagline: 'An offline money tracker that turns bank SMS into drafts you approve.',
    answer:
      'finCrow is an offline money tracker for Android, coming soon from Kunj Company. It reads Indian bank, card and UPI SMS on your phone and turns each one into a draft transaction you approve, edit or reject. Budgets, a safe-to-spend figure and monthly reports follow, with no account, no cloud and no ads.',
    h1: 'finCrow: your bank SMS, turned into a private money log',
    platforms: ['Android 10+'],
    shortPlatforms: 'Android',
    os: 'Android 10+',
    appCategory: 'FinanceApplication',
    openSource: false,
    cost: 'To be announced',
    links: [],
    madeBy: 'Abhiram N J',
    publishedBy: 'Kunj Company',
    account: 'No',
    dataLives: 'On your phone',
    features: [
      'Bank SMS become drafts in an inbox; approve, edit or reject each one, even from the notification',
      'A rule parser for more than 55 Indian bank, card and UPI senders, and you can teach it new formats',
      'On-device learning for spotting transactions and choosing categories',
      'Receipt scanning with on-device text recognition',
      '“Safe to spend today”, a 30-day forecast and credit-card billing cycles',
      'Splits with friends and UPI settle-up',
      'Budgets, goals, a monthly report, a year in review, widgets and a biometric lock',
    ],
    privacy: [
      'Parsing, categorising, learning, receipt reading and reports all run on the phone. Messages are never uploaded.',
      'There is no account, no cloud, no analytics and no ads. The only network connection is a one-time download of a small ML Kit text model.',
      'Android cloud backup is switched off on purpose. Backups are local files (JSON, optionally AES-256-GCM encrypted, or CSV), and receipt photos are deleted after 7 days and never backed up.',
    ],
    audience:
      'People in India who pay by UPI and cards and want automatic expense tracking from their bank SMS, without linking a bank account or handing their financial data to an app.',
    story: [
      'Many automatic expense trackers ask for a bank login or send your messages to a server. finCrow reads the SMS your bank already sends, on the phone, and asks before anything enters your ledger.',
      'finCrow is in development and not yet publicly launched. Pricing will be announced at launch.',
    ],
    credits: ['Designed and built by Abhiram N J; to be published by Kunj Company. The crow-and-coin icon is original.'],
    credit: 'Made by Abhiram N J, published by Kunj Company.',
    color: '#9a3412',
    icon: '/products/fincrow/icon.svg',
    iconAlt: 'finCrow app icon: a black crow holding a coin on burnt orange',
    shots: [
      { src: '/products/fincrow/screen-1.webp', width: 720, height: 1561, alt: 'finCrow home screen: net balance, transactions to review, safe to spend today and upcoming payments (demo data)', caption: 'Home and safe to spend' },
      { src: '/products/fincrow/screen-2.webp', width: 720, height: 1561, alt: 'finCrow inbox with transactions read from bank SMS, each with approve and reject buttons (demo data)', caption: 'Drafts from bank SMS' },
      { src: '/products/fincrow/screen-3.webp', width: 720, height: 1561, alt: 'finCrow insights: income, spending, savings rate and cash flow for the month (demo data)', caption: 'Monthly insights' },
    ],
    sibling: { slug: 'dotweek', text: 'Dotweek, a calm weekly planner' },
    faqs: [
      { q: 'Does finCrow upload my SMS?', a: 'No. Messages are read and parsed on the phone. finCrow has no cloud and no server for your data.' },
      { q: 'Does it add transactions automatically?', a: 'It drafts them. Each draft waits in an inbox until you approve, edit or reject it, so nothing reaches your ledger without your say.' },
      { q: 'Do I need to link my bank account?', a: 'No. finCrow uses the SMS alerts your bank already sends. There is no bank login and no account.' },
      { q: 'Which banks does it understand?', a: 'Its parser covers more than 55 Indian bank, card and UPI senders, and you can teach it new message formats. It is built for India.' },
      { q: 'Is there an iPhone version?', a: 'No. iOS does not let apps read SMS. finCrow runs on Android 10 and newer.' },
      { q: 'Will finCrow be on Google Play?', a: 'Reading SMS needs permissions that Google Play restricts, so finCrow is currently distributed as a direct download rather than through the Play Store.' },
      { q: 'When does it launch, and what will it cost?', a: 'There is no public date yet, and pricing has not been announced. Join the newsletter on the support page to hear first.' },
    ],
    seo: {
      title: 'finCrow: offline money tracker for bank SMS',
      description:
        'finCrow is an offline Android money tracker from Kunj Company. It reads bank SMS on your phone and drafts each transaction for you to approve. No cloud.',
      keywords: ['finCrow', 'offline expense tracker that reads bank SMS', 'SMS expense tracker no cloud', 'money tracker without bank login', 'UPI expense tracker India', 'offline budget app Android'],
    },
    updated: '2026-12-04',
  },
  {
    slug: 'quizzed',
    name: 'Quizzed',
    status: 'upcoming',
    category: 'Live quiz platform',
    tagline: 'Live quizzes and word clouds your audience joins with a QR code.',
    answer:
      'Quizzed is a live quiz and word-cloud platform for events, coming soon from Kunj Company. The host runs the room from a laptop and projector; attendees scan a QR code, type a name and answer on their phones, with no app or sign-up. It is built to stay fast on crowded venue Wi-Fi.',
    h1: 'Quizzed: a live quiz anyone can join from their phone',
    platforms: ['Web', 'Offline venue kit (macOS, Linux)'],
    shortPlatforms: 'Web',
    os: 'Web browser',
    appCategory: 'GameApplication',
    openSource: false,
    cost: 'To be announced',
    links: [],
    madeBy: 'Abhiram N J',
    publishedBy: 'Kunj Company',
    account: 'Not for players',
    dataLives: 'On the Quizzed server or your venue laptop',
    features: [
      'Players join by scanning a QR code: no app and no sign-up',
      'Live quizzes and word clouds on one projector view',
      'Host controls: pause, add time, skip, undo a reveal, lock joining, and a phone remote',
      'Latency-fair scoring, with offline taps and reconnects handled',
      'An offline venue kit that runs the whole quiz from a laptop without internet',
      'Rehearsal mode with 50 to 1,000 simulated phones',
      'Post-event reports and verifiable prize draws',
    ],
    privacy: [
      'Players give a display name; the host decides whether an email address is optional or required.',
      'A consent notice is shown on the join screen and recorded.',
      'There are no third-party analytics, advertising or tracking scripts, and no cookies are set for players.',
      'The organiser controls the event’s data; retention limits, export and erasure follow India’s DPDP Act. Legal texts are still being finalised before launch.',
    ],
    audience:
      'Event organisers, conference hosts, meetup leads and trainers who want an audience quiz that starts in seconds, even on a crowded network.',
    story: [
      'Live quiz tools often assume good Wi-Fi and a room full of people willing to install an app. Quizzed assumes neither: a QR code, a name, and the first question is on screen.',
      'It has already run live at CCD Kochi ’26, a community tech conference, and is being prepared for a public launch. Pricing will be announced at launch.',
    ],
    credits: ['Designed and built by Abhiram N J; to be published by Kunj Company.'],
    credit: 'Made by Abhiram N J, published by Kunj Company.',
    color: '#1a73e8',
    icon: '/products/quizzed/icon.svg',
    iconAlt: 'Quizzed icon: a white sparkle on a blue rounded square',
    shots: [],
    sibling: { slug: 'yuyu', text: 'Yuyu, to run the event itself' },
    faqs: [
      { q: 'How do players join a Quizzed game?', a: 'They scan a QR code on the big screen, type a name and start answering in their phone’s browser. There is no app to install and no sign-up.' },
      { q: 'Is Quizzed like Kahoot?', a: 'In format, yes: questions on a shared screen and answers on phones. Quizzed is built to be lightweight for live events, with word clouds and an offline venue kit.' },
      { q: 'Does it work on poor venue Wi-Fi?', a: 'It is built for crowded networks: pages are light, taps made offline are sent when the phone reconnects, and the offline venue kit can run the whole quiz from a laptop without internet.' },
      { q: 'Has Quizzed been used at a real event?', a: 'Yes. It ran live at CCD Kochi ’26, a community tech conference in Kochi.' },
      { q: 'What do players have to share?', a: 'A display name, and an email address only if the host asks for it. No third-party trackers run and no cookies are set for players.' },
      { q: 'When can I use it, and what will it cost?', a: 'There is no public date yet, and pricing has not been announced. Join the newsletter on the support page to hear when it opens.' },
    ],
    seo: {
      title: 'Quizzed: live quizzes players join by QR code',
      description:
        'Quizzed is a lightweight live quiz and word-cloud platform from Kunj Company. Players scan a QR code and answer on their phones, with no app and no sign-up.',
      keywords: ['Quizzed live quiz', 'lightweight Kahoot alternative', 'live quiz for events', 'join quiz with QR code', 'quiz game for meetups', 'word cloud for events'],
    },
    updated: '2026-12-04',
  },
];

export const statusLabel: Record<Status, string> = { live: 'Available now', beta: 'In beta', upcoming: 'Coming soon' };
export const live = products.filter((p) => p.status !== 'upcoming');
export const upcoming = products.filter((p) => p.status === 'upcoming');
export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
