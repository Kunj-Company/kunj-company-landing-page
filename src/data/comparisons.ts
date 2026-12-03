/**
 * Comparison pages, routed at /products/<product>/<slug>/.
 * The first five fields are read by routes.ts (sitemap, llms.txt, OG images); keep them.
 * Everything else is optional page content, rendered by src/pages/products/[product]/[slug].astro.
 *
 * Rules: every fact about another product must come from a source listed in `sources`
 * (checked on `checked`). No prices, ratings or invented benchmarks. Always say when the
 * other product is the better choice.
 */
import type { QA } from './products';

export interface Source { label: string; url: string }
export interface ChoiceBlock { heading: string; items: string[] }
export interface Section { heading: string; paragraphs?: string[]; items?: string[] }

export interface Comparison {
  slug: string;
  product: string;
  /** <title> without the " | Kunj Company" suffix (≤45 chars) or containing "Kunj Company" (≤60). */
  title: string;
  /** 120–160 characters, unique across the site. */
  description: string;
  updated: string;

  h1?: string;
  /** Breadcrumb label. */
  label?: string;
  /** Answer-first summary (the first paragraph under the H1). */
  summary?: string;
  /** Table header: first column is the row label. */
  columns?: string[];
  rows?: { label: string; values: string[] }[];
  /** Note under the table. */
  tableNote?: string;
  sections?: Section[];
  choices?: ChoiceBlock[];
  verdict?: string;
  faqs?: QA[];
  sources?: Source[];
  /** ISO date the sources were accessed. */
  checked?: string;
  keywords?: string[];
}

export const comparisons: Comparison[] = [
  {
    slug: 'vs-strava',
    product: 'cycler',
    title: 'Cycler vs Strava: a no-account alternative',
    description:
      'Cycler vs Strava, checked December 2026: accounts, where rides are stored, default visibility, route planning, offline maps, and when to pick Strava.',
    updated: '2026-12-04',
    h1: 'Cycler vs Strava: which cycling app fits how you ride?',
    label: 'Cycler vs Strava',
    summary:
      'Cycler and Strava both record bike rides on your phone, but they are built for different riders. Strava is a social fitness network: you use it with an account, adult profiles and activities are visible to “Everyone” by default, and route creation, offline route maps and overall segment leaderboards are part of its paid subscription. Cycler is a free, open-source Android app from Kunj Company with no account and no feed, and every ride stays on your phone.',
    columns: ['', 'Cycler', 'Strava'],
    rows: [
      { label: 'Cost', values: ['Free; every feature included', 'Free tier, plus a paid subscription'] },
      { label: 'Account needed', values: ['No', 'Yes; the service is built around an account'] },
      { label: 'Platforms', values: ['Android 8.0 and newer', 'Mobile apps and the Strava website'] },
      { label: 'Where rides are stored', values: ['On your phone', 'On Strava’s servers (data may be processed and stored in the United States)'] },
      { label: 'Default visibility', values: ['Private; nothing is shared', 'Profile and activities visible to “Everyone” by default for users 18 and over (changeable)'] },
      { label: 'Create routes', values: ['A-to-B routes and loops from 5 to 200 km, free', '“Create Routes” and “Suggested Routes” are subscription features'] },
      { label: 'Offline maps', values: ['Free: save the map around you', '“Offline Route Maps” is a subscription feature'] },
      { label: 'Segments', values: ['Private: timed and ranked against your own rides', 'Public segments; overall and filtered leaderboards are subscription features'] },
      { label: 'Social feed, followers, clubs', values: ['None', 'Yes; central to the app'] },
      { label: 'Training analysis', values: ['Charts, records and interval workouts', 'Training Log, Fitness & Freshness, power and pace analysis (subscription)'] },
      { label: 'Advertising', values: ['None', 'Privacy policy describes targeted advertising, with an opt-out'] },
      { label: 'Open source', values: ['Yes, MIT licence', 'No'] },
    ],
    tableNote:
      'Strava facts come from Strava’s own subscription and privacy pages (see sources below). Plans change, so check Strava’s site before you decide. No prices are listed on this site.',
    choices: [
      {
        heading: 'Choose Cycler if',
        items: [
          'You want to record rides with nothing to sign up for.',
          'You want rides, routes and GPS tracks to stay on your own phone.',
          'You want free route and loop planning, turn cues and offline maps.',
          'You ride on Android and would rather not see a feed, ads or upgrade prompts.',
        ],
      },
      {
        heading: 'Choose Strava instead if',
        items: [
          'Followers, clubs, kudos and public segment leaderboards are part of why you ride.',
          'You use an iPhone: Cycler is Android-only for now.',
          'You want in-depth training analysis such as Fitness & Freshness or power analysis, and are happy to subscribe.',
          'You want live location sharing for your rides with Strava Beacon.',
        ],
      },
    ],
    sections: [
      {
        heading: 'The real difference: where a ride goes',
        paragraphs: [
          'On Strava, a ride is something you upload and share: it lives on Strava’s servers, can appear in other people’s feeds and on segment leaderboards, and is public by default for adult accounts unless you change the setting.',
          'On Cycler, a ride is a file on your phone. Map tiles, weather and routing come from free community services, and Cycler sends anonymous weekly usage stats that you can switch off, but your rides themselves are never uploaded. You can still export any ride as FIT, TCX or GPX and upload it wherever you like.',
        ],
      },
    ],
    verdict:
      'If cycling is social for you, Strava does that better than any private app can. If you mainly want to record, plan and look back on your own rides without an account or a subscription, Cycler covers the essentials for free and keeps them on your phone.',
    faqs: [
      { q: 'Is Cycler a good Strava alternative?', a: 'Yes, if you want to record and plan rides privately. Cycler records with the screen off, plans routes and loops and keeps rides on your phone, free and without an account. It has no social feed, followers or public leaderboards.' },
      { q: 'Does Strava require a subscription?', a: 'No. Strava has a free tier. According to Strava’s support page, route creation, offline route maps, full segment leaderboards and advanced training analysis are subscription features.' },
      { q: 'Are Strava activities public by default?', a: 'For users aged 18 and over, Strava’s privacy policy says profiles and activities default to being visible to “Everyone”. You can change this in Strava’s privacy settings.' },
      { q: 'Can I use Cycler and Strava together?', a: 'Yes. Record in Cycler, export the ride as a FIT, TCX or GPX file, and upload that file to any service that accepts those formats.' },
      { q: 'Can I bring my routes into Cycler?', a: 'Yes. Export a route as a GPX file from another app and import it into Cycler, then follow it with turn cues.' },
      { q: 'Is Cycler available on iPhone?', a: 'No. Cycler runs on Android 8.0 and newer. Strava has apps for both iPhone and Android.' },
    ],
    sources: [
      { label: 'Strava Support: Strava subscription features', url: 'https://support.strava.com/en-us/articles/15402044-strava-subscription-features' },
      { label: 'Strava: Privacy Policy', url: 'https://www.strava.com/legal/privacy' },
      { label: 'Strava: Subscribe page', url: 'https://www.strava.com/subscribe' },
      { label: 'Cycler source code and README', url: 'https://github.com/Kunj-Company/cycler' },
      { label: 'Cycler website', url: 'https://cycler.kunj.company' },
    ],
    checked: '2026-12-04',
    keywords: ['Strava alternative without account', 'private Strava alternative', 'Cycler vs Strava', 'cycling app no account Android'],
  },
  {
    slug: 'private-cycling-apps-android',
    product: 'cycler',
    title: 'Private cycling apps for Android, compared',
    description:
      'Four private cycling apps for Android compared: Cycler, OpenTracks, FitoTrack and OsmAnd. Accounts, internet use, licences, route planning and turn-by-turn.',
    updated: '2026-12-04',
    h1: 'Private cycling apps for Android: four honest options',
    label: 'Private cycling apps',
    summary:
      'If you want to record bike rides on Android without handing them to a service, four apps are worth a look: Cycler, OpenTracks, FitoTrack and OsmAnd. OpenTracks uses no internet at all but does not plan routes. FitoTrack is a simple open-source workout tracker. OsmAnd is a full offline maps and navigation app with trip recording. Cycler, from Kunj Company, combines screen-off recording with route and loop planning and turn cues. All four are open source.',
    columns: ['', 'Cycler', 'OpenTracks', 'FitoTrack', 'OsmAnd'],
    rows: [
      { label: 'Licence', values: ['MIT', 'Apache 2.0', 'GPLv3', 'GPLv3 for code (some artwork under other licences)'] },
      { label: 'Cost', values: ['Free', 'Free (donations)', 'Free (donations)', 'Free version; paid Maps+ and Pro upgrades'] },
      { label: 'Account to record', values: ['No', 'No', 'None described', 'No; OsmAnd Cloud is optional'] },
      { label: 'Internet use', values: ['Maps, weather, routing and search from community services; anonymous weekly stats you can turn off', '“No Internet access”', 'Requests full network access', 'Map downloads and online features; navigation also works offline'] },
      { label: 'Ads and tracking', values: ['No ads; opt-out anonymous stats', '“No advertising”, “No in-app analytics”', '“Neither advertisement nor tracking”', 'Not covered here'] },
      { label: 'Map in the app', values: ['Yes, with offline maps', 'No built-in map (separate OSMDashboard app)', 'Route shown on a map', 'Yes, offline maps (free version: all maps of one region)'] },
      { label: 'Route planning', values: ['A-to-B and loops, 5–200 km; GPX import', 'Not described', 'Not described', 'Yes, full navigation app'] },
      { label: 'Turn-by-turn', values: ['Turn cues and off-route vibration on routes', 'Not described', 'Not described', 'Offline and online turn-by-turn'] },
      { label: 'Bluetooth sensors', values: ['Not listed (reads heart rate from Health Connect)', 'Heart rate, speed, cadence and power meters', 'Requests Bluetooth permissions', 'Not covered here'] },
      { label: 'Export', values: ['FIT, TCX, GPX', 'KMZ, KML, GPX', 'Not covered here', 'Not covered here'] },
      { label: 'Get it from', values: ['GitHub releases; Google Play closed test', 'F-Droid and Google Play', 'F-Droid and Google Play', 'Google Play and osmand.net'] },
    ],
    tableNote:
      '“Not described” means the app’s own listing or README does not mention the feature; it may still exist. Facts were taken from each project’s F-Droid listing, repository or website (sources below).',
    sections: [
      {
        heading: 'Cycler',
        paragraphs: [
          'Cycler is the newest of the four and the one built around riding a bike: it records with the screen off, plans A-to-B routes and round-trip loops, and gives turn cues with a vibration when you leave the route. Rides stay on the phone with no account. It does talk to free map, weather and routing services, and it sends anonymous weekly usage stats by default (you can turn them off). It is still a pre-release on GitHub.',
        ],
      },
      {
        heading: 'OpenTracks',
        paragraphs: [
          'OpenTracks is the strictest option for privacy: its F-Droid listing says it has no internet access. It works as a bike computer with voice announcements, Bluetooth sensors and detailed statistics, and exports KMZ, KML and GPX. It does not plan or navigate routes, and it has no built-in map; you add one with the separate OSMDashboard app. The project has moved from GitHub to Codeberg.',
        ],
      },
      {
        heading: 'FitoTrack',
        paragraphs: [
          'FitoTrack is a straightforward GPLv3 workout tracker for running, cycling and hiking, with your route on a map, statistics and a speed chart. It promises neither advertising nor tracking, though its F-Droid listing shows it requests network access. Its listing does not describe route planning or navigation.',
        ],
      },
      {
        heading: 'OsmAnd',
        paragraphs: [
          'OsmAnd is a full maps and navigation app for driving, walking and cycling, with offline and online turn-by-turn directions and trip recording. The free version can download all the maps of one region; Maps+ and Pro remove that limit, and Pro adds full cloud backup. Pick it if navigation everywhere matters more than a ride diary.',
        ],
      },
    ],
    choices: [
      {
        heading: 'Which one to pick',
        items: [
          'No network at all, ever: OpenTracks.',
          'Route and loop planning plus a ride diary, with no account: Cycler.',
          'A simple open-source tracker for several sports: FitoTrack.',
          'Worldwide offline navigation, with recording on the side: OsmAnd.',
        ],
      },
    ],
    verdict:
      'There is no single “most private” answer. OpenTracks wins on network isolation, OsmAnd on navigation, and Cycler on combining private recording with route planning in one cycling-first app. Since all four are open source, you can check the claims yourself.',
    faqs: [
      { q: 'What is the most private cycling app for Android?', a: 'If privacy means no network access at all, OpenTracks: its F-Droid listing says it does not use the internet. If you also need route planning, Cycler and OsmAnd keep rides on the phone without an account but use the network for maps and routing.' },
      { q: 'Which private cycling app has turn-by-turn directions?', a: 'Cycler gives turn cues on planned routes and loops, and OsmAnd has full offline and online turn-by-turn navigation. OpenTracks and FitoTrack do not describe navigation features.' },
      { q: 'Do any of these apps need an account?', a: 'None of them needs an account to record a ride. OsmAnd offers an optional cloud account for backup.' },
      { q: 'Are these apps open source?', a: 'Yes. Cycler is MIT, OpenTracks is Apache 2.0, FitoTrack is GPLv3, and OsmAnd’s code is GPLv3 with some artwork under other licences.' },
      { q: 'Is Cycler on F-Droid?', a: 'Not yet. Cycler is available as an APK from GitHub releases, with a closed test on Google Play.' },
    ],
    sources: [
      { label: 'OpenTracks on F-Droid', url: 'https://f-droid.org/en/packages/de.dennisguse.opentracks/' },
      { label: 'OpenTracks repository (archived on GitHub, moved to Codeberg)', url: 'https://github.com/OpenTracksApp/OpenTracks' },
      { label: 'FitoTrack on F-Droid', url: 'https://f-droid.org/en/packages/de.tadris.fitness/' },
      { label: 'FitoTrack repository on Codeberg', url: 'https://codeberg.org/jannis/FitoTrack' },
      { label: 'OsmAnd: purchases on Android', url: 'https://osmand.net/docs/user/purchases/android' },
      { label: 'OsmAnd licence file', url: 'https://github.com/osmandapp/OsmAnd/blob/master/LICENSE' },
      { label: 'Cycler source code and README', url: 'https://github.com/Kunj-Company/cycler' },
    ],
    checked: '2026-12-04',
    keywords: ['best private cycling app Android', 'open source bike tracker', 'cycling app without account', 'OpenTracks vs FitoTrack vs OsmAnd'],
  },
  {
    slug: 'vs-musicolet',
    product: 'lmusic',
    title: 'LMusic vs Musicolet: offline music players',
    description:
      'LMusic vs Musicolet: two ad-free offline music players for Android compared on open source, internet use, Wear OS, lyrics, equalizer and older-phone support.',
    updated: '2026-12-04',
    h1: 'LMusic vs Musicolet: two ad-free players for your own music',
    label: 'LMusic vs Musicolet',
    summary:
      'LMusic and Musicolet are both ad-free Android players for the music stored on your phone. Musicolet is free with an optional paid upgrade, has no internet permission at all, runs on Android 6.0 and newer, and is known for multiple queues. LMusic, published by Kunj Company, is free and open source (MIT), needs Android 13 or newer, and adds a standalone Wear OS app, online synced lyrics, lifetime listening stats, calm Spaces and optional streaming.',
    columns: ['', 'LMusic', 'Musicolet'],
    rows: [
      { label: 'Cost', values: ['Free', 'Free, with an optional in-app purchase'] },
      { label: 'Ads', values: ['None', 'None'] },
      { label: 'Open source', values: ['Yes, MIT (built on PixelPlayer)', 'No public source code found'] },
      { label: 'Internet use', values: ['Only for features you use: lyrics, tag autofill, update check, streaming', '“No Internet Permission”'] },
      { label: 'Minimum Android', values: ['Android 13', 'Android 6.0'] },
      { label: 'Wear OS', values: ['Standalone app with offline playlists', 'Not mentioned on its site'] },
      { label: 'Equalizer', values: ['Simple, graphic and parametric; a profile per output', 'Yes; separate presets for speakers, headphones, Bluetooth'] },
      { label: 'Lyrics', values: ['Synced lyrics fetched from LRCLIB', 'Embedded lyrics and .lrc files; does not fetch lyrics from the internet'] },
      { label: 'Tag editor', values: ['Writes into the file; autofill offline or from MusicBrainz', 'Yes, including several songs at once and synced lyrics'] },
      { label: 'Multiple queues', values: ['Not a listed feature', 'Yes, a signature feature'] },
      { label: 'Listening stats', values: ['Lifetime stats, streaks and recaps', 'Not listed on its site'] },
      { label: 'Streaming', values: ['Optional, from online sources', 'None; local files only'] },
      { label: 'Android Auto and widgets', values: ['Both', 'Both'] },
    ],
    tableNote: 'Musicolet facts come from its official website (see sources). No prices are listed on this site.',
    choices: [
      {
        heading: 'Choose LMusic if',
        items: [
          'You want a Wear OS app that plays music without your phone.',
          'You want synced lyrics found for you, plus listening stats and recaps.',
          'You care that the code is open source and auditable.',
          'You sometimes want to stream from online sources in the same player.',
        ],
      },
      {
        heading: 'Choose Musicolet instead if',
        items: [
          'Your phone runs Android 12 or older: LMusic needs Android 13.',
          'You want a player that cannot go online at all, by design.',
          'You rely on multiple queues.',
          'You prefer a mature, lightweight app with a long track record.',
        ],
      },
    ],
    verdict:
      'Musicolet is the purist’s choice: lightweight, mature and fully offline, and it runs on old phones. LMusic is the richer, open-source choice for newer phones and Wear OS, and it goes online only for the extras you switch on.',
    faqs: [
      { q: 'Is LMusic a good Musicolet alternative?', a: 'Yes, if your phone runs Android 13 or newer and you want open-source code, a Wear OS app, synced lyrics or listening stats. If you need multiple queues or a player with no internet permission, Musicolet remains the better fit.' },
      { q: 'Does Musicolet need the internet?', a: 'No. Its website says it is “truly offline” and asks for no internet permission. It does not download lyrics; you add them yourself or use embedded lyrics and .lrc files.' },
      { q: 'Is Musicolet open source?', a: 'We could not find public source code for Musicolet. LMusic’s code is public under the MIT licence.' },
      { q: 'Which one works on older phones?', a: 'Musicolet supports Android 6.0 and newer. LMusic needs Android 13 or newer.' },
      { q: 'Do either of them show ads?', a: 'No. Both are ad-free.' },
    ],
    sources: [
      { label: 'Musicolet official website (Krosbits)', url: 'https://krosbits.in/musicolet/' },
      { label: 'LMusic source code and README', url: 'https://github.com/Kunj-Company/LMusic-player' },
    ],
    checked: '2026-12-04',
    keywords: ['open source Musicolet alternative', 'offline music player no ads', 'LMusic vs Musicolet', 'music player for Wear OS offline'],
  },
  {
    slug: 'vs-eventbrite',
    product: 'yuyu',
    title: 'Yuyu vs Eventbrite for free community events',
    description:
      'Yuyu vs Eventbrite for free community events: hosting, paid tickets, offline check-in, certificates, hackathon judging and when Eventbrite is the better choice.',
    updated: '2026-12-04',
    h1: 'Yuyu vs Eventbrite: which suits a free community event?',
    label: 'Yuyu vs Eventbrite',
    summary:
      'Eventbrite is a large hosted ticketing marketplace: free events publish at no cost, and it also sells paid tickets, with marketing tools and paid Pro plans. Yuyu is a free tool made only for free community events, with offline QR check-in, attendee certificates and hackathon judging built in; the public copy runs on IdliStack. Choose Eventbrite to sell tickets or reach its marketplace; choose Yuyu to run a free event from invite to certificate in one place.',
    columns: ['', 'Yuyu', 'Eventbrite'],
    rows: [
      { label: 'Free events', values: ['Free to organise and attend', '“Publish unlimited free events at no cost”'] },
      { label: 'Paid tickets', values: ['Not supported, by design', 'Yes, with per-ticket fees on paid tickets'] },
      { label: 'Hosting', values: ['Hosted on IdliStack; built to be self-hosted with Docker or Helm', 'Hosted by Eventbrite'] },
      { label: 'Reaching new attendees', values: ['A Discover page on the Yuyu instance', 'Eventbrite marketplace; Eventbrite Ads in select markets'] },
      { label: 'Registration', values: ['Forms, capacity limits, waitlists, approvals', 'Custom registration forms, multiple ticket types'] },
      { label: 'Check-in', values: ['QR tickets, offline door check-in, PIN-locked stations, badge printing', 'Organizer app with mobile check-in'] },
      { label: 'Certificates and feedback', values: ['Built in, plus a post-event report', 'Not listed among its features'] },
      { label: 'Hackathon judging', values: ['Teams, submissions and rubric judging', 'Not listed among its features'] },
      { label: 'Marketing tools', values: ['Not a focus', 'Email campaigns, reminders, social ad tools, promo codes'] },
      { label: 'Mobile apps', values: ['Android and iOS apps', 'Organizer app'] },
      { label: 'Open source', values: ['No (public code, no licence yet)', 'No'] },
    ],
    tableNote: 'Eventbrite facts come from its organizer pricing page (see sources). No fee amounts are listed on this site.',
    choices: [
      {
        heading: 'Choose Yuyu if',
        items: [
          'Your event is free and you never want a checkout step.',
          'You need check-in that keeps working when the venue Wi-Fi does not.',
          'You want certificates, feedback and a report after the event without extra tools.',
          'You are running a hackathon and need teams, submissions and judging.',
        ],
      },
      {
        heading: 'Choose Eventbrite instead if',
        items: [
          'You need to sell tickets, now or later.',
          'You want to be discovered on a large event marketplace.',
          'You need reserved seating, timed entry or built-in email and ad campaigns.',
          'You want a long-established hosted service with sales support for large events.',
        ],
      },
    ],
    verdict:
      'For a free meetup, workshop or hackathon run by volunteers, Yuyu covers more of the day itself, from the door to the certificates. As soon as money or marketplace reach is involved, Eventbrite is the better tool.',
    faqs: [
      { q: 'Is Eventbrite free for free events?', a: 'Yes. Eventbrite’s pricing page says you can publish unlimited free events at no cost, with no platform fees on free tickets. Fees apply to paid tickets.' },
      { q: 'Can Yuyu sell tickets?', a: 'No. Yuyu is built only for free events, so there are no payments and no fees.' },
      { q: 'Which one issues attendee certificates?', a: 'Yuyu has certificates built in. Eventbrite’s pricing and features page does not list certificates.' },
      { q: 'Is Yuyu an open-source Eventbrite alternative?', a: 'It is a free alternative for free events, but it is not open source: the code is public on GitHub without a licence.' },
      { q: 'Can I host Yuyu myself?', a: 'Yuyu is built to be self-hosted with a Docker image or Helm chart. Because it has no licence yet, check with its maker before running your own copy.' },
    ],
    sources: [
      { label: 'Eventbrite: Organizer pricing', url: 'https://www.eventbrite.com/organizer/pricing/' },
      { label: 'Yuyu web platform source and README', url: 'https://github.com/twilighty-abhi/yuyu' },
      { label: 'Yuyu public instance', url: 'https://yuyu.idliapps.com' },
    ],
    checked: '2026-12-04',
    keywords: ['free Eventbrite alternative for community events', 'Yuyu vs Eventbrite', 'event registration with certificates', 'free event check-in app'],
  },
];
