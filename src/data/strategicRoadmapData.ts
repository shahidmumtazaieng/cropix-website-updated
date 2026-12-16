export type RoadmapPillar = 'all' | 'expansion' | 'rd' | 'infrastructure';
export type RoadmapStatus = 'in-progress' | 'active-prep' | 'scheduled' | 'vision';

export interface RoadmapMilestone {
  id: string;
  year: '2026' | '2027' | '2028';
  quarter: string;
  quarterCode: string;
  status: RoadmapStatus;
  statusLabel: string;
  pillar: 'expansion' | 'rd' | 'infrastructure';
  pillarLabel: string;
  title: string;
  tagline: string;
  overview: string;
  kpis: { label: string; value: string }[];
  deliverables: string[];
  strategicImpact: string;
  partnerRole: string;
  budgetAllocation: string;
}

export const STRATEGIC_METRICS = [
  {
    metric: '1,500+ MT',
    label: 'Annual High-Purity Botanical Extracts',
    subtext: 'Pharma & cosmetic grade Aloe, Moringa & Neem by Year 3',
  },
  {
    metric: '3,500 Acres',
    label: 'Contracted Regenerative Farmland',
    subtext: 'Direct Indus basin farmer cooperatives under fair trade',
  },
  {
    metric: '12,000 MT',
    label: 'Agricultural Waste Diverted',
    subtext: 'Straw & bagasse converted into circular molded tableware',
  },
  {
    metric: '14 Trade Hubs',
    label: 'Global Distribution Corridors',
    subtext: 'Active reefer warehousing in GCC, EU & North America',
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  // --- YEAR 1: 2026 ---
  {
    id: 'rm-2026-q1',
    year: '2026',
    quarter: 'Q1-Q2 2026',
    quarterCode: '2026.1',
    status: 'in-progress',
    statusLabel: 'Active Execution',
    pillar: 'infrastructure',
    pillarLabel: 'Infrastructure & Processing',
    title: 'High-Throughput Solar Convective Drying & Cryo-Milling Facility',
    tagline: 'Scaling botanical leaf dehydration capacity with zero carbon grid reliance',
    overview:
      'Commissioning a 4,500 sq. meter centralized solar-thermal dehydration facility in central Punjab. Incorporates automated low-temperature (38°C) moisture extraction and inert-atmosphere cryo-milling to preserve sensitive chlorophyll, amino acids, and volatile terpenes in Moringa and Neem harvests.',
    kpis: [
      { label: 'Throughput', value: '25 MT/month' },
      { label: 'Solar Thermal Ratio', value: '85% Renewable' },
      { label: 'Particle Mesh Size', value: '80–120 Mesh' },
      { label: 'Bioactive Retention', value: '>96.4%' },
    ],
    deliverables: [
      'Operationalization of 6 automated solar-assisted drying tunnels with precision humidity sensors',
      'Installation of nitrogen-purged cryo-pulverizer for heat-sensitive botanical leaf powders',
      'Integration of vacuum hermetic packaging line for 25kg bulk export drums',
    ],
    strategicImpact:
      'Eliminates supply chain bottlenecks between raw harvest and export-grade stabilization, ensuring uniform batch consistency for global buyers.',
    partnerRole: 'Equipment engineering partners & regional farming cooperatives',
    budgetAllocation: '$1.4M Phase I Capex',
  },
  {
    id: 'rm-2026-q2',
    year: '2026',
    quarter: 'Q3 2026',
    quarterCode: '2026.2',
    status: 'active-prep',
    statusLabel: 'Preparation Phase',
    pillar: 'expansion',
    pillarLabel: 'Global Market Expansion',
    title: 'GCC & MENA Trade Logistics Corridor (Jebel Ali Freezone Entity)',
    tagline: 'Direct Arabian Sea ocean corridor for temperature-controlled botanical freight',
    overview:
      'Incorporation of Cropix Middle East trading affiliate in Dubai/Jebel Ali Freezone (JAFZA) to serve institutional hospitality buyers, cosmetic formulators, and regional distributor networks across the UAE, Saudi Arabia, Oman, and Qatar with 48-hour container customs turnaround.',
    kpis: [
      { label: 'Regional Transit', value: '48h from Port Qasim' },
      { label: 'Consignment Target', value: '18 FEU Reefer/Month' },
      { label: 'Warehousing', value: '2,000 sq. m cold-chain' },
      { label: 'Key GCC Accounts', value: '25+ Hotel Chains & Spas' },
    ],
    deliverables: [
      'Statutory setup of Cropix Middle East FZE entity with full import/re-export licenses',
      'Dedicated bonded cold-storage consolidation agreement at Jebel Ali Port',
      'Launch of GCC regional showroom for refillable stainless steel dispensers and janitorial lines',
    ],
    strategicImpact:
      'Cuts maritime lead times to Middle East distribution hubs from 14 days down to 4 days, establishing Cropix as the primary regional partner for bulk botanicals.',
    partnerRole: 'GCC freight consolidators, hospitality groups & B2B cosmetic contract manufacturers',
    budgetAllocation: '$850K Expansion Capital',
  },
  {
    id: 'rm-2026-q3',
    year: '2026',
    quarter: 'Q4 2026',
    quarterCode: '2026.3',
    status: 'scheduled',
    statusLabel: 'Engineering Design',
    pillar: 'rd',
    pillarLabel: 'R&D & Biotechnology',
    title: 'Acemannan Bio-Fractionation & Low-Temp Lyophilization (Pharma Purity)',
    tagline: 'Proprietary non-thermal extraction yielding >18% acemannan polysaccharide fractions',
    overview:
      'Collaborative pilot with university biochemical laboratories to scale our patent-pending cold membrane ultrafiltration process for Aloe barbadensis Miller inner fillet gel. Produces pharmaceutical and nutraceutical-grade spray-dried and freeze-dried Aloe powders with zero anthraquinone (aloin <1 ppm).',
    kpis: [
      { label: 'Acemannan Purity', value: '>18% Bioactive Fraction' },
      { label: 'Aloin Content', value: '<1 ppm (Aloin-Free)' },
      { label: 'Molecular Weight', value: '1,000–2,000 kDa' },
      { label: 'Extract Formats', value: '100:1 & 200:1 Crystals' },
    ],
    deliverables: [
      'Multi-stage tubular ceramic membrane filtration skid deployment for mucilage clarification',
      'Batch freeze-drying lyophilization protocol validation under ISO 17025 accredited laboratory review',
      'Filing of provisional international patent for enzyme-free Aloe stabilization mechanism',
    ],
    strategicImpact:
      'Enables Cropix to compete directly in the premium $120/kg pharmaceutical aloe market in Germany, Japan, and Switzerland.',
    partnerRole: 'Bioprocess engineering institutes, analytical validation labs & European herbal pharmacopeia advisors',
    budgetAllocation: '$620K R&D Grant & Capex',
  },

  // --- YEAR 2: 2027 ---
  {
    id: 'rm-2027-q1',
    year: '2027',
    quarter: 'Q1-Q2 2027',
    quarterCode: '2027.1',
    status: 'scheduled',
    statusLabel: 'Scheduled Horizon',
    pillar: 'infrastructure',
    pillarLabel: 'Infrastructure & Processing',
    title: 'ISO 22000 & EU-GMP Cleanroom Extraction & Packaging Complex',
    tagline: 'State-of-the-art cleanroom manufacturing meeting strict European sanitary standards',
    overview:
      'Constructing a dedicated 3,000 sq. meter Class 100,000 cleanroom suite for liquid botanical extract decanting, supercritical CO2 extraction pilots, and aseptic filling of bulk drums. Guarantees zero microbiological contamination and full traceability back to individual farm coordinates.',
    kpis: [
      { label: 'Cleanroom Class', value: 'ISO Class 8 (100k)' },
      { label: 'Annual Extraction', value: '600 MT Liquid Extract' },
      { label: 'Traceability', value: '100% QR Plot-to-Drum' },
      { label: 'Certifications', value: 'EU-GMP, ISO 22716, Halal' },
    ],
    deliverables: [
      'Turnkey HVAC with HEPA filtration, positive pressure locks, and automated CIP (clean-in-place) skids',
      'Installation of automated multi-head filling line for bulk 200L stainless steel aseptic drums',
      'Third-party pre-audit compliance verification for EU Cosmetic Ingredient standards',
    ],
    strategicImpact:
      'Secures tier-one multinational cosmetic brands that mandate certified cleanroom batch production before entering long-term supply contracts.',
    partnerRole: 'Cleanroom facility contractors, validation certifiers & European QA auditors',
    budgetAllocation: '$2.2M Major Infrastructure Capex',
  },
  {
    id: 'rm-2027-q2',
    year: '2027',
    quarter: 'Q3 2027',
    quarterCode: '2027.2',
    status: 'scheduled',
    statusLabel: 'Scheduled Horizon',
    pillar: 'rd',
    pillarLabel: 'R&D & Biotechnology',
    title: '100% Molded Fiber Circular Bio-Resins & Fluorochemical-Free Barrier Coatings',
    tagline: 'Eliminating synthetic PFAS coatings from agricultural crop residue food containers',
    overview:
      'Commercialization of biodegradable bio-waxes and aquatic plant alginate polymers to provide moisture and lipid resistance for thermoformed bagasse and wheat straw food packaging. Complete degradation in soil within 75 days with zero toxic microplastics or fluorinated forever chemicals.',
    kpis: [
      { label: 'Soil Biodegradation', value: '<75 Days Full Degradation' },
      { label: 'Oil/Water Resistance', value: 'Cobb Value <20 g/m²' },
      { label: 'Heat Tolerance', value: '-20°C to 140°C' },
      { label: 'Plastic Displacement', value: '400 MT/year' },
    ],
    deliverables: [
      'Pilot thermoforming line delivering 120,000 compostable meal trays and beverage containers per month',
      'Migration analysis certifying conformance with FDA 21 CFR and EU Regulation No 10/2011',
      'Commercial off-take supply pilot with international airline catering and regional cloud kitchen chains',
    ],
    strategicImpact:
      'Positions Cropix at the forefront of the global circular economy, converting agricultural burn-off into high-margin biodegradable export products.',
    partnerRole: 'Pulp molding machine manufacturers, packaging testing laboratories & hospitality brand partners',
    budgetAllocation: '$780K Applied R&D & Tooling',
  },
  {
    id: 'rm-2027-q3',
    year: '2027',
    quarter: 'Q4 2027',
    quarterCode: '2027.3',
    status: 'scheduled',
    statusLabel: 'Scheduled Horizon',
    pillar: 'expansion',
    pillarLabel: 'Global Market Expansion',
    title: 'European Gateway & Bonded Warehousing in Rotterdam & Hamburg',
    tagline: 'Direct delivery within 24–48 hours across continental EU botanical buyers',
    overview:
      'Establishing bonded inventory hubs in the Port of Rotterdam and Hamburg. Enables European buyers to purchase duty-cleared, laboratory-verified bulk drums of organic Aloe Vera, Neem oil, and Moringa powder with zero international shipping friction or import paperwork.',
    kpis: [
      { label: 'EU Delivery SLA', value: '<48h Continental Europe' },
      { label: 'Safety Stock', value: '60 MT Buffer Stock' },
      { label: 'EU Revenue Share', value: '42% Total Export Volume' },
      { label: 'Customs Transit', value: 'Pre-cleared T1 Transit' },
    ],
    deliverables: [
      'Strategic partnership with certified Dutch 3PL cold-storage logistics provider',
      'Integration of EDI and live container status tracking into Cropix customer trade portal',
      'Exhibitor delegation at Biofach Nuremberg and In-Cosmetics Global Amsterdam',
    ],
    strategicImpact:
      'Removes the barrier of intercontinental lead times, allowing Cropix to win recurring contracts from mid-tier European formulators who require on-demand stock.',
    partnerRole: 'Rotterdam 3PL logistics operators, EU trade agents & organic commodity brokers',
    budgetAllocation: '$1.1M Logistics & Working Capital',
  },

  // --- YEAR 3: 2028 ---
  {
    id: 'rm-2028-q1',
    year: '2028',
    quarter: 'Q1-Q2 2028',
    quarterCode: '2028.1',
    status: 'vision',
    statusLabel: 'Strategic Target',
    pillar: 'infrastructure',
    pillarLabel: 'Infrastructure & Processing',
    title: 'Smart Agro-IoT Telemetry & Carbon Credit Verification across 3,500 Acres',
    tagline: 'Precision sensor grids monitoring soil microbiome, moisture & verified carbon sequestration',
    overview:
      'Deploying loT sensor nodes and drone multispectral imaging across contracted farmer cooperatives in the Indus Basin. Collects hyper-local data on soil moisture, nitrogen fluxes, and organic matter buildup to verify carbon offset credits under international voluntary carbon standards.',
    kpis: [
      { label: 'Monitored Acreage', value: '3,500 Certified Acres' },
      { label: 'Sensor Density', value: '1 Node / 25 Acres' },
      { label: 'Water Conservation', value: '34% Efficiency Gain' },
      { label: 'Carbon Offset', value: '8,400 tCO2e/year' },
    ],
    deliverables: [
      'Solar-powered LoRaWAN gateway installations across Southern Punjab and Sindh farmlands',
      'Mobile farmer application for real-time irrigation advisories and biological fertilizer dosage',
      'Verification partnership with Gold Standard / Verra for issuing agricultural carbon credits',
    ],
    strategicImpact:
      'Generates a dual-revenue model combining physical botanical crop export with verified corporate carbon offset credits, directly enriching rural farming communities.',
    partnerRole: 'Agri-tech satellite analytics vendors, IoT hardware manufacturers & carbon registry auditors',
    budgetAllocation: '$950K Smart Infrastructure',
  },
  {
    id: 'rm-2028-q2',
    year: '2028',
    quarter: 'Q3 2028',
    quarterCode: '2028.2',
    status: 'vision',
    statusLabel: 'Strategic Target',
    pillar: 'rd',
    pillarLabel: 'R&D & Biotechnology',
    title: 'Controlled-Release Micro-Encapsulated Biofertilizers & Microbial Inoculants',
    tagline: 'Alginate-chitosan microcapsules protecting mycorrhizal fungi and nitrogen-fixing bacteria',
    overview:
      'Formulating advanced polymer micro-encapsulation for Cropix biological soil supplements. Protects beneficial bacterial strains (Bacillus subtilis, Rhizobium) against desert soil UV radiation and thermal extremes, extending shelf-life to 18 months without refrigeration.',
    kpis: [
      { label: 'Microbial Viability', value: '>90% after 18 Months' },
      { label: 'Soil Inoculation Depth', value: 'Root Zone Targeted' },
      { label: 'Fertilizer Savings', value: '30% Synthetic NPK Cut' },
      { label: 'Patent Claims', value: '3 Intellectual Property Filings' },
    ],
    deliverables: [
      'Commercial pilot scale extrusion encapsulation system for bacterial inoculants',
      'Multi-location trials across wheat, cotton, and citrus cropping seasons with independent agronomists',
      'Regulatory registration for biological inputs in North America and Australia',
    ],
    strategicImpact:
      'Transitions Cropix from a regional natural extract producer into a proprietary international ag-biotech IP holder.',
    partnerRole: 'Bioprocess scale-up consultants, microbiological researchers & field trial agronomists',
    budgetAllocation: '$850K Advanced R&D',
  },
  {
    id: 'rm-2028-q3',
    year: '2028',
    quarter: 'Q4 2028',
    quarterCode: '2028.3',
    status: 'vision',
    statusLabel: 'Strategic Target',
    pillar: 'expansion',
    pillarLabel: 'Global Market Expansion',
    title: 'North American Direct Sourcing Desk & East Asia OEM Alliances',
    tagline: 'Establishing corporate commercial presence in California and Singapore',
    overview:
      'Opening Cropix Americas sales headquarters to supply California organic cosmetic manufacturers, wellness brands, and institutional food service chains. Parallel deployment of East Asia distribution agreements targeting clean beauty manufacturers in South Korea and Japan.',
    kpis: [
      { label: 'North America Revenue', value: '$4.5M Run-Rate' },
      { label: 'East Asia OEM Partners', value: '12 Major Cosmetic Brands' },
      { label: 'Global Market Reach', value: '38 Countries Direct' },
      { label: 'Total Annual Export', value: '1,500 MT Bulk Products' },
    ],
    deliverables: [
      'US FDA cosmetics registration & voluntary cosmetic registration program (VCRP) conformance',
      'Direct warehouse fulfillment center in Long Beach, California for quick-turn supply',
      'Bilateral supply agreements with Tokyo and Seoul botanical extraction houses',
    ],
    strategicImpact:
      'Solidifies Cropix International as an indispensable tier-one global bridge connecting the fertile botanical bounty of the Indus Basin with the highest-value consumer markets in the world.',
    partnerRole: 'US/East Asia distributors, international trade attorneys & global cosmetic brands',
    budgetAllocation: '$1.5M International Expansion',
  },
];
