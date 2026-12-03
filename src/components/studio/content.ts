/**
 * Shared copy for the studio pages (home, manifesto, FAQ, about).
 * Facts only. Never state prices: each product sets its own, on its own site.
 */
import type { QA } from '@/data/products';
import { site } from '@/data/site';

/** The canonical one-sentence description (SEO plan §1). Use it word for word. */
export const canonical = site.description;

export interface Principle { n: string; title: string; text: string }

export const principles: Principle[] = [
  { n: '01', title: 'No ads', text: 'There are no ads in our apps. Nothing competes with the thing you opened the app to do.' },
  { n: '02', title: 'No tracking', text: 'No ad SDKs, no profiling and no data sales. If an app sends anything off your device, it says what, in plain words.' },
  { n: '03', title: 'No account needed', text: 'Most of our apps open straight to the job. No sign-up wall, no email address, no password to forget.' },
  { n: '04', title: 'Local-first', text: 'Your rides, your music library, your money log: they live on your device by default, not on our servers.' },
  { n: '05', title: 'Fair prices', text: 'Inexpensive compared to the industry, without burning a hole in your pocket. Each product sets its own price on its own site.' },
  { n: '06', title: 'Open source where we can', text: 'The code for Cycler, LMusic and the Yuyu Android app is public on GitHub. Anyone can check what it does.' },
];

export const github = {
  org: site.social.github,
  issues: [
    { name: 'Cycler', href: 'https://github.com/Kunj-Company/cycler/issues' },
    { name: 'LMusic', href: 'https://github.com/Kunj-Company/LMusic-player/issues' },
    { name: 'Yuyu for Android', href: 'https://github.com/Kunj-Company/yuyu-android/issues' },
  ],
};

export const homeFaqs: QA[] = [
  { q: 'What is Kunj Company?', a: canonical },
  {
    q: 'Who makes Kunj Company apps?',
    a: 'Abhiram N J designs, builds and supports them himself, from Kochi, Kerala. Yuyu is also built by Abhiram N J: its web platform is hosted on IdliStack (Tech4Good Community) and its mobile apps are published by Kunj Company.',
  },
  {
    q: 'How much do Kunj Company apps cost?',
    a: 'Each product sets its own price, shown on that product’s own website. The aim is always the same: inexpensive compared to the industry, without burning a hole in your pocket. Several apps are open source.',
  },
  {
    q: 'Do Kunj Company apps collect my data?',
    a: 'They show no ads and sell no data, and your data stays on your device by default. Anything an app does send is listed plainly. For example, Cycler offers optional anonymous weekly stats you can turn off, and LMusic has no analytics at all.',
  },
  {
    q: 'Is Kunj Company a registered company?',
    a: 'No. Kunj Company is an independent studio, not a registered company. The products are made by Abhiram N J and published under the Kunj Company name.',
  },
  {
    q: 'How is Kunj Company funded?',
    a: `Through the products themselves and through optional donations on ${site.donate.label}. There is no advertising money and no data to sell.`,
  },
];

export const faqGroups: { id: string; heading: string; items: QA[] }[] = [
  {
    id: 'studio',
    heading: 'Who is Kunj Company?',
    items: [
      homeFaqs[0],
      homeFaqs[1],
      {
        q: 'Where is Kunj Company based, and when did it start?',
        a: 'Kunj Company is based in Kochi, Kerala, India, and was founded in 2024. The apps are made for people anywhere in the world.',
      },
      homeFaqs[4],
      {
        q: 'What does the name Kunj Company mean?',
        a: 'The word kunj means small: small products that make your life easier and calmer. The name is a reminder to keep each product small and useful.',
      },
    ],
  },
  {
    id: 'apps',
    heading: 'Which apps does Kunj Company make?',
    items: [
      {
        q: 'Which Kunj Company apps are available now?',
        a: 'Three: Cycler, a private cycling app for Android; LMusic, an offline-first music player for Android and Wear OS; and Yuyu, a self-hostable platform for free community events, with an Android app and iOS coming soon.',
      },
      {
        q: 'What is coming next?',
        a: 'Dotweek (a calm weekly planner), finCrow (an offline money tracker for Android) and Quizzed (live quizzes players join with a QR code). No launch dates have been announced. The newsletter will say when they are ready.',
      },
      {
        q: 'Are Kunj Company apps open source?',
        a: 'Mostly. Cycler and LMusic are MIT licensed, and the Yuyu Android app is public on GitHub. Each product page links to its source code where it is open.',
      },
      homeFaqs[2],
    ],
  },
  {
    id: 'privacy',
    heading: 'What happens to my data?',
    items: [
      homeFaqs[3],
      {
        q: 'Why don’t Kunj Company apps need an account?',
        a: 'Because the data stays on your device, there is nothing to log in to. Cycler keeps rides on your phone and LMusic plays the files you already own, so neither asks you to sign up.',
      },
      {
        q: 'Does this website track me?',
        a: 'No. kunj.company is a static website with no cookies and no analytics. The hosting provider keeps standard server logs. The privacy policy explains the details.',
      },
    ],
  },
  {
    id: 'support',
    heading: 'How can I support or reach the studio?',
    items: [
      {
        q: 'How can I support Kunj Company?',
        a: `Buy the studio a coffee on ${site.donate.label}, star the apps on GitHub, report bugs, or tell a friend who might like them. None of it is required: the apps work the same either way.`,
      },
      {
        q: 'How do I report a bug or get in touch?',
        a: 'For bugs, open an issue on the app’s GitHub repository so everyone can follow the fix. A public email address is coming soon. Until then, the contact page lists every way to reach the studio.',
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);

/** Reading time in minutes at ~220 words per minute. */
export const readingTime = (text = '') => Math.max(1, Math.round(text.trim().split(/\s+/).length / 220));

export const fmtDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const iso = (d: Date) => d.toISOString().slice(0, 10);
