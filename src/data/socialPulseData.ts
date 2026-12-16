import aloeImg from '../assets/images/botanical_aloe_vera_1792084493460.jpg';
import biofertilizerImg from '../assets/images/agriculture_biofertilizer_1792084495823.jpg';
import biorefineryImg from '../assets/images/biorefinery_sustainable_1792084495304.jpg';
import cargoImg from '../assets/images/cargo_global_trade_1792084512810.jpg';
import moringaImg from '../assets/images/botanical_moringa_plant_1792692086135.jpg';
import neemImg from '../assets/images/botanical_neem_plant_1792692087024.jpg';

export type SocialPlatform = 'linkedin' | 'twitter' | 'youtube' | 'instagram';
export type SocialTopic = 'all' | 'botanicals' | 'biofertilizers' | 'biorefinery' | 'logistics';

export interface SocialPulsePost {
  id: string;
  platform: SocialPlatform;
  authorName: string;
  authorHandle: string;
  authorAvatarText: string;
  verified: boolean;
  timestamp: string;
  topic: SocialTopic;
  topicLabel: string;
  title: string;
  content: string;
  imageUrl: string;
  imageCaption: string;
  stats: {
    likes: number;
    reposts: number;
    comments: number;
    views: string;
  };
  hashtags: string[];
  tradeImplication: string;
  sourceUrl: string;
  isPinned?: boolean;
}

export const SOCIAL_PULSE_POSTS: SocialPulsePost[] = [
  {
    id: 'post-1',
    platform: 'linkedin',
    authorName: 'Cropix Agricultural Trade Desk',
    authorHandle: '@CropixAgriIntel',
    authorAvatarText: 'CX',
    verified: true,
    timestamp: '24m ago',
    topic: 'botanicals',
    topicLabel: 'Aloe Vera & Botanicals',
    title: 'Harvest Yield: Aloe Barbadensis Miller Acemannan Concentrations Peak at 18.4%',
    content:
      "Field laboratories across our canal-fed arid tracts report record-high bio-active polysaccharide fractions in our October Aloe Barbadensis harvest. Direct cold-process stabilization is maintaining 99.2% aloin-free purity for pharmaceutical and cosmetics grade exports. Pre-bookings open for EU & GCC freight consolidation.",
    imageUrl: aloeImg,
    imageCaption: 'Cold-press stabilization unit processing harvest batch CX-AL-902 in Lahore facility',
    stats: {
      likes: 418,
      reposts: 86,
      comments: 34,
      views: '14.2K',
    },
    hashtags: ['#AloeVeraExport', '#BotanicalExtracts', '#Acemannan', '#PharmaGrade', '#IndusOrigin'],
    tradeImplication:
      'Acemannan concentrations above 15% qualify for top-tier skincare and nutraceutical premium pricing in European and Japanese markets.',
    sourceUrl: 'https://linkedin.com/company/cropix-international',
    isPinned: true,
  },
  {
    id: 'post-2',
    platform: 'twitter',
    authorName: 'Indus Basin Agronomy Watch',
    authorHandle: '@IndusAgroPulse',
    authorAvatarText: 'IB',
    verified: true,
    timestamp: '1h ago',
    topic: 'biofertilizers',
    topicLabel: 'Biofertilizers & Soil Health',
    title: 'Liquid Seaweed & Fulvic Potassium Synergies Counter Desert Salinity Stress',
    content:
      'Multi-season field trials with Cropix Crop Tonic Ultra reveal a 38% reduction in root osmotic shock across saline cotton and citrus belts. Replacing chemical NPK overdosing with humic-algal chelation restored beneficial rhizosphere microbial density within 21 days.',
    imageUrl: biofertilizerImg,
    imageCaption: 'Microbial rhizome colonisation trial at Multan Agricultural Research Station',
    stats: {
      likes: 632,
      reposts: 194,
      comments: 52,
      views: '28.9K',
    },
    hashtags: ['#RegenerativeAg', '#SoilSalinity', '#Biofertilizers', '#SustainableFarming', '#CropYield'],
    tradeImplication:
      'Lower chemical salt inputs enable commercial farms to achieve EU pesticide-free residue thresholds required for high-value botanical export crops.',
    sourceUrl: 'https://x.com/cropix_intel',
  },
  {
    id: 'post-3',
    platform: 'youtube',
    authorName: 'Cropix Bio-Refinery Lab',
    authorHandle: '@CropixBioRefinery',
    authorAvatarText: 'BR',
    verified: true,
    timestamp: '3h ago',
    topic: 'biorefinery',
    topicLabel: 'Bio-Refinery & Molded Fiber',
    title: 'WATCH: 100% Bagasse & Rice Straw Molded Food Packaging Factory Pilot Run',
    content:
      'Full facility tour: How agricultural crop residue transforms into water-resistant, microwaveable catering bowls and egg cartons. Zero fluorochemicals (PFAS-free), degrading within 90 days in home compost. Now accepting bulk OEM custom tooling orders for hospitality distributors.',
    imageUrl: biorefineryImg,
    imageCaption: 'Video Dispatch · 1080p · 6m 42s · Thermoforming high-density molded pulp trays',
    stats: {
      likes: 1250,
      reposts: 310,
      comments: 128,
      views: '45.1K',
    },
    hashtags: ['#CircularEconomy', '#BioPackaging', '#PlasticFree', '#MoldedFiber', '#GreenIndustry'],
    tradeImplication:
      'With impending single-use plastic bans across GCC and UK, biodegradable agricultural tableware offers high margin potential for regional distributors.',
    sourceUrl: 'https://youtube.com',
  },
  {
    id: 'post-4',
    platform: 'linkedin',
    authorName: 'Maritime Agri-Cargo & Freight Desk',
    authorHandle: '@AgriFreightTracker',
    authorAvatarText: 'MC',
    verified: true,
    timestamp: '5h ago',
    topic: 'logistics',
    topicLabel: 'Port Logistics & Cargo Trade',
    title: 'Reefer Container Freight Update: Karachi/Port Qasim to Jebel Ali & Rotterdam Rates Steady',
    content:
      'Weekly agro-logistics index: 40ft reefer rates on the Arabian Sea corridor holding flat at $1,450/TEU to UAE hubs. Cropix scheduled three consolidated consignments of cold-pressed Moringa oleifera and dehydrated Neem leaf flakes departing this Thursday. Customs clearance transit average down to 36 hours.',
    imageUrl: cargoImg,
    imageCaption: 'Consolidated container vessel berthed at Port Qasim container terminal',
    stats: {
      likes: 529,
      reposts: 77,
      comments: 19,
      views: '18.6K',
    },
    hashtags: ['#MaritimeLogistics', '#AgriExport', '#ColdChain', '#JebelAliPort', '#FreightForecast'],
    tradeImplication:
      'Stable Arabian Sea reefer availability protects export margins for perishable and semi-processed botanical bulk cargo.',
    sourceUrl: 'https://linkedin.com',
  },
  {
    id: 'post-5',
    platform: 'instagram',
    authorName: 'Cropix Botanical Sanctuaries',
    authorHandle: '@cropix_botanicals',
    authorAvatarText: 'CS',
    verified: true,
    timestamp: '8h ago',
    topic: 'botanicals',
    topicLabel: 'Aloe Vera & Botanicals',
    title: 'Shade-Dried Moringa Oleifera Harvest: Retaining Chlorophyll & 28% Bioactive Protein',
    content:
      'Gentle solar convective drying at controlled 38°C preserves deep emerald hue and vital amino acids in our certified Moringa leaf crop. Zero chemical bleaching or fumigation. Export batches vacuum-sealed in 25kg multi-wall kraft foil drums.',
    imageUrl: moringaImg,
    imageCaption: 'Direct from the plantation: Clean sun-dappled Moringa leaves ready for precision dehydration',
    stats: {
      likes: 894,
      reposts: 142,
      comments: 63,
      views: '22.4K',
    },
    hashtags: ['#MoringaSuperfood', '#PureBotanicals', '#SolarDrying', '#OrganicHarvest', '#PlantExtracts'],
    tradeImplication:
      'High protein and nutrient retention allows food manufacturers to formulate functional beverage blends and daily dietary supplements.',
    sourceUrl: 'https://instagram.com',
  },
  {
    id: 'post-6',
    platform: 'twitter',
    authorName: 'Global Azadirachtin Standards Bureau',
    authorHandle: '@NeemBioStandards',
    authorAvatarText: 'NB',
    verified: true,
    timestamp: '12h ago',
    topic: 'biofertilizers',
    topicLabel: 'Biofertilizers & Soil Health',
    title: 'Neem Cake Organic Fertilizer Proven Effective Against Root-Knot Nematodes',
    content:
      'Field data confirms: Soil incorporation of cold-pressed Neem cake meal reduces nematode larvae by up to 72% while releasing slow-acting nitrogen and triterpenes. Essential biological shield for organic orchards and greenhouses transitioning away from chemical fumigants.',
    imageUrl: neemImg,
    imageCaption: 'High-azadirachtin Neem leaves and crushed seed cake for organic crop protection',
    stats: {
      likes: 377,
      reposts: 91,
      comments: 28,
      views: '16.8K',
    },
    hashtags: ['#NeemOil', '#OrganicAgriculture', '#BioPesticide', '#SoilHealth', '#NematodeControl'],
    tradeImplication:
      'Natural pest deterrent certified for organic farming provides commercial orchardists with high ROI natural soil conditioning.',
    sourceUrl: 'https://x.com',
  },
];
