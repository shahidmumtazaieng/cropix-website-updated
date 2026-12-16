import { plantsData, PlantDetail } from '../components/BotanicalsSection';
import { productCatalog, ProductItem } from '../components/ProductsSection';
import { agriSolutions, AgriSolutionItem } from '../components/AgricultureSection';
import { initiatives, BioRefineryInitiative } from '../components/BioRefinerySection';
import { verifiedArticles, NewsArticle } from '../components/CropixNews';
import { TESTIMONIALS, TestimonialItem } from '../components/PartnerTestimonialsSection';
import { FAQ_DATA, FAQItem } from '../components/FAQSection';
import { BlogPost } from '../components/BlogArticleModal';
import { SOCIAL_PULSE_POSTS, SocialPulsePost } from './socialPulseData';
import { ROADMAP_MILESTONES, RoadmapMilestone } from './strategicRoadmapData';
import { INDUSTRY_GLOSSARY_TERMS, GlossaryTerm } from './industryGlossaryData';
import cargoImg from '../assets/images/cargo_global_trade_1792084512810.jpg';
import dehydratedFruitsImg from '../assets/images/dehydrated_fruits_assortment_1797345268566.jpg';

export type SearchResultType = 'botanical' | 'product' | 'agriculture' | 'biorefinery' | 'news' | 'testimonial' | 'faq' | 'blog' | 'social' | 'roadmap';

export interface SearchIndexItem {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  tags: string[];
  targetSection: string;
  image?: string;
  originalData: PlantDetail | ProductItem | AgriSolutionItem | BioRefineryInitiative | NewsArticle | TestimonialItem | FAQItem | BlogPost | SocialPulsePost | RoadmapMilestone | GlossaryTerm;
}

export const getSearchIndex = (): SearchIndexItem[] => {
  const botanicals: SearchIndexItem[] = plantsData.map((plant) => ({
    id: `botanical-${plant.id}`,
    type: 'botanical',
    title: plant.name,
    subtitle: plant.botanicalName,
    category: 'Botanical Resources',
    description: plant.summary,
    tags: [
      ...plant.applications,
      ...plant.commercialApplications,
      plant.sourcingOpportunities,
      'botanical',
      'extract',
      'organic',
      'phytochemical',
    ],
    targetSection: '#botanicals',
    image: plant.image,
    originalData: plant,
  }));

  const products: SearchIndexItem[] = productCatalog.map((prod) => ({
    id: `product-${prod.id}`,
    type: 'product',
    title: prod.title,
    subtitle: prod.categoryName,
    category: 'Finished Products',
    description: prod.description,
    tags: [
      ...prod.features,
      ...prod.partnershipTypes,
      ...prod.specs.map((s) => `${s.label}: ${s.value}`),
      'product',
      'consumer',
      'hygiene',
      'janitorial',
      'dispenser',
      'oem',
    ],
    targetSection:
      prod.id === 'prod-farm-hygiene-dispenser' || prod.id === 'prod-divine-dispensers'
        ? '#stainless-steel-dispensers'
        : '#products',
    image: prod.image,
    originalData: prod,
  }));

  const agriculture: SearchIndexItem[] = agriSolutions.map((agri) => ({
    id: `agri-${agri.id}`,
    type: 'agriculture',
    title: agri.title,
    subtitle: agri.category,
    category: 'Agricultural Solutions',
    description: agri.desc,
    tags: [
      agri.applications,
      'agriculture',
      'crop nutrition',
      'biofertilizer',
      'rhizosphere',
      'microbial',
      'soil conditioning',
      'organic fertilizer',
      'agronomy',
    ],
    targetSection: '#agriculture',
    originalData: agri,
  }));

  const bioRefinery: SearchIndexItem[] = initiatives.map((bio) => ({
    id: `bioref-${bio.id}`,
    type: 'biorefinery',
    title: bio.title,
    subtitle: `Status: ${bio.status}`,
    category: 'Bio-Refinery & Circular Packaging',
    description: bio.summary,
    tags: [
      ...bio.points,
      'biorefinery',
      'packaging',
      'crockery',
      'molded fiber',
      'bagasse',
      'wheat straw',
      'compostable',
      'biodegradable',
      'circular economy',
      'biofuel',
    ],
    targetSection: '#biorefinery',
    originalData: bio,
  }));

  const news: SearchIndexItem[] = verifiedArticles.map((article) => ({
    id: `news-${article.id}`,
    type: 'news',
    title: article.title,
    subtitle: `${article.source} · ${article.date}`,
    category: `News: ${article.category}`,
    description: article.summary,
    tags: [
      article.commercialOpportunity,
      article.source,
      article.date,
      article.readTime,
      article.category,
      'trade news',
      'cargo',
      'logistics',
      'export',
      'intel',
      'report',
    ],
    targetSection: '#news',
    image: article.image,
    originalData: article,
  }));

  const testimonials: SearchIndexItem[] = TESTIMONIALS.map((test) => ({
    id: `testimonial-${test.id}`,
    type: 'testimonial',
    title: `${test.author} · ${test.company}`,
    subtitle: `${test.role} · ${test.location}`,
    category: `Partner Review: ${test.categoryLabel}`,
    description: test.quote,
    tags: [
      test.author,
      test.company,
      test.location,
      test.role,
      test.categoryLabel,
      test.scopeOfPartnership,
      test.keyMetric.label,
      test.keyMetric.value,
      ...test.certifications,
      'partner testimonial',
      'client review',
      'endorsement',
      'corporate credibility',
    ],
    targetSection: '#testimonials',
    image: test.avatar,
    originalData: test,
  }));

  const faqs: SearchIndexItem[] = FAQ_DATA.map((faq) => ({
    id: `faq-${faq.id}`,
    type: 'faq',
    title: faq.question,
    subtitle: `${faq.categoryLabel} · ${faq.highlightTag || 'B2B Trade Question'}`,
    category: `FAQ: ${faq.categoryLabel}`,
    description: faq.answer,
    tags: [
      faq.categoryLabel,
      faq.highlightTag || '',
      'faq',
      'frequently asked questions',
      'trade operations',
      'commercial terms',
      'moq',
      'incoterms',
      'aloe vera',
      'certifications',
    ],
    targetSection: '#faq',
    originalData: faq,
  }));

  const blogSeed = [
    {
      id: 'blog-aloe-1',
      title: 'Phytochemical Quantification of Acemannan Polysaccharides in Arid-Zone Aloe Barbadensis Miller',
      author: 'Dr. Sana Tariq',
      institution: 'University of the Punjab',
      category: 'Aloe Vera & Polysaccharides',
      abstract: 'HPLC and 1H-NMR spectroscopy demonstrated an average acemannan yield of 11.4% dry weight, with aloin concentrations remaining well below 7.5 ppm.',
      tags: ['HPLC', 'Acemannan', 'Aloe Barbadensis', 'Polysaccharides'],
    },
    {
      id: 'blog-neem-1',
      title: 'Optimizing Azadirachtin Retention in Cold-Pressed Neem Seed Kernel Extraction for Scalable Bio-Pesticides',
      author: 'Prof. Marcus Vance',
      institution: 'IIBPC',
      category: 'Neem & Bio-Protection',
      abstract: 'Maintaining mechanical hydraulic screw temperature below 42°C preserves 94.2% of native limonoids in Azadirachta indica seed oil.',
      tags: ['Azadirachtin', 'Neem Oil', 'Bio-Pesticides', 'Limonoids'],
    },
    {
      id: 'blog-moringa-1',
      title: 'Bio-Coagulant Mechanisms of Moringa Oleifera Seed Cationic Proteins in Industrial Process Water Remediation',
      author: 'Eng. Elena Rostova',
      institution: 'Eco-Hydrology Research Institute',
      category: 'Moringa & Plant Nutrition',
      abstract: 'Defatted moringa seed cake achieved a 94.6% turbidity reduction and 88% reduction in suspended solids in agro-industrial wastewater.',
      tags: ['Moringa Oleifera', 'Cationic Protein', 'Water Remediation', 'Natural Coagulant'],
    },
    {
      id: 'blog-stevia-1',
      title: 'Rebaudioside-A & Glycoside Accumulation Dynamics in Drip-Irrigated Stevia Rebaudiana across Semi-Arid Alluvial Soils',
      author: 'Dr. Hamza Malik',
      institution: 'Institute of Agricultural Sciences',
      category: 'Stevia & Natural Sweeteners',
      abstract: 'Supplementing potassium humate at vegetative branch initiation boosts total foliar steviol glycoside concentration by 28.4%.',
      tags: ['Stevia Rebaudiana', 'Rebaudioside-A', 'Drip Fertigation', 'Natural Sweeteners'],
    },
  ];

  const blogs: SearchIndexItem[] = blogSeed.map((b) => ({
    id: `blog-${b.id}`,
    type: 'blog',
    title: b.title,
    subtitle: `${b.author} · ${b.institution}`,
    category: `Research: ${b.category}`,
    description: b.abstract,
    tags: [...b.tags, b.author, b.institution, 'research paper', 'monograph', 'botanical blog', 'whitepaper', 'study'],
    targetSection: '#blog',
    originalData: b as unknown as BlogPost,
  }));

  const socialItems: SearchIndexItem[] = SOCIAL_PULSE_POSTS.map((post) => ({
    id: `social-${post.id}`,
    type: 'social',
    title: post.title,
    subtitle: `${post.authorName} (${post.platform.toUpperCase()})`,
    category: `Social Radar: ${post.topicLabel}`,
    description: post.content,
    tags: [...post.hashtags, post.authorName, post.authorHandle, post.platform, 'social media', 'feed', 'pulse', 'live trade'],
    targetSection: '#social-pulse',
    image: post.imageUrl,
    originalData: post,
  }));

  const roadmapItems: SearchIndexItem[] = ROADMAP_MILESTONES.map((m) => ({
    id: `roadmap-${m.id}`,
    type: 'roadmap',
    title: m.title,
    subtitle: `${m.quarter} · ${m.pillarLabel}`,
    category: `Roadmap: ${m.pillarLabel}`,
    description: m.overview,
    tags: [m.year, m.quarter, m.pillarLabel, m.tagline, 'roadmap', 'expansion', 'r&d', 'infrastructure', 'strategy', 'timeline', 'future'],
    targetSection: '#roadmap',
    originalData: m,
  }));

  const ceoMessageItem: SearchIndexItem = {
    id: 'pillar-ceo-message',
    type: 'testimonial',
    title: 'Founder & CEO Message — Syed Irshad Husaain Shah Bukhari',
    subtitle: 'Strategic Purpose & Corporate Vision · Cropix International, Bio-Refinery & News',
    category: 'Executive Leadership',
    description: 'Executive address from Founder & CEO Syed Irshad Husaain Shah Bukhari on translating Indus Basin agrarian wealth into high-value bio-commodities, zero-waste bio-refining, and commercial economic intelligence.',
    tags: ['ceo', 'founder', 'syed irshad', 'bukhari', 'irshad', 'executive', 'leadership', 'message', 'cropix international', 'bio-refinery', 'cropix news', 'vision'],
    targetSection: '#ceo-message',
    image: '/assets/aistudio/My_Pic_ebac73b7.jpeg',
    originalData: {
      id: 'ceo-message',
      author: 'Syed Irshad Husaain Shah Bukhari',
      role: 'Founder & Chief Executive Officer',
      company: 'Cropix International (SMC Pvt.) Ltd.',
      location: 'Pakistan & Global Corridors',
      countryCode: 'PK',
      category: 'botanicals',
      categoryLabel: 'Corporate Leadership',
      avatar: '/assets/aistudio/My_Pic_ebac73b7.jpeg',
      quote: 'Our mission is to translate the fertile heritage of the Indus Basin into globally verified bio-products, zero-waste circular manufacturing, and economic intelligence.',
      highlightText: 'Strategy. Growth. Success.',
      keyMetric: {
        label: 'Enterprise Growth',
        value: '100% Traceable',
      },
      scopeOfPartnership: 'Corporate Leadership & Governance',
      certifications: ['SECP Registered', 'FBR NTN Verified', 'ISO 22716 GMP'],
      verifiedYear: '2026',
    },
  };

  const calculatorItem: SearchIndexItem = {
    id: 'tool-trade-calculator',
    type: 'agriculture',
    title: 'Trade & Export Freight Calculator',
    subtitle: 'Shipping Volumes, Reefer Containers & CIF Cost Estimator',
    category: 'Commercial Trade Tools',
    description: 'Interactive export calculator to estimate container packing, CBM volume, transit days, and landed CIF costs for bulk Aloe Vera, Moringa, Neem, and essential oils.',
    tags: ['calculator', 'export', 'shipping', 'freight', 'ocean', 'cif', 'fob', 'container', 'reefer', 'packaging', 'cbm', 'trade', 'ports', 'jebel ali', 'rotterdam'],
    targetSection: '#trade-calculator',
    originalData: {
      id: 'tool-trade-calculator',
      title: 'Trade & Export Freight Calculator',
      category: 'Commercial Trade Desk',
      desc: 'Estimate shipping volumes and landed costs for botanical raw materials based on destination regions.',
      applications: 'Container shipping planning and trade procurement.',
    },
  };

  const cargoCostCalculatorItem: SearchIndexItem = {
    id: 'tool-cargo-cost-calculator',
    type: 'news',
    title: 'Trade Export Cost Calculator (D3.js)',
    subtitle: 'Shipping Costs by Weight Classes & Maritime Nautical Distance',
    category: 'Trade & Cargo Logistics',
    description: 'Dynamic D3.js trade export cost calculator modeling shipping costs and landed CIF tariffs across global seaports, nautical mile distances, and cargo weight classes (1 MT to 50 MT).',
    tags: ['calculator', 'cargo', 'shipping cost', 'distance', 'weight class', 'nautical miles', 'freight', 'd3', 'd3.js', 'seaports', 'jebel ali', 'rotterdam', 'hamburg', 'los angeles', 'shanghai'],
    targetSection: '#cargo-cost-calculator',
    originalData: {
      id: 'tool-cargo-cost-calculator',
      title: 'Trade Export Cost Calculator (D3.js)',
      category: 'Cargo & Logistics',
      source: 'Cropix Maritime Logistics Engine',
      date: '2026',
      summary: 'Dynamic D3.js trade export cost calculator modeling shipping costs and landed CIF tariffs across global seaports, nautical mile distances, and cargo weight classes.',
      commercialOpportunity: 'Identify break-even volume and route freight optimization across global ocean corridors.',
      image: cargoImg,
      readTime: 'Interactive Tool',
    },
  };

  const glossaryItems: SearchIndexItem[] = INDUSTRY_GLOSSARY_TERMS.map((g) => ({
    id: `glossary-${g.id}`,
    type: g.category === 'biorefinery' ? 'biorefinery' : 'botanical',
    title: g.term,
    subtitle: g.scientificOrTradeName || g.categoryLabel,
    category: `Glossary: ${g.categoryLabel}`,
    description: g.shortDefinition,
    tags: [g.term, g.categoryLabel, ...(g.scientificOrTradeName ? [g.scientificOrTradeName] : []), ...g.associatedCropsOrMaterials, 'glossary', 'definition', 'technical term'],
    targetSection: g.category === 'biorefinery' ? '#biorefinery' : '#botanicals',
    originalData: g,
  }));

  const stainlessDispensersSubsectionItem: SearchIndexItem = {
    id: 'subsection-stainless-dispensers',
    type: 'product',
    title: 'Stainless Steel Soap Dispensers & Closed-Loop PET System',
    subtitle: 'Commercial & Agricultural Hygiene Engineering',
    category: 'Facility Hygiene',
    description: 'Refillable Grade 304 stainless steel soap and sanitizer dispensers paired with standardized 1-Litre Disposable PET bottles for zero microbial cross-contamination and 85% plastic waste reduction.',
    tags: [
      'stainless steel',
      'soap dispenser',
      'disposable pet',
      'refillable system',
      'pet bottle',
      'farm hygiene',
      'biosecurity',
      'cleaner',
      'sanitizer',
      'aisi 304',
      'divine',
      'hand wash',
      'push pump',
    ],
    targetSection: '#stainless-steel-dispensers',
    image: '/assets/aistudio/SS_Dispensors_f3f1e84d.jpeg',
    originalData: productCatalog.find((p) => p.id === 'prod-farm-hygiene-dispenser') || productCatalog[0],
  };

  const sustainabilityDashboardItem: SearchIndexItem = {
    id: 'dashboard-sustainability-impact',
    type: 'biorefinery',
    title: 'Sustainability Impact Dashboard (D3)',
    subtitle: 'Carbon Footprint Reduction & Waste Diversion Analytics',
    category: 'Circular Bio-Economy ESG',
    description: 'Interactive D3.js dashboard tracking 14,850+ MT CO2e avoided and 8,240 MT agro-residues diverted across Cropix bio-refinery processes and Indus Basin agricultural pillars.',
    tags: [
      'sustainability',
      'carbon footprint reduction',
      'waste diverted',
      'd3',
      'chart',
      'esg',
      'greenhouse gas',
      'co2',
      'co2e',
      'emissions',
      'bagasse upcycling',
      'stubble burning',
      'bio-fertilizer',
      'circular economy',
      'lca',
      'scope 3',
      'simulator',
      'calculator',
    ],
    targetSection: '#sustainability-dashboard',
    originalData: initiatives[0],
  };

  const waterConservationDashboardItem: SearchIndexItem = {
    id: 'dashboard-water-conservation',
    type: 'biorefinery',
    title: 'Bio-Refinery Water Conservation Telemetry (Recharts)',
    subtitle: 'Year-Over-Year Closed-Loop Hydrology & Water Stewardship',
    category: 'Circular Bio-Economy ESG',
    description: 'Interactive Recharts visualization tracking 1.0+ Billion litres of water conserved across counter-current bagasse washing, aloe botanical cellular recovery, and MBR closed-loop recycling.',
    tags: [
      'water conservation',
      'water',
      'hydrology',
      'recharts',
      'zero liquid discharge',
      'zld',
      'aquifer',
      'aloe cellular water',
      'bagasse washing',
      'closed-loop',
      'recycling rate',
      'freshwater intensity',
      'water stewardship',
      'esg',
      'indus basin',
    ],
    targetSection: '#water-conservation',
    originalData: initiatives[0],
  };

  const dehydratedProduceSubsectionItem: SearchIndexItem = {
    id: 'subsection-dehydrated-produce',
    type: 'biorefinery',
    title: 'Organic Dehydrated Fruits & Vegetables',
    subtitle: 'Solar-Hybrid Preservation · Slices, Flakes & Micro-Milled Powders',
    category: 'Bio-Refinery Value Addition',
    description:
      'Low-temperature solar-hybrid dehydrated organic fruits (mango, apple, orange, fig, strawberry), crisp culinary vegetable flakes (spinach, carrot, beetroot, tomato, bell pepper, ginger), and 80–120 mesh nutrient powders with zero sulfites.',
    tags: [
      'dehydrated fruits',
      'dehydrated vegetables',
      'dried mango',
      'dried apple',
      'dried tomato',
      'spinach flakes',
      'beetroot powder',
      'vegetable powder',
      'fruit powder',
      'solar dehydration',
      'organic dried',
      'bio-refinery',
    ],
    targetSection: '#bioref-dehydrated-produce',
    image: dehydratedFruitsImg,
    originalData: initiatives.find((i) => i.id === 'dehydrated-produce') || initiatives[0],
  };

  const nicfPartnerItem: SearchIndexItem = {
    id: 'partner-nicf',
    type: 'roadmap',
    title: 'NICF — National Incubation Center Faisalabad',
    subtitle: 'Partners & Backed By · Funded by Ignite, MoITT',
    category: 'Institutional Partners & Backed By',
    description:
      'Venture incubation and commercialization partner funded by Ignite National Technology Fund (MoITT), supporting Cropix International clean-tech scaling, export readiness, and circular bio-refinery governance.',
    tags: [
      'nicf',
      'nic faisalabad',
      'national incubation center',
      'ignite',
      'moitt',
      'backed by',
      'partner',
      'incubation',
      'clean-tech',
    ],
    targetSection: '#partners-backed-by',
    image: '/assets/aistudio/Niche_Faisalabad_Green_Logo_531e1a6d.png',
    originalData: ROADMAP_MILESTONES[0],
  };

  const uafPartnerItem: SearchIndexItem = {
    id: 'partner-uaf',
    type: 'roadmap',
    title: 'UAF — University of Agriculture, Faisalabad',
    subtitle: 'Partners & Backed By · Agronomy & Phytochemical Research Partner',
    category: 'Institutional Partners & Backed By',
    description:
      'Premier agricultural and botanical research partner supporting Aloe Barbadensis Miller cultivation protocols, microbial biofertilizer trials, phytochemical assays, and agro-residue bio-refinery validation.',
    tags: [
      'uaf',
      'university of agriculture faisalabad',
      'faisalabad',
      'backed by',
      'partner',
      'agronomy',
      'phytochemistry',
      'research',
      'academic',
    ],
    targetSection: '#partners-backed-by',
    image: '/assets/aistudio/University_of_Agriculture_Faisalabad_Emblem_f5f715ac.png',
    originalData: ROADMAP_MILESTONES[0],
  };

  return [
    ...botanicals,
    ...products,
    ...agriculture,
    ...bioRefinery,
    ...news,
    ...testimonials,
    ...faqs,
    ...blogs,
    ...socialItems,
    ...roadmapItems,
    calculatorItem,
    cargoCostCalculatorItem,
    ceoMessageItem,
    stainlessDispensersSubsectionItem,
    dehydratedProduceSubsectionItem,
    sustainabilityDashboardItem,
    waterConservationDashboardItem,
    nicfPartnerItem,
    uafPartnerItem,
    ...glossaryItems,
  ];
};
