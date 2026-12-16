import React, { useState } from 'react';
import {
  Package,
  Sparkles,
  Droplets,
  Building2,
  Shield,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Images,
  ExternalLink,
  Sprout,
  Recycle,
  Leaf,
  FlaskConical,
  ShieldCheck,
  RefreshCw,
  Lock,
  Check,
  QrCode,
} from 'lucide-react';
import { SmartImage } from './SmartImage';
import bioBagsImg from '../assets/images/cropix_biodegradable_bags_1792905998733.jpg';
import bioCrockeryImg from '../assets/images/biodegradable_crockery_set_1792906000115.jpg';
import bioTabletImg from '../assets/images/biotablet_innovation_fertilizer_1792906001465.jpg';
import bioPesticideCompostImg from '../assets/images/biopesticides_biocompost_suite_1792906001312.jpg';
import aloeProcessedImg from '../assets/images/aloevera_processed_suite_1792906035416.jpg';
import aloePlantsImg from '../assets/images/aloevera_plants_seedlings_1792906036270.jpg';
import aloeFeedstockImg from '../assets/images/aloevera_feedstock_waste_1792906036149.jpg';
import bioRefineryImg from '../assets/images/biorefinery_sustainable_1792084495304.jpg';

// Product Item Definition
export interface ProductItem {
  id: string;
  category: 'facility-hygiene' | 'packaging-crockery' | 'bio-agri' | 'aloe-botanicals' | 'cosmetics';
  title: string;
  categoryName: string;
  badge?: string;
  image: string;
  gallery: string[];
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  partnershipTypes: string[];
  externalLink?: { url: string; label: string };
}

// Comprehensive Product Catalog Featuring All Requested Lines & Assets
export const productCatalog: ProductItem[] = [
  // 1. Integrated Commercial Facility Hygiene (FEATURING NEW UPLOADED PICTURE)
  {
    id: 'prod-divine-handwash-pallet',
    category: 'facility-hygiene',
    categoryName: 'Commercial Facility Hygiene & Supply',
    badge: 'Official Packaged Run',
    title: 'Divine Aloe Vera Hand Wash Liquid (12x 1L Shrink-Wrap Case)',
    image: '/assets/aistudio/WhatsApp_Image_2026-10-25_at_9.34.41_AM_c502a98b.jpeg',
    gallery: [
      '/assets/aistudio/WhatsApp_Image_2026-10-25_at_9.34.41_AM_c502a98b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.40_AM__1__9f794726.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM__1__a83f7d08.jpeg',
    ],
    description:
      'Official commercial packaged set of Divine Aloe Vera Hand Wash Liquid (12 x 1 Litre bottles). Formulated with pure cold-stabilized Indus Aloe Vera extracts, skin conditioning emollients, and antibacterial surfactants for high-volume corporate, healthcare, and hospitality washroom facilities. Bearing the Cropix International "Strategy. Growth. Success." seal.',
    features: [
      '12 x 1 Litre case shrink-wrapped for safe palletized domestic and export logistics',
      'Infused with Indus Valley Aloe Vera gel to prevent skin dryness during frequent washing',
      'High-foaming balanced pH formula compatible with manual and automatic refillable dispensers',
      'Cost-per-wash optimization designed for commercial facility supply contracts and wholesale distributors',
    ],
    specs: [
      { label: 'Unit Packaging', value: '12x 1-Litre Heavy PET Bottles' },
      { label: 'Case Weight', value: '12.8 kg Gross Pallet Case' },
      { label: 'Formulation', value: 'Aloe-Enriched Antibacterial Gel' },
      { label: 'Batch Standard', value: 'Halal & Commercial ISO Certified' },
    ],
    partnershipTypes: ['Facility Management Wholesalers', 'Hotel Chain Amenities', 'Institutional Supply Contracts'],
  },

  // 2. Cropix Biodegradable Shopping Bags & Packaging
  {
    id: 'prod-cropix-bio-bags',
    category: 'packaging-crockery',
    categoryName: 'Circular Packaging & Eco-Bags',
    badge: '100% Compostable',
    title: 'Cropix Bio-Degradable Shopping Bags & Compostable Packaging',
    image: bioBagsImg,
    gallery: [
      bioBagsImg,
      bioCrockeryImg,
    ],
    description:
      'Studio-engineered biodegradable shopping bags, kraft paper carrier totes, and compostable cassava-starch pouches custom-branded with the official Cropix logo. Developed to replace single-use polyethylene carrier bags across supermarkets, retail chains, and food-service delivery platforms.',
    features: [
      'Manufactured from plant-based cassava starch, corn starch, and certified compostable biopolymers',
      'Certified EN 13432 & ASTM D6400 home and industrial compostable (degrades in 90-180 days)',
      'High tensile strength with heat-sealed seams capable of carrying up to 12 kg payload',
      'Available in custom Pantone colors, soy-based ink printing, and varied bag styles (D-cut, T-shirt, Stand-Up)',
    ],
    specs: [
      { label: 'Raw Materials', value: 'Cassava Starch & PLA/PBAT Matrix' },
      { label: 'Degradation', value: 'Zero Microplastics (Non-Toxic)' },
      { label: 'Thickness', value: '25 to 60 Microns Custom' },
      { label: 'Branding', value: 'Water/Soy Inks with Cropix Crest' },
    ],
    partnershipTypes: ['Supermarket Chains', 'FMCG Retail Brands', 'E-commerce Fulfillment Importers'],
  },

  // 3. Biodegradable Crockery: Disposable & Reusable
  {
    id: 'prod-bio-crockery',
    category: 'packaging-crockery',
    categoryName: 'Circular Agro-Fiber Tableware',
    badge: 'Sugarcane Bagasse',
    title: 'Cropix Biodegradable Disposable & Reusable Agro-Crockery',
    image: bioCrockeryImg,
    gallery: [
      bioCrockeryImg,
      bioBagsImg,
    ],
    description:
      'Complete sustainable tableware suite made from thermoformed sugarcane bagasse and wheat straw fibers upcycled at the Cropix Bio-Refinery. Includes molded dinner plates, soup bowls, coffee cups with snap-fit fiber lids, and durable reusable composite dining ware.',
    features: [
      '100% PFAS-free, bleach-free organic molded fiber with superior structural rigidity',
      'Microwave safe up to 120°C and freezer safe down to -20°C with leak-resistant oil/water barrier',
      'Replaces polystyrene foam and plastic plates in commercial catering, aviation, and hospitality',
      'Composts into nutrient-rich organic soil amendment within 60 to 90 days in commercial facilities',
    ],
    specs: [
      { label: 'Feedstock', value: 'Sugarcane Bagasse & Wheat Straw' },
      { label: 'Safety', value: 'FDA & EU 1935/2004 Food Contact Safe' },
      { label: 'Thermal Range', value: '-20°C to +120°C' },
      { label: 'Item Suite', value: 'Plates, Bowls, Cups, Cutlery Sets' },
    ],
    partnershipTypes: ['Airlines & Rail Catering', 'Hospitality Groups', 'Institutional Food Service Distributors'],
  },

  // 4. Bio-Tablet: An Innovation Fertilizer
  {
    id: 'prod-bio-tablet',
    category: 'bio-agri',
    categoryName: 'Agricultural Innovation',
    badge: 'Patent-Pending Innovation',
    title: 'Bio-Tablet: Next-Gen Effervescent Slow-Release Fertilizer',
    image: bioTabletImg,
    gallery: [
      bioTabletImg,
      bioPesticideCompostImg,
    ],
    description:
      'A revolutionary agricultural breakthrough by Cropix Bio-Refinery. Bio-Tablet is an effervescent, cold-compressed bio-nutrient tablet containing live beneficial mycorrhizae, humic humates, fulvic acids, and chelated trace micro-minerals for rapid root absorption and precision soil revitalization.',
    features: [
      'Self-dissolving effervescent action in water creates uniform foliar or drip-irrigation feed in seconds',
      'Eliminates heavy liquid fertilizer shipping weight and plastic jug waste (1 blister pack treats 1,000L water)',
      'Stimulates deep root colonization, increasing drought resilience and nutrient uptake by up to 34%',
      'Available in specialized formulations for cash crops, fruit orchards, greenhouse vegetables, and nurseries',
    ],
    specs: [
      { label: 'Form Factor', value: '10g & 25g Effervescent Dissolving Tablets' },
      { label: 'Active Actives', value: 'Glomus Intraradices, Humic Acid >65%' },
      { label: 'Solubility', value: '100% Water Soluble (Zero Clogging)' },
      { label: 'Application', value: 'Drip, Foliar Spray, Soil Drench' },
    ],
    partnershipTypes: ['Commercial Agritech Distributors', 'Greenhouse Growers', 'Government Soil Restoration Projects'],
  },

  // 5. Bio-Fertilizers & Bio-Crop Supplements
  {
    id: 'prod-bio-fertilizer-supplements',
    category: 'bio-agri',
    categoryName: 'Biological Crop Nutrition',
    badge: 'Certified Organic Input',
    title: 'Cropix Bio-Fertilizers & Bio-Crop Growth Supplements',
    image: bioPesticideCompostImg,
    gallery: [
      bioPesticideCompostImg,
      bioTabletImg,
    ],
    description:
      'Advanced bio-stimulant suite comprising liquid organic bio-crop boosters, liquid humic extracts, and marine plant supplements. Engineered to rehabilitate depleted soil microbiomes, accelerate vegetative vigor, and buffer crops against heat stress in arid climates.',
    features: [
      'Cold-fermented botanical and humic extracts rich in auxins, cytokinins, and natural phytohormones',
      'Significantly lowers reliance on synthetic urea and chemical NPK by up to 30%',
      'Enhances chlorophyll synthesis and leaf surface photosynthesis across wheat, cotton, and horticulture',
      'Packaged in high-density recyclable 500ml, 5L, and 200L bulk drums for large agribusiness estates',
    ],
    specs: [
      { label: 'Types', value: 'Bio-Crop Boost Liquid & Bio-Grow Concentrate' },
      { label: 'Organic Matter', value: '>45% Active Biological Base' },
      { label: 'Microbial Count', value: '>1x10^9 CFU/ml Live Inoculant' },
      { label: 'Packaging', value: '500ml Dispenser, 5L Canister, 200L Drum' },
    ],
    partnershipTypes: ['Organic Farmers Co-ops', 'Agri-Input Distributors', 'Contract Farming Integrators'],
  },

  // 6. Bio-Pesticides and Bio-Compost (Solid & Liquid)
  {
    id: 'prod-biopesticide-compost',
    category: 'bio-agri',
    categoryName: 'Natural Plant Protection & Soil Regeneration',
    badge: 'Neem & Microbe Powered',
    title: 'Cropix Bio-Pesticides & Bio-Compost (Solid & Liquid Suite)',
    image: bioPesticideCompostImg,
    gallery: [
      bioPesticideCompostImg,
      aloeFeedstockImg,
    ],
    description:
      'Non-toxic crop protection and high-humus soil amendment manufactured from cold-pressed Azadirachta indica (Neem), botanical polyphenols, and thermo-stabilized organic bio-compost. Provides dual protection against chewing insects and fungal root pathogens with zero synthetic chemical residue.',
    features: [
      'Bio-Defend spray formulation containing natural azadirachtin (1500 ppm) repelling whiteflies, aphids, and mites',
      'Solid bio-compost enriched with vermicompost casts, humic fractions, and beneficial trichoderma fungi',
      'Liquid compost tea extract for rapid soil biology inoculation through center-pivot and drip lines',
      'Zero pre-harvest interval (PHI) and safe for pollinators, honeybees, and soil earthworms',
    ],
    specs: [
      { label: 'Active Compound', value: 'Pure Cold-Pressed Neem Azadirachtin' },
      { label: 'Compost C:N Ratio', value: 'Optimal 18:1 Stabilized Organic Carbon' },
      { label: 'Residue Standard', value: 'Zero Chemical MRL (Export Compliant)' },
      { label: 'Formats', value: '1L Spray Canister, 50kg Compost Sacks' },
    ],
    partnershipTypes: ['Export Vegetable Growers', 'Orchard & Vineyard Managers', 'Municipal Green Space Landscaping'],
  },

  // 7. Aloe Vera Processed Suite: Gel, Powder, Gum & Juice
  {
    id: 'prod-aloe-processed-suite',
    category: 'aloe-botanicals',
    categoryName: 'Indus Aloe Vera Processing',
    badge: 'Certified Purity >99.2%',
    title: 'Aloe Vera Gel, Spray-Dried Powder (200:1), Gum & Fresh Juice',
    image: aloeProcessedImg,
    gallery: [
      aloeProcessedImg,
      aloePlantsImg,
      aloeFeedstockImg,
    ],
    description:
      'The definitive Indus Valley industrial Aloe Vera processed extract range. Features cosmetic/food grade Aloe Vera Gel (>99.2% pure), ultra-potent 200:1 freeze-dried Aloe Powder (Acemannan >15%), natural bitter Aloe Gum resin extract, and pasteurized natural Aloe Juice for commercial cosmetic, beverage, and pharma manufacturing.',
    features: [
      'Aloe Vera Inner Fillet Gel (1X Liquid) cold-stabilized without chemical bleach or high-heat degradation',
      'Aloe Vera 200:1 Powder: 1 kilogram reconstitutes into 200 kilograms of single-strength pure gel',
      'Aloe Gum Extract: Concentrated natural exudate resin with dense aloin active profile for pharma use',
      'Pasteurized Aloe Juice: Raw cold-filtered single-strength botanical beverage base with pulp intact',
    ],
    specs: [
      { label: 'Gel Volume', value: '200L Food-Grade HDPE Aseptic Drums' },
      { label: 'Powder Spec', value: 'Acemannan >15%, 25kg Double-Foil Drum' },
      { label: 'Gum Extract', value: '100% Pure Indus Barbadensis Exudate' },
      { label: 'Dedicated Portal', value: 'www.aloevera.cropixintel.com' },
    ],
    partnershipTypes: ['Cosmetic Formulators', 'Functional Beverage Brands', 'Pharmaceutical Importers'],
    externalLink: {
      url: 'https://www.aloevera.cropixintel.com',
      label: 'Explore Complete Aloe Ecosystem at www.aloevera.cropixintel.com',
    },
  },

  // 8. Aloe Vera Plantation & Agronomy: Seedlings, Mature Plants & Fresh Leaves
  {
    id: 'prod-aloe-nursery-plants',
    category: 'aloe-botanicals',
    categoryName: 'Aloe Agronomy & Nursery',
    badge: 'Certified Mother Stock',
    title: 'Aloe Vera Seedlings, Mature Mother Plants & Fresh Harvested Leaves',
    image: aloePlantsImg,
    gallery: [
      aloePlantsImg,
      aloeProcessedImg,
    ],
    description:
      'Certified high-potency Aloe Barbadensis Miller propagation stock and freshly cut harvest. We supply rooted baby seedlings in biodegradable nursery pots for commercial plantation projects, robust mature mother plants with high sucker reproduction rates, and thick, glistening freshly harvested green leaves shipped in ventilated crates.',
    features: [
      'Healthy disease-free rooted seedlings (8-12 inches) with high survival rates across arid and sandy soils',
      'Mature mother plants (3+ years old) selected for peak gel viscosity and high polysaccharide synthesis',
      'Daily freshly harvested whole leaves (700g to 1.2kg per leaf) harvested at dawn to preserve bioactivity',
      'Turnkey contract cultivation packages including agronomy advisory, drip planning, and harvest buy-back agreements',
    ],
    specs: [
      { label: 'Seedlings', value: 'Rooted Pups in Peat/Fiber Biodegradable Pots' },
      { label: 'Fresh Leaves', value: 'Cratered 25kg Pallets (Ventilated Reefer)' },
      { label: 'Cultivar', value: 'Indus Aloe Barbadensis Miller (Acemannan High)' },
      { label: 'Portal', value: 'www.aloevera.cropixintel.com' },
    ],
    partnershipTypes: ['Commercial Aloe Plantations', 'Fresh Leaf Processors', 'Agricultural Developers'],
    externalLink: {
      url: 'https://www.aloevera.cropixintel.com',
      label: 'View Aloe Agronomy & Nursery at www.aloevera.cropixintel.com',
    },
  },

  // 9. Aloe Vera Feedstock & Agro-Residue Waste Material
  {
    id: 'prod-aloe-feedstock-waste',
    category: 'aloe-botanicals',
    categoryName: 'Circular Agro-Residue Feedstock',
    badge: 'Bio-Refinery Feedstock',
    title: 'Aloe Vera Post-Extraction Feedstock & Biomass Waste Material',
    image: aloeFeedstockImg,
    gallery: [
      aloeFeedstockImg,
      bioRefineryImg,
    ],
    description:
      'Industrial-scale volume of post-filleting Aloe Vera green rinds and fibrous pulp residue. Instead of discarded agricultural waste, this high-moisture biomass is segregated for bio-refinery conversion into organic livestock silage, anaerobic biomethane digestion, and high-potassium solid compost amendments.',
    features: [
      'Rich in natural trace minerals, calcium pectates, and lignocellulose fibers for biomass upcycling',
      'Processed through heavy-duty industrial dewatering conveyors for clean handling and transport',
      'Ideal feedstock for renewable biogas production, bio-char pyrolyzers, and organic mushroom cultivation',
      'Continuous daily bulk supply available directly from our central Indus Basin extraction plant',
    ],
    specs: [
      { label: 'Supply Form', value: 'Dewatered Coarse Biomass / Rind Shreds' },
      { label: 'Daily Output', value: '15 to 30 Metric Tons Daily Run-Rate' },
      { label: 'Moisture', value: '60% - 75% Controlled Dewatered' },
      { label: 'Applications', value: 'Bio-gas, Soil Compost, Feed Additive' },
    ],
    partnershipTypes: ['Bio-Energy Plants', 'Commercial Composting Operators', 'Livestock Feed Compounders'],
    externalLink: {
      url: 'https://www.aloevera.cropixintel.com',
      label: 'Feedstock Inquiries via www.aloevera.cropixintel.com',
    },
  },

  // 10. Divine Luxury Hair Care Line
  {
    id: 'prod-divine-haircare',
    category: 'cosmetics',
    categoryName: 'Personal Care & Hair Therapy',
    badge: 'Official Divine Line',
    title: 'Divine Botanical Hair Care & Nourishing Serum System',
    image: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM_b1dc80d4.jpeg',
    gallery: [
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM_b1dc80d4.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.29.28_AM__1__5019e7fd.jpeg',
    ],
    description:
      'Formulated with cold-pressed botanical lipids and nourishing herbal extracts. Featuring Divine Hair Conditioning Lotion (250ml), Divine Nourishing Hair Serum (100ml), and Gentle Botanical Hair Cleanser, formulated for premium retail distribution, boutique salons, and luxury hospitality backbars.',
    features: [
      'Divine Conditioning Lotion (250ml) with plant ceramides and natural Indus aloe moisture lock',
      'Divine Hair Serum (100ml) enriched with cold-pressed moringa oil for deep cuticle repair and shine',
      'Gentle plant-derived surfactant matrix free from parabens, harsh sulfates, and synthetic dyes',
      'Supplied in retail gift packaging and 5-litre bulk refilling canisters for professional salons',
    ],
    specs: [
      { label: 'Packaging', value: 'Amber UV PET & Dropper Pipette' },
      { label: 'Volumes', value: '100ml Serum, 250ml Lotion, 5L Refill' },
      { label: 'Key Actives', value: 'Indus Aloe Gel & Pure Moringa Oil' },
      { label: 'Compliance', value: 'ISO 22716 GMP & Halal Certified' },
    ],
    partnershipTypes: ['Wholesale Distribution', 'Private Label / OEM', 'Hospitality Backbar Supply'],
  },

  // 11. Cropix Organic Skincare & Facial Hydrosols
  {
    id: 'prod-cropix-botanical-skincare',
    category: 'cosmetics',
    categoryName: 'Organic-Inspired Skincare',
    badge: 'Indus Valley Botanicals',
    title: 'Cropix Organic Botanical Serums & Facial Hydrosols',
    image: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.29.27_AM_d38495a0.jpeg',
    gallery: [
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.29.27_AM_d38495a0.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.29.28_AM__2__cf2becd8.jpeg',
    ],
    description:
      'Signature emerald-line therapeutic skincare crafted directly from freshly harvested Indus botanicals. Combines revitalizing pure botanical facial mists, antioxidant serums, and deep hydrators engineered for modern cosmetic brands, dermatological clinics, and private labels.',
    features: [
      'Fresh steam-distilled botanical hydrosols with rich active polyphenols and bioflavonoids',
      'Ultra-fine atomizing facial mist delivery providing instant dermal hydration without stickiness',
      'Nutrient-dense moringa and aloe face serum for environmental stress shielding and skin barrier repair',
      'Turnkey OEM packaging options: silk-screened emerald glass droppers and matte misting pumps',
    ],
    specs: [
      { label: 'Form Factor', value: 'Micro-Mist Spray & Precision Pipette' },
      { label: 'Botanical Base', value: 'Aloe Barbadensis & Moringa Oleifera' },
      { label: 'pH Balance', value: 'Skin-Neutral 5.2 - 5.5' },
      { label: 'Testing', value: 'COA & Microbiological Certificate per Lot' },
    ],
    partnershipTypes: ['Private Label Skincare', 'Cosmetic Brands OEM', 'Dermaceutical Distributors'],
  },

  // 12. Divine Farm Hygiene Dual Stainless Steel Dispenser (Cleaner + Sanitizer)
  {
    id: 'prod-farm-hygiene-dispenser',
    category: 'facility-hygiene',
    categoryName: 'Agricultural Biosecurity & Hygiene',
    badge: 'AISI 304 Stainless Steel',
    title: 'Divine Farm Hygiene Dual Stainless Steel Dispenser (Cleaner + Sanitizer)',
    image: '/assets/aistudio/SS_Dispensors_f3f1e84d.jpeg',
    gallery: [
      '/assets/aistudio/SS_Dispensors_f3f1e84d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-10-25_at_9.34.41_AM_c502a98b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM__1__a83f7d08.jpeg',
    ],
    description:
      'Official Divine heavy-duty Dual Stainless Steel Farm Hygiene Dispenser engineered for farm tools, packing lines, and greenhouse sanitation. Built from premium weather-resistant Grade 304 stainless steel with twin 500ml chambers dedicated to Farm Tool Cleaner and Farm Tool Sanitizer to stop fungal spores, bacteria, and algae.',
    features: [
      'Dual 500ml stainless steel chambers: Chamber A for Organic Dirt Cleaner, Chamber B for Algae/Fungi Sanitizer',
      'Clean Tools | Healthy Farms | Better Yields protocol (Clean -> Sanitize -> Ready to Use)',
      'High-durability push pump engineered for rugged field and packing shed conditions',
      'Fully refillable and compatible with Divine 12x 1L disposable PET refill bottle cases',
    ],
    specs: [
      { label: 'Chassis', value: 'AISI 304 Rustproof Heavy Gauge Steel' },
      { label: 'Capacity', value: 'Dual 500ml (1000ml Total Field Volume)' },
      { label: 'Application', value: 'Pruning Shears, Cuttings, Farm Equipment' },
      { label: 'Refill Method', value: 'Refillable / Disposable 1L PET Decant' },
    ],
    partnershipTypes: ['Commercial Farms & Orchards', 'Agricultural Greenhouses', 'Agri-Tool Supply Wholesalers'],
  },

  // 13. Divine Grade 304 Stainless Steel Dispensers
  {
    id: 'prod-divine-dispensers',
    category: 'facility-hygiene',
    categoryName: 'Refillable Hospitality & Washroom Systems',
    badge: 'Grade 304 Stainless Steel',
    title: 'Divine 304 Series Stainless Steel Wall-Mounted Dispensers',
    image: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM__1__a83f7d08.jpeg',
    gallery: [
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM__1__a83f7d08.jpeg',
      '/assets/aistudio/SS_Dispensors_f3f1e84d.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-10-25_at_9.34.41_AM_c502a98b.jpeg',
      '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.40_AM__2__f96e9d9e.jpeg',
    ],
    description:
      'Official Divine architectural brushed Grade 304 stainless steel liquid soap and amenity dispensers. Engineered for luxury hotel suites, executive washrooms, and modern healthcare facilities, pairing durable anti-rust stainless steel with bulk liquid cost efficiency and disposable PET hygienic refills.',
    features: [
      'Premium AISI 304 brushed stainless steel with anti-fingerprint and corrosion-resistant passivation',
      'Tamper-proof security key locking mechanism prevents unauthorized liquid contamination',
      'Dual and triple wall-mount fixtures custom-labeled for Shampoo, Conditioner, and Hand Soap',
      '100,000+ cycle non-drip precision pump valves rated for continuous commercial footfall',
    ],
    specs: [
      { label: 'Material', value: 'Brushed Grade 304 Stainless Steel' },
      { label: 'Configurations', value: 'Single (350ml/500ml), Twin, & Triple Units' },
      { label: 'Hardware', value: 'Level Viewing Window, Anti-Theft Lock' },
      { label: 'Refill Compatibility', value: 'Disposable PET 1L Bottles & Bulk 5L' },
    ],
    partnershipTypes: ['Hotel Supply Importers', 'Hospitality Groups', 'Architectural & Interior Procurement'],
  },
];

interface ProductsSectionProps {
  onOpenInquiry: (topic?: string) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onOpenInquiry,
  onSelectProduct,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeImageMap, setActiveImageMap] = useState<Record<string, string>>({});

  const filteredProducts =
    selectedFilter === 'all'
      ? productCatalog
      : productCatalog.filter((item) => item.category === selectedFilter);

  const getCurrentImage = (prod: ProductItem) => {
    return activeImageMap[prod.id] || prod.image;
  };

  const handleSelectThumbnail = (prodId: string, imgUrl: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageMap((prev) => ({ ...prev, [prodId]: imgUrl }));
  };

  return (
    <section id="products" className="py-24 bg-white border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase mb-2">
              <Package className="w-4 h-4 text-[#43845B]" />
              <span>Pillar 02 · Finished Consumer & Professional Products</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
              Better Everyday Products.{' '}
              <span className="text-[#C5A04A]">Thoughtfully Developed.</span>
            </h2>

            <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

            <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
              Explore our complete industrial portfolio: from certified organic Aloe Vera extracts, seedlings, and bio-fertilizers to studio-style biodegradable packaging, compostable crockery, and facility hygiene systems.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F7F2] rounded-xl border border-[#E4E7EC] w-full lg:w-auto">
            {[
              { id: 'all', label: `All Products (${productCatalog.length})` },
              { id: 'facility-hygiene', label: 'Facility Hygiene & Dispensers' },
              { id: 'aloe-botanicals', label: 'Aloe Vera Ecosystem' },
              { id: 'packaging-crockery', label: 'Bio-Bags & Crockery' },
              { id: 'bio-agri', label: 'Bio-Tablets & Fertilizers' },
              { id: 'cosmetics', label: 'Personal Care' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  selectedFilter === tab.id
                    ? 'bg-white text-[#102B52] shadow-xs border border-[#E4E7EC]'
                    : 'text-[#697586] hover:text-[#102B52]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated Official Aloe Vera Backlink Banner */}
        <div className="mb-12 rounded-2xl bg-gradient-to-r from-[#234D39] via-[#43845B] to-[#102B52] text-white p-5 sm:p-8 border-2 border-[#E4CB83]/50 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A04A]/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-1.5 relative z-10 max-w-2xl min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider">
              <Sprout className="w-4 h-4 text-[#C5A04A] shrink-0" />
              <span>Official Cropix Aloe Vera Value Chain Portal</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              Pure Indus Aloe Vera: From Nursery Seedlings to Pharma Extracts
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              For complete technical specifications, plantation partnerships, nursery seedlings, mature mother stock, 200:1 powder COAs, and raw feedstock supply, visit our dedicated portal:
            </p>
          </div>

          <a
            href="https://www.aloevera.cropixintel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 group inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-[#C5A04A] hover:bg-[#D4AF37] text-[#081A33] font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.98] relative z-10 break-all sm:break-normal"
          >
            <span>www.aloevera.cropixintel.com</span>
            <ExternalLink className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((prod) => {
            const currentImg = getCurrentImage(prod);

            return (
              <div
                key={prod.id}
                className="bg-[#F8F7F2]/70 rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A]/60 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group min-w-0"
              >
                <div>
                  {/* Product Visual Container */}
                  <div className="relative overflow-hidden bg-[#0B1524] shrink-0 h-64 sm:h-72">
                    <SmartImage
                      src={currentImg}
                      alt={prod.title}
                      studioFraming={true}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
                    
                    {/* Badge */}
                    <div className="absolute top-2.5 left-2.5 max-w-[60%] bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-bold text-[#102B52] border border-[#E4E7EC] shadow-xs truncate">
                      {prod.categoryName}
                    </div>

                    {prod.badge && (
                      <div className="absolute top-2.5 right-2.5 bg-[#102B52]/90 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-semibold text-[#E4CB83] border border-white/20">
                        {prod.badge}
                      </div>
                    )}

                    {/* Thumbnail Selector if multiple photos */}
                    {prod.gallery && prod.gallery.length > 1 && (
                      <div className="absolute bottom-2 left-2 right-2 bg-black/75 backdrop-blur-xs p-1.5 rounded-lg flex items-center gap-1.5 overflow-x-auto z-10">
                        <span className="text-[9px] text-slate-300 uppercase font-semibold shrink-0 pl-1">
                          Views:
                        </span>
                        {prod.gallery.map((imgUrl, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={(e) => handleSelectThumbnail(prod.id, imgUrl, e)}
                            className={`w-7 h-7 rounded overflow-hidden border transition-all shrink-0 cursor-pointer ${
                              currentImg === imgUrl
                                ? 'border-[#C5A04A] ring-1 ring-[#C5A04A]'
                                : 'border-white/30 opacity-75 hover:opacity-100'
                            }`}
                          >
                            <SmartImage
                              src={imgUrl}
                              alt="Thumbnail"
                              studioFraming={true}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Product Content */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <h3 className="text-base sm:text-lg font-bold text-[#102B52] group-hover:text-[#C5A04A] transition-colors leading-snug">
                      {prod.title}
                    </h3>

                    <p className="text-xs text-[#697586] leading-relaxed line-clamp-3">
                      {prod.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-1.5 pt-1">
                      {prod.features.slice(0, 2).map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5 text-xs text-[#344054]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#43845B] shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Specs Quick Strip */}
                    <div className="pt-3 border-t border-[#E4E7EC] grid grid-cols-2 gap-2 text-[11px]">
                      {prod.specs.slice(0, 2).map((sp, idx) => (
                        <div key={idx}>
                          <div className="text-[#697586] text-[10px]">{sp.label}</div>
                          <div className="font-semibold text-[#102B52] truncate">{sp.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Dedicated External Backlink if present */}
                    {prod.externalLink && (
                      <div className="pt-2">
                        <a
                          href={prod.externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#43845B] hover:text-[#234D39] hover:underline"
                        >
                          <span>{prod.externalLink.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="p-5 sm:p-6 pt-0 flex items-center gap-2">
                  <button
                    onClick={() => onSelectProduct({ ...prod, image: currentImg })}
                    className="flex-1 py-2 px-3 text-xs font-bold text-[#102B52] bg-white border border-[#E4E7EC] hover:border-[#C5A04A] rounded-xl transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5 group/btn"
                  >
                    <QrCode className="w-3.5 h-3.5 text-[#C5A04A] group-hover/btn:scale-110 transition-transform" />
                    <span>Specs & QR Pass</span>
                  </button>

                  <button
                    onClick={() => onOpenInquiry(`Commercial Inquiry: ${prod.title}`)}
                    className="py-2 px-3 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    Quote / Supply
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* =========================================================
            SUBSECTION: Stainless Steel Soap Dispensers
            Hygiene Architecture & Refillable System with Disposable PET System
           ========================================================= */}
        <div id="stainless-steel-dispensers" className="mt-20 scroll-mt-24 pt-12 border-t border-[#E4E7EC]">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#43845B] uppercase tracking-wider mb-2 bg-[#43845B]/10 px-3 py-1 rounded-full border border-[#43845B]/20">
                <ShieldCheck className="w-4 h-4 text-[#43845B]" />
                <span>Commercial & Agricultural Hygiene Engineering</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102B52] tracking-tight">
                Stainless Steel Soap Dispensers
              </h3>
              <p className="text-[#C5A04A] font-semibold text-sm sm:text-base mt-1">
                Refillable Grade 304 Hardware Integrated with Closed-Loop Disposable PET Systems
              </p>
              <p className="text-xs sm:text-sm text-[#697586] mt-3 leading-relaxed">
                Cropix presents its architectural and agro-industrial dispensing equipment line. Fabricated from surgical AISI Grade 304 stainless steel, our dispensers combine rugged antimicrobial durability with an advanced refillable architecture that interfaces directly with sealed 1-Litre Disposable PET bottles—eliminating open-vat pouring, bacterial contamination, and single-use plastic waste.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenInquiry('Commercial Quotation: Stainless Steel Soap Dispensers & PET System')}
                className="px-5 py-2.5 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-xs transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-2"
              >
                <span>Request Dispenser & Refill Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Core Briefs Grid: Hygiene + Refillable / Disposable PET System */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            
            {/* Brief 1: Superior Hygiene & Structural Biosecurity */}
            <div className="bg-gradient-to-br from-[#102B52] to-[#0A1D38] text-white rounded-3xl p-6 sm:p-8 border border-[#102B52] relative overflow-hidden shadow-lg flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A04A]/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                    <ShieldCheck className="w-6 h-6 text-[#E4CB83]" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#E4CB83]/20 text-[#E4CB83] border border-[#E4CB83]/30">
                    Hygiene & Biosecurity
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Antimicrobial Durability & Farm Biosecurity
                </h4>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Traditional plastic dispensers suffer from micro-cracking, bacterial biofilm colonization, and chemical degradation. Our Grade 304 Stainless Steel units establish an impenetrable hygiene barrier:
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                    <Check className="w-4 h-4 text-[#E4CB83] shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-200">
                      <strong className="text-white block font-semibold">AISI Grade 304 Stainless Steel:</strong>
                      Passivated surgical-grade alloy resistant to pitting, rust, chlorine washdowns, and harsh agricultural disinfectants in both indoor and outdoor weather conditions.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                    <Check className="w-4 h-4 text-[#E4CB83] shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-200">
                      <strong className="text-white block font-semibold">Tamper-Proof Key Security Lock:</strong>
                      Secures liquid reservoirs against unauthorized access, chemical dilution, water adulteration, and airborne microbiological exposure in high-traffic facilities.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                    <Check className="w-4 h-4 text-[#E4CB83] shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-200">
                      <strong className="text-white block font-semibold">Agricultural Farm Hygiene Station:</strong>
                      Features dual chambers (Cleaner + Sanitizer) for a strict 3-step field hygiene protocol (<em>Clean → Sanitize → Ready to Use</em>), eliminating fungal pathogens, bacteria, and algae across farm harvesting tools, shears, and processing tables.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                    <Check className="w-4 h-4 text-[#E4CB83] shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-200">
                      <strong className="text-white block font-semibold">Precision Non-Drip Push Pump:</strong>
                      Heavy-duty spring-loaded mechanism rated for 100,000+ presses with airtight vacuum valves that prevent drips, sink pooling, and nozzle encrustation.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span>Material: 1.2mm Heavy Gauge AISI 304</span>
                <span className="text-[#E4CB83] font-semibold">100% Rust-Proof</span>
              </div>
            </div>

            {/* Brief 2: Refillable System with Closed-Loop Disposable PET System */}
            <div className="bg-[#F8F7F2] rounded-3xl p-6 sm:p-8 border border-[#E4E7EC] relative overflow-hidden shadow-sm flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#43845B]/15 flex items-center justify-center border border-[#43845B]/30">
                    <RefreshCw className="w-6 h-6 text-[#43845B]" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#43845B]/10 text-[#43845B] border border-[#43845B]/20">
                    Closed-Loop Refill Architecture
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-[#102B52]">
                  Refillable Hardware with Disposable PET System
                </h4>

                <p className="text-xs sm:text-sm text-[#697586] leading-relaxed">
                  Bulk refilling often suffers from clumsy funnels, messy counter spills, and open-vat bacterial contamination. Our hybrid system solves this via standardized <strong>1-Litre Disposable PET Bottles</strong>:
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 bg-white p-3 rounded-xl border border-[#E4E7EC]">
                    <CheckCircle2 className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#344054]">
                      <strong className="text-[#102B52] block font-semibold">Standardized 1L PET Quick-Dock / Decant:</strong>
                      Factory-sealed 12x 1-Litre shrink-wrapped PET bottle cases (e.g., Divine Aloe Vera Hand Wash) load directly into the stainless housing or decant in 30 seconds with zero funnel contact or air exposure.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-3 rounded-xl border border-[#E4E7EC]">
                    <CheckCircle2 className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#344054]">
                      <strong className="text-[#102B52] block font-semibold">Zero Microbial Cross-Contamination:</strong>
                      Because replacement liquid remains hermetically sealed until docked into the dispenser, no stagnant residues accumulate in the reservoir.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-3 rounded-xl border border-[#E4E7EC]">
                    <CheckCircle2 className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#344054]">
                      <strong className="text-[#102B52] block font-semibold">85% Plastic Waste Reduction:</strong>
                      Combines a 10+ year stainless steel chassis with ultra-lightweight, 100% recyclable PET bottle cartridges, drastically lowering lifecycle environmental impact over single-use pump bottles.
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-3 rounded-xl border border-[#E4E7EC]">
                    <CheckCircle2 className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#344054]">
                      <strong className="text-[#102B52] block font-semibold">Visual Level Viewing Window:</strong>
                      Integrated vertical sight-glass allows maintenance crews to monitor liquid volume in seconds without opening the security lock.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#697586]">
                <span>Refill Format: 12x 1L Pallet Cases & 5L Drums</span>
                <span className="text-[#43845B] font-semibold">100% Recyclable PET</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase: The Uploaded Pictures with Interactive Inspection */}
          <div className="bg-[#FAF9F5] rounded-3xl border border-[#E4E7EC] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold text-[#C5A04A] uppercase tracking-wider">
                  Hardware & Refill Integration
                </span>
                <h4 className="text-lg sm:text-xl font-bold text-[#102B52]">
                  Explore the Dual Stainless Dispenser & 12x 1L PET Refill Range
                </h4>
              </div>
              <div className="text-xs text-[#697586]">
                Click any system unit below to open comprehensive engineering and ordering details
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Showcase Card 1: Divine SS Dispensers (Farm Tool Cleaner + Sanitizer) */}
              <div
                onClick={() => {
                  const match = productCatalog.find(p => p.id === 'prod-farm-hygiene-dispenser');
                  if (match) onSelectProduct(match);
                }}
                className="group bg-white rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A] p-4 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="relative aspect-[4/3] sm:aspect-[4/4] rounded-xl overflow-hidden bg-[#06090F] mb-4">
                    <SmartImage
                      src="/assets/aistudio/SS_Dispensors_f3f1e84d.jpeg"
                      alt="Divine Farm Hygiene Dual Stainless Steel Dispenser"
                      studioFraming={true}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#102B52]/95 text-white border border-white/15">
                        Farm Hygiene Dual Station
                      </span>
                    </div>
                    <div className="absolute top-2.5 right-2.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/75 text-[#E4CB83] backdrop-blur-xs border border-white/15">
                        Cleaner + Sanitizer
                      </span>
                    </div>
                  </div>

                  <h5 className="font-bold text-[#102B52] text-base group-hover:text-[#C5A04A] transition-colors leading-snug">
                    Dual Stainless Steel Farm Hygiene Dispenser
                  </h5>
                  <p className="text-xs text-[#697586] mt-1.5 leading-relaxed">
                    Heavy-duty dual push-pump station built for outdoor and packing shed biosecurity. Twin 500ml chambers dedicate one side to organic residue tool cleaning and the other to algae/fungi sanitization.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-medium bg-[#F8F7F2] text-[#344054] px-2 py-0.5 rounded-md border border-[#E4E7EC]">
                      Clean → Sanitize Protocol
                    </span>
                    <span className="text-[10px] font-medium bg-[#F8F7F2] text-[#344054] px-2 py-0.5 rounded-md border border-[#E4E7EC]">
                      Weather Resistant 304
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#102B52] inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>View Specifications</span>
                  </span>
                  <span className="text-[#C5A04A] font-bold">500ml + 500ml</span>
                </div>
              </div>

              {/* Showcase Card 2: 12x 1L Disposable PET Bottle System */}
              <div
                onClick={() => {
                  const match = productCatalog.find(p => p.id === 'prod-divine-handwash-pallet');
                  if (match) onSelectProduct(match);
                }}
                className="group bg-white rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A] p-4 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="relative aspect-[4/3] sm:aspect-[4/4] rounded-xl overflow-hidden bg-[#0A1422] mb-4">
                    <SmartImage
                      src="/assets/aistudio/WhatsApp_Image_2026-10-25_at_9.34.41_AM_c502a98b.jpeg"
                      alt="Divine Aloe Vera Hand Wash 12x 1L Disposable PET System"
                      studioFraming={true}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#43845B]/95 text-white border border-white/15">
                        Disposable PET System
                      </span>
                    </div>
                    <div className="absolute top-2.5 right-2.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/75 text-[#E4CB83] backdrop-blur-xs border border-white/15">
                        12 x 1L Case
                      </span>
                    </div>
                  </div>

                  <h5 className="font-bold text-[#102B52] text-base group-hover:text-[#C5A04A] transition-colors leading-snug">
                    Divine Aloe Hand Wash (12x 1L PET Pack)
                  </h5>
                  <p className="text-xs text-[#697586] mt-1.5 leading-relaxed">
                    Commercial pallet shrink-wrapped set with official Cropix International seal. Heavy-duty recyclable PET bottles engineered for rapid closed-loop refilling with zero cross-contamination.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-medium bg-[#F8F7F2] text-[#344054] px-2 py-0.5 rounded-md border border-[#E4E7EC]">
                      12L Commercial Case
                    </span>
                    <span className="text-[10px] font-medium bg-[#F8F7F2] text-[#344054] px-2 py-0.5 rounded-md border border-[#E4E7EC]">
                      Indus Aloe Enriched
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#102B52] inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>View Pallet Case Run</span>
                  </span>
                  <span className="text-[#43845B] font-bold">12x 1,000ml</span>
                </div>
              </div>

              {/* Showcase Card 3: Divine Architectural 304 Series Restroom Wall-Mount */}
              <div
                onClick={() => {
                  const match = productCatalog.find(p => p.id === 'prod-divine-dispensers');
                  if (match) onSelectProduct(match);
                }}
                className="group bg-white rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A] p-4 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer flex flex-col justify-between min-w-0"
              >
                <div>
                  <div className="relative aspect-[4/3] sm:aspect-[4/4] rounded-xl overflow-hidden bg-[#0A1422] mb-4">
                    <SmartImage
                      src="/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM__1__a83f7d08.jpeg"
                      alt="Divine 304 Series Wall-Mounted Washroom Dispensers"
                      studioFraming={true}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#102B52]/95 text-white border border-white/15">
                        Executive Hospitality
                      </span>
                    </div>
                    <div className="absolute top-2.5 right-2.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/75 text-[#E4CB83] backdrop-blur-xs border border-white/15">
                        Single / Twin / Triple
                      </span>
                    </div>
                  </div>

                  <h5 className="font-bold text-[#102B52] text-base group-hover:text-[#C5A04A] transition-colors leading-snug">
                    Divine 304 Series Wall-Mounted Dispensers
                  </h5>
                  <p className="text-xs text-[#697586] mt-1.5 leading-relaxed">
                    Architectural brushed stainless steel liquid soap and amenity fixtures for luxury hotel washrooms, corporate buildings, and clinical centers with tamper-proof security locks.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-medium bg-[#F8F7F2] text-[#344054] px-2 py-0.5 rounded-md border border-[#E4E7EC]">
                      Anti-Theft Key Lock
                    </span>
                    <span className="text-[10px] font-medium bg-[#F8F7F2] text-[#344054] px-2 py-0.5 rounded-md border border-[#E4E7EC]">
                      Level Sight Window
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#102B52] inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>View Specifications</span>
                  </span>
                  <span className="text-[#102B52] font-bold">Modular Wall Unit</span>
                </div>
              </div>

            </div>

            {/* Quick Specification Strip */}
            <div className="mt-6 pt-6 border-t border-[#E4E7EC] grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs">
              <div className="bg-white p-3 rounded-xl border border-[#E4E7EC]">
                <div className="text-[10px] uppercase tracking-wider text-[#697586] font-semibold">Chassis Material</div>
                <div className="text-[#102B52] font-bold mt-0.5">AISI 304 Brushed Stainless</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E4E7EC]">
                <div className="text-[10px] uppercase tracking-wider text-[#697586] font-semibold">Refill Compatibility</div>
                <div className="text-[#102B52] font-bold mt-0.5">1L Sealed PET & 5L Canister</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E4E7EC]">
                <div className="text-[10px] uppercase tracking-wider text-[#697586] font-semibold">Hygiene Certification</div>
                <div className="text-[#102B52] font-bold mt-0.5">ISO 22716 GMP & Food Contact</div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-[#E4E7EC]">
                <div className="text-[10px] uppercase tracking-wider text-[#697586] font-semibold">Waste Elimination</div>
                <div className="text-[#43845B] font-bold mt-0.5">85% Plastic Waste Reduction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Production Asset Strip */}
        <div className="mt-16 bg-[#F8F7F2] rounded-3xl border border-[#E4E7EC] p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#43845B] uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#C5A04A]" />
                <span>Verified Studio & Industrial Production Photography</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#102B52] mt-1">
                Real Commercial Runs, Eco-Crockery & Agronomy Assets
              </h3>
              <p className="text-xs sm:text-sm text-[#697586] mt-1">
                Click any asset thumbnail to inspect high-definition packaging, laboratory testing, and nursery stock.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="https://www.aloevera.cropixintel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs font-bold text-[#102B52] bg-white hover:bg-[#102B52] hover:text-white border border-[#E4E7EC] rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <span>www.aloevera.cropixintel.com</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C5A04A]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              {
                url: '/assets/aistudio/WhatsApp_Image_2026-10-25_at_9.34.41_AM_c502a98b.jpeg',
                title: 'Divine 12x1L Hand Wash',
                desc: 'Packaged Pallet Run',
                category: 'Hygiene Supply',
              },
              {
                url: bioBagsImg,
                title: 'Cropix Bio Bags',
                desc: 'Compostable Cassava',
                category: 'Eco-Packaging',
              },
              {
                url: bioCrockeryImg,
                title: 'Molded Agro-Crockery',
                desc: 'Bagasse Plates & Cups',
                category: 'Bio-Tableware',
              },
              {
                url: bioTabletImg,
                title: 'Bio-Tablet Fertilizer',
                desc: 'Effervescent Tech',
                category: 'Agri-Innovation',
              },
              {
                url: bioPesticideCompostImg,
                title: 'Bio-Pesticides & Compost',
                desc: 'Neem & Bio-Nutrients',
                category: 'Crop Nutrition',
              },
              {
                url: aloeProcessedImg,
                title: 'Aloe Gel, Powder & Gum',
                desc: '200:1 Pure Extracts',
                category: 'Pharma & Food',
              },
              {
                url: aloePlantsImg,
                title: 'Seedlings & Mother Stock',
                desc: 'Indus Aloe Nursery',
                category: 'Plantation',
              },
              {
                url: aloeFeedstockImg,
                title: 'Aloe Biomass Feedstock',
                desc: 'Bio-Refinery Material',
                category: 'Circular Agro',
              },
              {
                url: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM_b1dc80d4.jpeg',
                title: 'Divine Hair Care Suite',
                desc: 'Lotion, Serum, Shampoo',
                category: 'Hair Therapy',
              },
              {
                url: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.41_AM__1__a83f7d08.jpeg',
                title: 'Divine 304 Dispensers',
                desc: 'Triple Wall Mount',
                category: 'Hospitality',
              },
              {
                url: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.11.40_AM__1__9f794726.jpeg',
                title: 'Gline Janitorial Suite',
                desc: 'Industrial Chemicals',
                category: 'Cleaning',
              },
              {
                url: '/assets/aistudio/WhatsApp_Image_2026-09-23_at_6.29.27_AM_d38495a0.jpeg',
                title: 'Botanical Facial Serums',
                desc: 'Emerald Bottle Line',
                category: 'Skincare',
              },
            ].map((asset, index) => (
              <div
                key={index}
                onClick={() => {
                  const match = productCatalog.find(p => p.gallery.includes(asset.url) || p.image === asset.url) || productCatalog[0];
                  onSelectProduct({ ...match, image: asset.url });
                }}
                className="group relative rounded-xl overflow-hidden bg-white border border-[#E4E7EC] hover:border-[#C5A04A] transition-all cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div className="relative aspect-[4/4] bg-[#0B1524] overflow-hidden">
                  <SmartImage
                    src={asset.url}
                    alt={asset.title}
                    studioFraming={true}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-black/70 text-[#E4CB83] backdrop-blur-xs">
                      {asset.category}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 bg-white border-t border-[#E4E7EC]">
                  <div className="text-xs font-bold text-[#102B52] leading-tight group-hover:text-[#C5A04A] transition-colors truncate">
                    {asset.title}
                  </div>
                  <div className="text-[10px] text-[#697586] truncate mt-0.5">
                    {asset.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
