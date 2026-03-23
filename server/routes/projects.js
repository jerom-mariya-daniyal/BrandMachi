import express from 'express';

const router = express.Router();

const projects = [
  {
    _id: '1',
    title: 'Aura Branding',
    category: 'Brand Identity',
    client: 'Aura Technologies',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
    description: 'A complete brand identity overhaul for Aura Technologies — a next-gen SaaS startup. We crafted a visual language that communicates innovation, trust, and forward-thinking design across all touchpoints.',
    challenge: 'Aura needed to stand out in the crowded B2B SaaS market while maintaining approachability. Their previous branding felt generic and failed to convey the sophistication of their AI-powered platform.',
    solution: 'We developed a dynamic brand system built around an evolving gradient motif, symbolizing transformation. The identity scales from digital interfaces to print collateral with seamless consistency.',
    techStack: ['Figma', 'Illustrator', 'After Effects', 'Brand Guidelines'],
    gallery: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1586717799252-bd134f5c8e24?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=2000&auto=format&fit=crop'
    ]
  },
  {
    _id: '2',
    title: 'Apex Web Design',
    category: 'UI/UX Design',
    client: 'Apex Ventures',
    year: '2025',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2000&auto=format&fit=crop',
    description: 'A premium web experience for Apex Ventures — a venture capital firm investing in deep-tech startups. The site blends editorial elegance with data-rich interactivity to showcase their portfolio.',
    challenge: 'Apex needed a digital presence that felt as prestigious as their investment portfolio, while remaining fast and accessible. The existing site was outdated and lacked credibility.',
    solution: 'We built a bespoke Next.js site with smooth scroll animations, interactive portfolio maps, and a CMS-driven blog. The minimal black-and-white palette highlights content over chrome.',
    techStack: ['Next.js', 'React', 'Framer Motion', 'Figma', 'Sanity CMS', 'Vercel'],
    gallery: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2000&auto=format&fit=crop'
    ]
  },
  {
    _id: '3',
    title: 'NexGen Campaign',
    category: 'Digital Marketing',
    client: 'NexGen Health',
    year: '2024',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
    description: 'A full-funnel digital marketing campaign for NexGen Health that 3x\'d qualified leads in 90 days. We combined paid media, SEO, and content strategy into a unified growth engine.',
    challenge: 'NexGen Health had strong clinical outcomes but low brand awareness in a competitive wellness market. Their CAC was unsustainably high and conversion rates were below industry benchmarks.',
    solution: 'We launched a multi-channel strategy: Google Ads with hyper-targeted long-tail keywords, retargeting funnels on Meta, and a content hub that ranked for 50+ high-intent keywords within 3 months.',
    techStack: ['Google Ads', 'Meta Ads', 'SEMrush', 'Google Analytics', 'HubSpot', 'WordPress'],
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2000&auto=format&fit=crop'
    ]
  },
  {
    _id: '4',
    title: 'Pulse Social',
    category: 'Social Media',
    client: 'Pulse Fitness',
    year: '2024',
    imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2000&auto=format&fit=crop',
    description: 'A social-first brand strategy for Pulse Fitness that grew their Instagram from 2K to 85K followers in 6 months and built a thriving online fitness community.',
    challenge: 'Pulse Fitness had great in-person energy but zero social media presence. They needed to translate their gym culture into scroll-stopping digital content that drives membership sign-ups.',
    solution: 'We designed a content system mixing UGC, Reels, and branded templates. Combined with targeted paid social and influencer partnerships, we turned Pulse into a local social media powerhouse.',
    techStack: ['Content Strategy', 'Instagram', 'TikTok', 'Canva', 'Meta Business Suite', 'Influencer Outreach'],
    gallery: [
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=2000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563986768609-322da13575f2?q=80&w=2000&auto=format&fit=crop'
    ]
  }
];

router.get('/', async (req, res) => {
  try {
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch projects' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const project = projects.find(p => p._id === req.params.id);
    if (!project) return res.status(404).json({ success: false, error: 'Project not found' });
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch project' });
  }
});

export default router;
