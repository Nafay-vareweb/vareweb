// One-time (idempotent) content seed for the newsletter drip automation.
// Safe to run any number of times — upserts the 7 welcome-series days by
// `day`, and skips a content-queue issue whose subject already exists.
//
//   npm run seed:newsletter
//
// The 7 welcome-series emails are the already-reviewed copy. The 30
// content-queue issues come from a topic bank that was explicitly marked
// "Idea" status (subject + one-liner only, no drafted body) — each is
// seeded with isReady: false and a visible draft stub, never auto-sendable
// until someone writes and marks it ready in the Newsletter tab.
import 'dotenv/config';
import { prisma } from '@/lib/prisma';

interface StepSeed {
  day: number;
  subject: string;
  preheader: string;
  heading: string;
  body: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

const STEPS: StepSeed[] = [
  {
    day: 1,
    subject: "Welcome to Vareweb: here's what to expect",
    preheader: '7 short emails, one a day, each with one thing you can fix this week.',
    heading: "You're in",
    body: [
      'Hi {{firstName}},',
      'Thanks for joining the Vareweb newsletter.',
      "For the next 7 days you'll get one short email a day. Each one covers a single thing that helps a business website win more customers: clear messaging, speed, local search and fast follow-up, plus what we've learned building sites for clinics, stores and service businesses. After that, we'll write twice a week.",
      'No fluff, and nothing you need a developer to understand.',
      "One quick question before we start: what's the one thing you wish your website did better right now? Hit reply and tell me in a sentence. I read every reply, and the most common answers shape what we write about.",
      'P.S. To make sure these reach you, drag this email into your Primary tab in Gmail, or add this address to your contacts.',
    ].join('\n\n'),
  },
  {
    day: 2,
    subject: 'Does your homepage pass the 5-second test?',
    preheader: 'Visitors decide in seconds. Here’s how to check yours.',
    heading: 'The 5-second homepage test',
    body: [
      'Hi {{firstName}},',
      'Most visitors decide whether to stay on a website within a few seconds. In that time, your homepage has to answer three questions:\n1. What do you do?\n2. Who is it for?\n3. What should I do next?',
      'Try this today: open your homepage on your phone and read only what shows before you scroll. Could a stranger answer all three? If the top of the page says "Welcome to our website" or "Quality you can trust", they can’t.',
      'The quick fix: rewrite your main headline as "[What you do] for [who] in [where]", and put one clear button under it, such as "Book a call" or "Get a quote".',
      'Want to see how that would look on your own site? We’ll design a free mockup of your new homepage, with no obligation.',
    ].join('\n\n'),
    ctaLabel: 'Get my free mockup',
    ctaUrl: '{{websiteUrl}}/mockup',
  },
  {
    day: 3,
    subject: 'Is your website losing customers while it loads?',
    preheader: 'A free test you can run on your site today.',
    heading: 'The 2-minute speed check',
    body: [
      'Hi {{firstName}},',
      "A slow website loses visitors before they read a single word, and it's worst on phones.",
      'Here’s a 2-minute check:\n1. Go to pagespeed.web.dev\n2. Enter your homepage address and run the test\n3. Look at the Mobile result and the "Largest Contentful Paint" number',
      'If your main content takes more than 2.5 seconds to appear, Google counts that as slow, and so do your visitors.',
      'The usual causes, most common first: huge images uploaded straight from a camera, too many plugins and scripts, and cheap shared hosting.',
      'When we built the JacketsCollection store on WooCommerce, we planned for speed from day one. Pages load in 2.3 seconds on average, against the 4 to 8 seconds typical of a default WordPress setup. Today 62% of their orders are placed on mobile.',
    ].join('\n\n'),
    ctaLabel: 'See how we built it',
    ctaUrl: '{{websiteUrl}}/portfolio/woocommerce-jackets-collection',
  },
  {
    day: 4,
    subject: '5 Google Business Profile fixes that take 20 minutes',
    preheader: 'Small changes that help you appear in "near me" searches.',
    heading: 'Show up on Google Maps',
    body: [
      'Hi {{firstName}},',
      'When someone searches "dentist near me" or "plumber in Dallas", the map results at the top come from Google Business Profiles. For most local businesses it’s the most valuable free listing there is, and most profiles are only half finished.',
      'Five fixes you can make today:\n1. Pick the most specific main category, such as "Chiropractor" rather than "Health".\n2. Make your business name, address and phone number match your website exactly.\n3. Add every service you offer, each with a one-line description.\n4. Upload real photos of your team, your location and your work.\n5. Ask your last 5 happy customers for a review, and reply to every review you get.',
      'Then keep the profile active by posting an update every week.',
      'This was part of our work for Sehat Door, a home healthcare provider: weekly profile posts, consistent business details everywhere, and rebuilt service pages. Over 6 months, clicks from Google grew 268% and appointment enquiries rose 174%.',
    ].join('\n\n'),
    ctaLabel: 'Read the Sehat Door story',
    ctaUrl: '{{websiteUrl}}/portfolio/sehat-door-seo',
  },
  {
    day: 5,
    subject: 'What happens when you miss a call?',
    preheader: 'Most customers go with whoever replies first.',
    heading: 'Answer first, win the customer',
    body: [
      'Hi {{firstName}},',
      'Here’s an uncomfortable test: call your business after hours, or fill in your own contact form. How long until someone gets back to you?',
      'Most people contact more than one business and go with whoever answers first. A missed call, or a form that waits until tomorrow, is often a lost customer.',
      'You don’t need more staff to fix this. You need a few automations:\n- A text that goes out automatically to anyone whose call you miss\n- An instant reply to every form, with a booking link\n- Automatic appointment reminders to cut no-shows\n- A review request after every visit',
      'We set this up in GoHighLevel for Dr. Yola Fawaz Chiropractic. The clinic now replies to new patient enquiries in 90 seconds on average, and booked new-patient appointments rose 77% in 90 days.',
    ].join('\n\n'),
    ctaLabel: 'See the full setup',
    ctaUrl: '{{websiteUrl}}/portfolio/ghl-automation-yola-fawaz-chiropractic',
  },
  {
    day: 6,
    subject: 'How we build a website (and what to ask any agency)',
    preheader: 'The process behind every site we launch.',
    heading: 'How a good website project runs',
    body: [
      'Hi {{firstName}},',
      'Whether you hire us or someone else, it helps to know what a good website project looks like. Ours runs in four steps:\n1. Discovery. We map your services, your customers and what they need to know before they get in touch. No design starts until this is done.\n2. Mobile-first design. Every page is designed at phone size first, because that’s where most of your visitors are.\n3. Build. On the platform that suits you, whether that’s WordPress, Shopify, Wix or GoHighLevel, tested on a private copy before anything goes live.\n4. Testing and launch. We check every form, button and page speed before the site goes public.',
      'Three questions worth asking any agency: Who owns the website and domain when the project ends? How will I update content myself? What happens if something breaks after launch?',
    ].join('\n\n'),
    ctaLabel: 'Browse our recent projects',
    ctaUrl: '{{websiteUrl}}/portfolio',
  },
  {
    day: 7,
    subject: 'See your new homepage before you spend a cent',
    preheader: 'A free design of your new homepage, with no commitment.',
    heading: 'The next step',
    body: [
      'Hi {{firstName}},',
      'Over the past week we’ve covered homepage messaging, speed, Google Maps and fast follow-up. If you’ve been thinking "my site needs work", here’s the easiest next step.',
      'Tell us about your business and we’ll design a mockup of your new homepage for free. You’ll see exactly how it could look and read before you commit to anything.',
      'Not ready yet? That’s fine. From next week you’ll hear from us twice a week, with one practical tip and one real project story. And if there’s a topic you’d like us to cover, just reply.',
    ].join('\n\n'),
    ctaLabel: 'Get my free mockup',
    ctaUrl: '{{websiteUrl}}/mockup',
  },
];

interface IssueSeed {
  theme: string;
  subject: string;
  idea: string;
  link: string;
}

// The content bank's "Status: Idea" entries — subject + one-liner only.
// Seeded as unready drafts; someone has to write and approve each before
// it can ever be sent.
const ISSUES: IssueSeed[] = [
  { theme: 'Website', subject: 'Your contact page might be costing you leads', idea: 'Cut the form to 3–4 fields; show phone and hours next to it.', link: '/mockup' },
  { theme: 'Project story', subject: 'How a coffee brand sells by roast, not by product', idea: 'Viking Coffee Co: 3 roast discovery paths and a $75 free-shipping threshold in the cart.', link: '/portfolio/shopify-viking-coffee-co' },
  { theme: 'SEO', subject: 'The blog posts that actually bring in clients', idea: 'Write answers to the questions buyers ask before they buy.', link: '/blogs' },
  { theme: 'AI', subject: 'Should your website have an AI chatbot?', idea: 'When a chatbot helps (after-hours questions, booking) and when it annoys.', link: '/services/ai-chatbot-development' },
  { theme: 'E-commerce', subject: 'Is your store ready for Black Friday?', idea: 'Four weeks out: test mobile checkout, speed, stock and the offer banner.', link: '/services/ecommerce-development' },
  { theme: 'Website', subject: 'Make your phone number tappable', idea: 'Mobile quick wins: tap-to-call, a sticky button, readable text size.', link: '/services/responsive-web-design' },
  { theme: 'Project story', subject: 'Why city pages win in real estate SEO', idea: 'Josie Owusu Realty: 42 keyword gains from buyer guides and topic clusters.', link: '/portfolio/josie-owusu-realty-seo' },
  { theme: 'Offer', subject: 'Your free homepage mockup is still waiting', idea: "Repeat the mockup offer for people who didn't act on Day 7.", link: '/mockup' },
  { theme: 'Automation', subject: 'Get reviews on autopilot', idea: 'An automatic review request after each visit; Yola Fawaz gained 76 Google reviews in 6 months.', link: '/services/gohighlevel-automation' },
  { theme: 'Website', subject: "6 signs it's time for a redesign", idea: 'Not mobile-friendly, slow, hard to update, outdated look, no leads, wrong message.', link: '/services/website-redesign' },
  { theme: 'Brand', subject: 'Does your brand look the same everywhere?', idea: 'Same logo, colours and tone on your site, social and Google profile.', link: '/services/brand-identity-design' },
  { theme: 'AI', subject: 'Who answers your phone at 2 a.m.?', idea: 'AI voice agents that answer, qualify and book after hours.', link: '/services/ai-voice-agent-development' },
  { theme: 'E-commerce', subject: 'Shopify or WooCommerce? An honest comparison', idea: 'Who each platform suits: cost, control, plugins, ease of use.', link: '/services/shopify-development' },
  { theme: 'Project story', subject: 'A travel website built around enquiries', idea: 'Viara Journeys: 6 lead paths and 80+ destinations in the site structure.', link: '/portfolio/viara-journeys-wordpress-web-design' },
  { theme: 'SEO', subject: 'Healthcare SEO without risky claims', idea: 'Author bylines, disclaimers and links back to service pages.', link: '/services/healthcare-seo' },
  { theme: 'Website', subject: 'The website trust checklist', idea: 'Real photos, reviews, team faces, clear next steps, a secure site.', link: '/portfolio' },
  { theme: 'Seasonal', subject: 'Holiday hours: update these 4 places', idea: 'Website, Google profile, social pages, voicemail greeting.', link: '/services/local-seo' },
  { theme: 'Social', subject: "What to post when you don't know what to post", idea: 'Five reliable post types for a service business.', link: '/services/social-media-management' },
  { theme: 'SEO', subject: 'How plumbers and roofers get found locally', idea: 'Service-area pages, reviews and a complete Google profile.', link: '/services/seo-for-home-services' },
  { theme: 'Project story', subject: 'One booking, zero manual follow-up', idea: 'Spoken Med Spa: Wix site plus GoHighLevel intake, reminders and follow-ups.', link: '/portfolio/wix-ghl-spoken-med-spa' },
  { theme: 'SEO', subject: 'Product pages Google can understand', idea: 'Unique descriptions, structured data and strong collection pages.', link: '/services/ecommerce-seo' },
  { theme: 'Website', subject: 'What a website really costs', idea: 'What drives the price: pages, features, platform, content.', link: '/pricing' },
  { theme: 'UX', subject: 'Where do visitors get stuck?', idea: 'Free ways to find out: heatmaps, Google Analytics, asking 5 customers.', link: '/services/ui-ux-design' },
  { theme: 'Apps', subject: 'Do you need an app or a better mobile site?', idea: 'Questions that decide it: repeat use, offline use, notifications.', link: '/services/mobile-app-development' },
  { theme: 'Offer', subject: 'Planning 2027? Book your website early', idea: 'New-year project slots, plus the current discount.', link: '/contact' },
  { theme: 'SEO', subject: 'Citations: the dull task that helps you rank', idea: 'The same name, address and phone across every directory.', link: '/services/local-seo' },
  { theme: 'Project story', subject: 'A nonprofit website with two front doors', idea: 'HEARD: separate "get help" and "give help" paths plus a donation flow.', link: '/portfolio/ghl-heard-recovery-nonprofit' },
  { theme: 'Website', subject: 'Forms that convert: 5 small changes', idea: 'Fewer fields, a clear button label, a thank-you page, an instant reply.', link: '/mockup' },
  { theme: 'Behind the scenes', subject: 'Meet the people who build your site', idea: 'A short team intro with real photos (needs input from the team).', link: '/about' },
  { theme: 'Reader questions', subject: 'You asked: [the most common reply]', idea: 'Answer the question subscribers ask most in their Day 1 replies.', link: '/contact' },
];

const DRY_RUN = process.argv.includes('--dry-run');

async function seedSteps() {
  let created = 0;
  let updated = 0;
  for (const s of STEPS) {
    const existing = await prisma.newsletterStep.findUnique({ where: { day: s.day } });
    if (existing) {
      updated++;
      continue; // never overwrite a day someone may have already edited
    }
    created++;
    if (DRY_RUN) continue;
    await prisma.newsletterStep.create({
      data: {
        day: s.day,
        enabled: true,
        subject: s.subject,
        preheader: s.preheader,
        heading: s.heading,
        body: s.body,
        ctaLabel: s.ctaLabel ?? null,
        ctaUrl: s.ctaUrl ?? null,
        updatedByName: 'Content seed script',
      },
    });
  }
  console.log(`Welcome-series steps: ${created} created, ${updated} already existed (left untouched).`);
}

async function seedIssues() {
  const maxOrder = await prisma.newsletterIssue.aggregate({ _max: { order: true } });
  let nextOrder = (maxOrder._max.order ?? 0) + 1;
  let created = 0;
  let skipped = 0;
  for (const issue of ISSUES) {
    const existing = await prisma.newsletterIssue.findFirst({ where: { subject: issue.subject } });
    if (existing) {
      skipped++;
      continue;
    }
    created++;
    if (DRY_RUN) continue;
    await prisma.newsletterIssue.create({
      data: {
        order: nextOrder++,
        topic: issue.theme,
        isReady: false,
        subject: issue.subject,
        preheader: null,
        heading: issue.subject,
        body: [
          'Hi {{firstName}},',
          `[Draft idea — not written yet] ${issue.idea}`,
          'Replace this placeholder with the full email, then mark this issue "Ready" in the Newsletter tab before it can be sent.',
        ].join('\n\n'),
        ctaLabel: 'Learn more',
        ctaUrl: `{{websiteUrl}}${issue.link}`,
        createdByType: 'SYSTEM',
        createdById: 'seed',
        createdByName: 'Content seed script',
      },
    });
  }
  console.log(`Content-queue issues: ${created} created (as unready drafts), ${skipped} already existed (matched by subject).`);
}

async function main() {
  console.log(`--- Vareweb newsletter content seed${DRY_RUN ? ' (dry run)' : ''} ---`);
  await seedSteps();
  await seedIssues();
  console.log('Done.');
}

main()
  .catch((err) => {
    console.error('Newsletter content seed failed:', err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
