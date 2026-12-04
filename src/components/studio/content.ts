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
  { n: '06', title: 'No dark patterns', text: 'Nothing is built to guilt you into coming back. No nagging, no tricks to keep you scrolling. You open the app, use it and close it.' },
];

/** Where to get help with each live product until a studio email address exists. */
export const productSites = [
  { name: 'Cycler', href: 'https://cycler.kunj.company' },
  { name: 'LMusic', href: 'https://lmusic.kunj.company' },
  { name: 'Yuyu', href: 'https://yuyu.idliapps.com' },
];

export const homeFaqs: QA[] = [
  { q: 'What is Kunj Company?', a: canonical },
  {
    q: 'Who makes Kunj Company apps?',
    a: 'Kunj Company makes them, as a product studio from Kerala. Yuyu’s web platform is hosted on IdliStack (Tech4Good Community); Kunj Company publishes its Android and iOS apps.',
  },
  {
    q: 'How much do Kunj Company apps cost?',
    a: 'Each product sets its own price, shown on that product’s own website. The aim is always the same: inexpensive compared to the industry, without burning a hole in your pocket. Some apps are free.',
  },
  {
    q: 'Do Kunj Company apps collect my data?',
    a: 'They show no ads and sell no data, and your data stays on your device by default. Anything an app does send is listed plainly. For example, Cycler offers optional anonymous weekly stats you can turn off, and LMusic has no analytics at all.',
  },
  {
    q: 'Do I need an account to use Kunj Company apps?',
    a: 'Usually not. Most of the apps open straight to the job, with no sign-up, no email address and no password. An account is only added when a product cannot work without one.',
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
        a: 'Kunj Company is a product studio from Kerala, founded in 2024. The apps are made for people anywhere in the world.',
      },
      {
        q: 'What does the name Kunj Company mean?',
        a: 'The word kunj means small: small products that make your life easier and calmer. The name is a reminder to keep each product small and useful.',
      },
      homeFaqs[5],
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
        a: `Buy the studio a coffee on ${site.donate.label}, report bugs, or tell a friend who might like them. None of it is required: the apps work the same either way.`,
      },
      {
        q: 'How do I report a bug or get in touch?',
        a: 'A public email address is coming soon. Until then, each product’s own website (cycler.kunj.company, lmusic.kunj.company and yuyu.idliapps.com) is the place to start, and the support page lists other ways to help.',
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
