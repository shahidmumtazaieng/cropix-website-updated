import React, { useState } from 'react';
import { Factory, Sparkles, Flame, Recycle, FlaskConical, ArrowRight, Layers, Sliders, BookOpen, Sun, CheckCircle2, Package, Leaf } from 'lucide-react';
import biorefineryImg from '../assets/images/biorefinery_sustainable_1792084495304.jpg';
import dehydratedFruitsImg from '../assets/images/dehydrated_fruits_assortment_1797345268566.jpg';
import dehydratedVegetablesImg from '../assets/images/dehydrated_vegetables_assortment_1797345268430.jpg';
import dehydratedPowdersImg from '../assets/images/dehydrated_botanical_powders_1797345269971.jpg';
import solarDehydrationUnitImg from '../assets/images/solar_hybrid_dehydration_unit_1797345271085.jpg';
import { GlossaryInfoButton } from './GlossaryInfoButton';
import { SmartImage } from './SmartImage';

interface BioRefinerySectionProps {
  onOpenInquiry: (topic?: string) => void;
  onOpenGlossary?: (termId: string) => void;
}

export interface BioRefineryInitiative {
  id: string;
  title: string;
  status: string;
  statusColor: string;
  icon: any;
  summary: string;
  points: string[];
}

export const initiatives: BioRefineryInitiative[] = [
    {
      id: 'crockery',
      title: 'Biodegradable Household Crockery',
      status: 'Development & Sampling',
      statusColor: 'text-[#E4CB83] border-[#C5A04A]/50 bg-[#C5A04A]/10',
      icon: Layers,
      summary:
        'Converting agricultural residues (bagasse, wheat straw, and bamboo fibers) into sturdy, compostable plates, bowls, food trays, and takeaway clamshells that decompose naturally without microplastics.',
      points: [
        'Molded plant-fiber food containers with natural grease and water barrier properties',
        'Direct alternative to expanded polystyrene (styrofoam) and single-use PE plastics',
        'Home-compostable and commercially biodegradable under standard soil conditions',
      ],
    },
    {
      id: 'hygiene-equip',
      title: 'Sustainable Hygiene Equipment',
      status: 'Commercial Prototyping',
      statusColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
      icon: Sliders,
      summary:
        'Refillable, durable stainless steel dispensing systems and institutional metering devices built to drastically cut container disposal in hospitality and healthcare settings.',
      points: [
        'Robust mechanical pumps minimizing plastic part fatigue and leakage',
        'Modular wall-brackets and tamper-proof security locks for hotel amenities',
        'Closed-loop pouch and bulk canister refill delivery models',
      ],
    },
    {
      id: 'bioenergy',
      title: 'Bioenergy & Biofuel Exploration',
      status: 'Research Pipeline',
      statusColor: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
      icon: Flame,
      summary:
        'Investigating thermal and biochemical pathways for valorizing high-lignin agricultural residues and organic waste streams into clean energy carriers.',
      points: [
        'Feedstock characterization for dense biomass briquetting and pelletization',
        'Organic municipal and agro-industrial waste valorization studies',
        'Anaerobic biogas generation modeling for decentralized farm energy',
      ],
    },
    {
      id: 'biomass-materials',
      title: 'Biomass-Based Materials',
      status: 'Material Trials',
      statusColor: 'text-sky-300 border-sky-500/40 bg-sky-500/10',
      icon: Recycle,
      summary:
        'Utilizing non-food crop biomass and cellulose fibers for bio-composites, protective packaging inserts, and circular economy paperboard substrates.',
      points: [
        'Wheat straw and rice husk composite binders testing for corrugated board replacement',
        'Molded pulp edge protectors and shock-absorbing protective logistics packaging',
        'Zero-deforestation cellulose materials from fast-regenerating annual grasses',
      ],
    },
    {
      id: 'pilot-tech',
      title: 'Pilot Processing & Tech Partnerships',
      status: 'Technology Call',
      statusColor: 'text-purple-300 border-purple-500/40 bg-purple-500/10',
      icon: FlaskConical,
      summary:
        'Offering technical collaboration pathways for equipment manufacturers, academic institutions, and green investors to scale bio-processing methodologies.',
      points: [
        'Bench-scale to pilot-scale parameter optimization and mass-balance auditing',
        'Green extraction feasibility using eco-friendly solvents and enzymatic hydrolysates',
        'Shared patent and regional manufacturing licensing opportunities',
      ],
    },
    {
      id: 'dehydrated-produce',
      title: 'Organic Dehydrated Fruits & Vegetables',
      status: 'Export & Bulk Grades',
      statusColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
      icon: Sun,
      summary:
        'Solar-hybrid, low-temperature dehydration transforming seasonal orchard harvests and farm vegetables into shelf-stable slices, flakes, and culinary nutrient powders.',
      points: [
        'Preserves 94%+ native vitamins, pigments, and natural aroma without sulfites',
        'Available in crispy rings, vegetable dices, tea cuts, and 80–120 mesh powders',
        'Eliminates post-harvest cold-chain spoilage with 18–24 month ambient stability',
      ],
    },
  ];

interface DehydratedShowcaseItem {
  id: string;
  category: 'fruits' | 'vegetables' | 'powders' | 'facility';
  categoryLabel: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  varieties: string[];
  specs: { label: string; value: string }[];
}

const dehydratedShowcaseItems: DehydratedShowcaseItem[] = [
  {
    id: 'dehydrated-fruits',
    category: 'fruits',
    categoryLabel: 'Solar-Dried Orchard & Tropical Fruits',
    title: 'Organic Dehydrated Fruits Range',
    subtitle: 'Crisp Slices, Rings & Infused Whole Cuts',
    image: dehydratedFruitsImg,
    description:
      'Gently dehydrated at controlled solar-thermal temperatures (42°C–54°C) to concentrate natural fruit sugars and bioflavonoids with zero added sugar, zero sulfites, and vibrant natural color retention.',
    varieties: ['Sindhri & Chaunsa Mango', 'Orchard Apple Rings', 'Blood & Sweet Orange Wheels', 'Sun-Dried Figs & Apricots', 'Freeze/Air-Dried Strawberries'],
    specs: [
      { label: 'Residual Moisture', value: '6% – 10% Max' },
      { label: 'Preservatives', value: 'Zero Sulfur / Zero Sugar' },
    ],
  },
  {
    id: 'dehydrated-vegetables',
    category: 'vegetables',
    categoryLabel: 'Dehydrated Culinary & Foodservice Cuts',
    title: 'Organic Dehydrated Vegetables',
    subtitle: 'Flakes, Coins, Dices & Sun-Dried Cuts',
    image: dehydratedVegetablesImg,
    description:
      'Precision-washed, blanched, and low-temperature air-dried organic vegetables engineered for rapid rehydration in soups, ready meals, seasoning blends, and institutional pantry supply.',
    varieties: ['Spinach Leaf Flakes', 'Red & Orange Carrot Coins', 'Crimson Beetroot Chips', 'Bell Pepper Dices', 'Roma Tomato Halves & Ginger'],
    specs: [
      { label: 'Residual Moisture', value: '< 5% – 7%' },
      { label: 'Shelf Stability', value: '18 – 24 Months Ambient' },
    ],
  },
  {
    id: 'dehydrated-powders',
    category: 'powders',
    categoryLabel: 'Nutraceutical & Functional Flours',
    title: 'Micro-Milled Fruit & Veg Powders',
    subtitle: '80–120 Mesh Natural Color & Nutrition Extracts',
    image: dehydratedPowdersImg,
    description:
      'Cryo-milled organic fruit and vegetable powders delivering clean-label natural pigmentation, dietary fiber, and concentrated phytonutrients for bakery, infant foods, smoothies, and supplements.',
    varieties: ['Organic Spinach Green Powder', 'Beetroot Nitrate Powder', 'Green & Ripe Mango Amchoor', 'Rich Tomato Concentrate Powder'],
    specs: [
      { label: 'Particle Fineness', value: '80 – 120 Mesh' },
      { label: 'Purity Profile', value: '100% Pure Whole Crop' },
    ],
  },
  {
    id: 'solar-hybrid-unit',
    category: 'facility',
    categoryLabel: 'Bio-Refinery Thermal Processing Suite',
    title: 'Solar-Hybrid Cleanroom Dehydration',
    subtitle: 'Closed-Loop Airflow & Food-Grade Traceability',
    image: solarDehydrationUnitImg,
    description:
      'Integrated food-grade AISI 304 stainless steel rack dehydration chambers powered by solar thermal collectors with HEPA-filtered dehumidification—cutting fossil fuel drying footprints by up to 72%.',
    varieties: ['ISO 22000 / HACCP Workflow', '10–25 kg Foil-Lined Export Bags', 'Custom Retail & Private Label Pouches'],
    specs: [
      { label: 'Renewable Heat Share', value: 'Up to 72% Solar' },
      { label: 'Spoilage Prevention', value: 'Zero Post-Harvest Waste' },
    ],
  },
];

const biorefGlossaryMap: Record<string, { termId: string; label: string }[]> = {
  'crockery': [
    { termId: 'bagasse', label: 'Sugarcane Bagasse' },
    { termId: 'molded-pulp', label: 'Thermoformed Fiber' },
    { termId: 'pfas-free-barrier', label: 'PFAS-Free Barrier' },
  ],
  'hygiene-equip': [
    { termId: 'circular-biorefinery', label: 'Circular Dispensing' },
  ],
  'bioenergy': [
    { termId: 'lignocellulose', label: 'Lignocellulose Biomass' },
  ],
  'biomass-materials': [
    { termId: 'lignocellulose', label: 'Cellulose Polymers' },
    { termId: 'molded-pulp', label: 'Molded Fiber' },
  ],
  'co-development': [
    { termId: 'circular-biorefinery', label: 'Bio-Refining Cascades' },
  ],
};

export const BioRefinerySection: React.FC<BioRefinerySectionProps> = ({
  onOpenInquiry,
  onOpenGlossary,
}) => {
  const [dehydratedFilter, setDehydratedFilter] = useState<'all' | 'fruits' | 'vegetables' | 'powders' | 'facility'>('all');

  const filteredDehydratedItems =
    dehydratedFilter === 'all'
      ? dehydratedShowcaseItems
      : dehydratedShowcaseItems.filter((item) => item.category === dehydratedFilter);

  return (
    <section id="biorefinery" className="py-24 bg-[#081A33] text-white relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#102B52]/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#43845B]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Split Header & Visual Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          
          <div className="lg:col-span-6 space-y-6 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#E4CB83] uppercase">
              <Factory className="w-4 h-4 text-[#C5A04A] shrink-0" />
              <span>Pillar 03 · Industrial Biotechnology & Circular Economy</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Turning Biological Resources into{' '}
              <span className="text-[#C5A04A]">Sustainable Value.</span>
            </h2>

            <div className="w-20 h-1 bg-[#C5A04A] rounded-full" />

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Cropix Bio-Refinery explores practical pathways for converting biological resources and agricultural
              residues into useful everyday materials, biodegradable packaging, and renewable-energy opportunities.
            </p>

            <div className="pt-2 flex flex-wrap gap-3 sm:gap-4">
              <button
                onClick={() => onOpenInquiry('Bio-Refinery Project Discussion')}
                className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                Explore Bio-Refinery Opportunities
              </button>

              <button
                onClick={() => onOpenInquiry('Technology Partnership & Pilot Co-development')}
                className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-white bg-[#102B52] hover:bg-[#183C69] border border-[#C5A04A]/40 rounded-xl transition-all cursor-pointer"
              >
                Discuss Technology Partnership
              </button>

              {onOpenGlossary && (
                <button
                  type="button"
                  onClick={() => onOpenGlossary('bagasse')}
                  className="w-full sm:w-auto justify-center px-4 py-3 text-sm font-semibold text-[#E4CB83] hover:text-white bg-white/5 hover:bg-white/10 border border-[#C5A04A]/30 rounded-xl transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-[#C5A04A]" />
                  <span>Bio-Refinery Glossary</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 relative min-w-0">
            <div className="relative rounded-2xl overflow-hidden border border-[#C5A04A]/40 shadow-2xl group">
              <SmartImage
                src={biorefineryImg}
                alt="Cropix Bio-Refinery pilot testing and sustainable molded fiber sample display"
                className="w-full h-[260px] sm:h-[380px] lg:h-[420px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081A33] via-transparent to-transparent opacity-80 pointer-events-none" />
              
              <div className="sm:absolute sm:bottom-4 sm:left-4 sm:right-4 p-4 sm:rounded-xl bg-[#102B52]/95 sm:bg-[#102B52]/90 backdrop-blur-md border-t sm:border border-[#C5A04A]/30">
                <div className="text-xs font-semibold text-[#E4CB83] uppercase tracking-wide">
                  Clean Production & Waste Valorization
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-200 mt-0.5">
                  Pioneering sustainable tableware and bio-based industrial alternatives from regional agricultural residues.
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Feature Cards Grid (5 Initiatives with clear readiness distinction) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={`bioref-${item.id}`}
                className="bg-[#102B52]/50 backdrop-blur-sm border border-slate-700/80 hover:border-[#C5A04A] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between scroll-mt-24"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#081A33] border border-[#C5A04A]/30 text-[#C5A04A] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    {/* Unboxed Status Tag */}
                    <span className="text-[11px] font-semibold tracking-wider text-[#E4CB83] uppercase">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5">{item.title}</h3>
                  
                  {item.id === 'hygiene-equip' && (
                    <div className="mb-3.5 rounded-xl overflow-hidden border border-[#C5A04A]/30 bg-[#06090F] group">
                      <div className="h-44 sm:h-48 flex items-center justify-center p-2">
                        <SmartImage
                          src="/assets/aistudio/SS_Dispensors_f3f1e84d.jpeg"
                          alt="Divine Refillable Stainless Steel Liquid Soap Dispensers"
                          studioFraming={true}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="px-3 py-1.5 bg-[#081A33] border-t border-[#C5A04A]/20 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#E4CB83]">Divine 304 Series</span>
                        <span className="text-[10px] text-slate-300">Refill & PET Compatible</span>
                      </div>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {item.summary}
                  </p>

                  {/* Technical Standards & Materials Glossary Trigger */}
                  {biorefGlossaryMap[item.id] && onOpenGlossary && (
                    <div className="mb-3.5 p-2.5 bg-[#081A33]/80 rounded-xl border border-slate-700/80">
                      <div className="text-[10px] font-bold text-[#E4CB83] uppercase tracking-wider mb-1">
                        Technical Standards & Materials
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {biorefGlossaryMap[item.id].map((gItem) => (
                          <span
                            key={gItem.termId}
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-slate-200 bg-white/10 px-2 py-0.5 rounded-md border border-white/10"
                          >
                            <span>{gItem.label}</span>
                            <GlossaryInfoButton
                              termId={gItem.termId}
                              onOpenGlossary={onOpenGlossary}
                              size="xs"
                              className="text-slate-300 hover:text-[#E4CB83]"
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <ul className="space-y-2 border-t border-slate-700/60 pt-3">
                    {item.points.map((pt, i) => (
                      <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                        <span className="text-[#C5A04A] mt-0.5">▪</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-700/60">
                  <button
                    onClick={() => onOpenInquiry(`Bio-Refinery Inquiry: ${item.title}`)}
                    className="w-full py-2 px-3 text-xs font-semibold text-[#E4CB83] hover:text-white bg-[#081A33] hover:bg-[#183C69] border border-[#C5A04A]/30 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Request a Project Discussion</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ===================================================================== */}
        {/* SUB-SECTION: ORGANIC DEHYDRATED FRUITS & VEGETABLES                   */}
        {/* ===================================================================== */}
        <div
          id="bioref-dehydrated-produce"
          className="mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-slate-700/70 scroll-mt-24"
        >
          {/* Subsection Header + Interactive Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl space-y-3 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#85E0A3] uppercase">
                <Sun className="w-4 h-4 text-[#C5A04A] shrink-0" />
                <span>Bio-Refinery Value Addition · Solar-Hybrid Preservation</span>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Organic Dehydrated{' '}
                <span className="text-[#C5A04A]">Fruits &amp; Vegetables.</span>
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Eliminating seasonal post-harvest crop losses through clean-room solar-hybrid dehydration. We process
                farm-fresh organic orchard fruits, leafy greens, and root crops into shelf-stable slices, culinary
                flakes, and high-potency botanical powders for global food manufacturers, bakeries, and organic retail brands.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#102B52]/80 border border-slate-700/80 rounded-2xl self-start lg:self-end max-w-full">
              {[
                { id: 'all' as const, label: 'All Produce' },
                { id: 'fruits' as const, label: 'Organic Fruits' },
                { id: 'vegetables' as const, label: 'Vegetables' },
                { id: 'powders' as const, label: 'Milled Powders' },
                { id: 'facility' as const, label: 'Drying Suite' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDehydratedFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    dehydratedFilter === tab.id
                      ? 'bg-[#C5A04A] text-[#081A33] font-bold shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Value Highlights Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {[
              { metric: '94%+', label: 'Phytonutrient Retention', detail: 'Low-temp 42–54°C solar airflow' },
              { metric: '100% Pure', label: 'Zero Sulfites & Additives', detail: 'Clean-label organic export spec' },
              { metric: '18–24 Mo', label: 'Ambient Shelf Stability', detail: 'Zero cold-chain transport burden' },
              { metric: '80–120 Mesh', label: 'Whole, Cut & Powder Formats', detail: 'Bulk 10–25 kg & private label' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#102B52]/40 border border-slate-700/70 min-w-0"
              >
                <div className="text-lg sm:text-xl font-black text-[#E4CB83] tracking-tight">
                  {stat.metric}
                </div>
                <div className="text-xs font-bold text-white mt-0.5">{stat.label}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{stat.detail}</div>
              </div>
            ))}
          </div>

          {/* 4-Card Illustrated Produce & Processing Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredDehydratedItems.map((card) => (
              <div
                key={card.id}
                className="group min-w-0 bg-[#102B52]/55 backdrop-blur-sm border border-slate-700/80 hover:border-[#C5A04A]/80 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="min-w-0">
                  {/* Studio Image Frame */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#06090F]">
                    <SmartImage
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081A33] via-transparent to-transparent opacity-70 pointer-events-none" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#E4CB83] bg-[#081A33]/85 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#C5A04A]/30">
                        {card.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <div>
                      <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#E4CB83] transition-colors">
                        {card.title}
                      </h4>
                      <div className="text-xs font-medium text-[#85E0A3] mt-0.5">
                        {card.subtitle}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {card.description}
                    </p>

                    {/* Varieties / Offerings List */}
                    <div className="pt-3 border-t border-slate-700/60">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#E4CB83] mb-2">
                        Core Varieties &amp; Export Configurations
                      </div>
                      <ul className="space-y-1.5">
                        {card.varieties.map((variety, vIdx) => (
                          <li key={vIdx} className="text-xs text-slate-200 flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#43845B] shrink-0 mt-0.5" />
                            <span>{variety}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specs Strip */}
                    <div className="grid grid-cols-2 gap-2.5 pt-2">
                      {card.specs.map((spec, sIdx) => (
                        <div
                          key={sIdx}
                          className="p-2.5 rounded-xl bg-[#081A33]/80 border border-slate-700/80 min-w-0"
                        >
                          <div className="text-[10px] uppercase tracking-wider text-slate-400">
                            {spec.label}
                          </div>
                          <div className="text-xs font-bold text-white mt-0.5 truncate">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`Organic Dehydrated Produce Inquiry: ${card.title}`)}
                    className="w-full py-2.5 px-4 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request Export Samples &amp; Pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Wholesale & OEM Packaging Callout */}
          <div className="mt-8 p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-[#102B52] via-[#0B2242] to-[#102B52] border border-[#C5A04A]/35 flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="space-y-1 text-center md:text-left min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#85E0A3]">
                <Package className="w-4 h-4 text-[#C5A04A] shrink-0" />
                <span>Custom Cut Sizing, Private Label &amp; Bulk Food-Service</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-white">
                Need contract dehydration, organic fruit blends, or OEM vegetable powders?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                Our bio-refinery food-grade line supplies moisture-barrier foil pouches, bulk 25 kg kraft cartons, and
                phytosanitary-certified container lots tailored for global importers and food formulators.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry('Organic Dehydrated Fruits & Vegetables — Custom Bulk / OEM Supply')}
              className="w-full md:w-auto shrink-0 px-6 py-3 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Leaf className="w-4 h-4" />
              <span>Discuss Dehydrated Produce Supply</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
