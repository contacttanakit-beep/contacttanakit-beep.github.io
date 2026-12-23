// The only place projects are listed. Order does not matter: pages sort by date.
// `featured: true` also shows it on the home page (the newest 5 are used).
export interface Project {
  name: string;
  date: string; // 'YYYY-MM', or just 'YYYY' for something that ran all year
  description: string;
  link?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    name: 'Certrace',
    date: '2026',
    description: 'An AI platform that helps Thai exporters collect, verify and report carbon data for EU rules. I’m a co-founder and lead business development. 1st runner-up at GSEA Thailand 2026–27.',
    featured: true,
  },
  {
    name: 'Visa interview simulator, Tripforge',
    date: '2026-12',
    description: 'Thai and English screens for an AI that lets people practise a US visa interview. I build them in React Native and Next.js as an intern.',
    featured: true,
  },
  {
    name: 'Canva Thailand growth strategy',
    date: '2026-08',
    description: 'A plan to turn more small businesses into Canva Pro customers. I led the team to the national semifinals of The Challenger: top 20 of 306.',
    featured: true,
  },
  {
    name: 'Pay Lock',
    date: '2026-07',
    description: 'A bank-held escrow for shopping on social media: the seller is paid only after the buyer confirms delivery. Top 50 of 306 teams at the National ITMX Fintech Bootcamp.',
    featured: true,
  },
  {
    name: 'MK 299 Buffet strategy',
    date: '2026-04',
    description: 'A plan to grow the MK Restaurants buffet to 200 branches. I led the team to the final of Chulalongkorn Case Discovery: top 20 of 400.',
    featured: true,
  },
  {
    name: 'Grab Ngan Wat',
    date: '2025-11',
    description: 'A digital night market inside the Grab app that helps people find small, lesser-known shops. I led the team in the IdeaSparks Challenge.',
  },
  {
    name: 'TreasureUp',
    date: '2025-08',
    description: 'A gold-saving game for TrueMoney’s Gen Z users. I led the team to the final of The Challenger with Ascend Money: top 20 of 284.',
  },
];

// A year on its own counts as the end of that year.
const order = (p: Project) => (p.date.length === 4 ? `${p.date}-99` : p.date);
export const allProjects = [...projects].sort((a, b) => order(b).localeCompare(order(a)));
export const featuredProjects = allProjects.filter((p) => p.featured).slice(0, 5);

export const formatDate = (date: string) =>
  date.length === 4
    ? date
    : new Date(`${date}-01T00:00:00Z`).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
