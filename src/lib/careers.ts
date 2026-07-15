export type JobListing = {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  type: string;
  salary?: string;
  description: string;
  requirements: string;
  isActive: boolean;
};

// No open roles right now. Previous listings kept below (commented out) so
// they're easy to restore/edit next time hiring reopens.
export const staticJobs: JobListing[] = [
  /*
  {
    id: '1',
    title: 'Senior Frontend Developer',
    slug: 'senior-frontend-developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-Time',
    salary: '$120K - $160K',
    description: 'We are looking for an experienced frontend developer to lead the development of high-performance web applications using React, Next.js, and TypeScript. You will work closely with our design team to bring pixel-perfect interfaces to life.',
    requirements: 'At least 5 years of experience with React/Next.js. Strong TypeScript skills. Experience with Tailwind CSS, GSAP or Framer Motion. Understanding of web performance optimization and SEO best practices.',
    isActive: true,
  },
  {
    id: '2',
    title: 'UX/UI Designer',
    slug: 'ux-ui-designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-Time',
    salary: '$90K - $130K',
    description: 'Join our design team to create intuitive, research-driven interfaces for clients across industries. You will lead the design process from user research through high-fidelity prototypes and developer handoff.',
    requirements: 'At least 3 years of UX/UI design experience. Expert-level Figma skills. Experience with user research, wireframing, and usability testing. Portfolio demonstrating strong visual design and problem-solving abilities.',
    isActive: true,
  },
  {
    id: '3',
    title: 'SEO Specialist',
    slug: 'seo-specialist',
    department: 'Marketing',
    location: 'Remote',
    type: 'Full-Time',
    salary: '$70K - $100K',
    description: 'Drive organic growth for our clients through data-driven SEO strategies. You will conduct technical audits, keyword research, content optimization, and link building campaigns.',
    requirements: 'At least 2 years of hands-on SEO experience. Proficiency with tools like Ahrefs, SEMrush, Google Search Console. Understanding of technical SEO, content strategy, and link building. Analytical mindset with strong reporting skills.',
    isActive: true,
  },
  {
    id: '4',
    title: 'GoHighLevel Specialist',
    slug: 'gohighlevel-specialist',
    department: 'Automation',
    location: 'Remote',
    type: 'Contract',
    salary: '$60K - $90K',
    description: 'Build and optimize GoHighLevel automation workflows, funnels, and CRM pipelines for our agency clients. You will design complex multi-step automations and integrations.',
    requirements: 'At least 1 year of GoHighLevel experience. Ability to build complex workflows, funnels, and pipeline automations. Experience with Zapier/Make integrations. Understanding of sales funnels and lead nurturing strategies.',
    isActive: true,
  },
  {
    id: '5',
    title: 'Full Stack Developer',
    slug: 'full-stack-developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-Time',
    salary: '$100K - $140K',
    description: 'Build end-to-end web applications from database architecture to frontend interfaces. You will work on diverse projects including SaaS platforms, eCommerce stores, and custom business applications.',
    requirements: 'At least 3 years of full stack experience. Proficiency with Node.js, React/Next.js, PostgreSQL or MySQL. Experience with cloud services (AWS, Vercel). Understanding of API design and database optimization.',
    isActive: true,
  },
  */
];

export function getActiveJobs(): JobListing[] {
  return staticJobs.filter((j) => j.isActive);
}
