import React, { useState } from 'react';
import {
  Calendar,
  Compass,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Leaf,
  Globe2,
  Factory,
} from 'lucide-react';

export interface Milestone {
  id: string;
  year: string;
  phase: string;
  title: string;
  category: 'Research & Inception' | 'Corporate & Products' | 'Bio-Refinery & Agronomy' | 'Global Expansion';
  pillarFocus: string;
  taglinePillar: 'Strategy' | 'Growth' | 'Success';
  summary: string;
  deliverables: string[];
  strategicImpact: string;
}

const milestonesData: Milestone[] = [
  {
    id: 'milestone-1',
    year: 'Foundational Phase',
    phase: 'Phase 01',
    title: 'Botanical Mapping & Natural Resource Assessment',
    category: 'Research & Inception',
    pillarFocus: 'Valuable Botanical Resources',
    taglinePillar: 'Strategy',
    summary:
      'Initiated comprehensive botanical resource surveys across the Indus River basin and semi-arid agro-ecological zones. Prioritized high-yield, drought-resilient species including Aloe Vera (Aloe barbadensis), Moringa oleifera, and Neem for commercial viability.',
    deliverables: [
      'Botanical profiling and active constituent feasibility mapping for regional flora',
      'Preliminary farmer cooperative networks established for non-conventional crops',
      'Technical baseline for organic extract stabilization without aggressive synthetic preservatives',
    ],
    strategicImpact:
      'Laid the scientific foundation for non-conventional botanical sourcing and scalable contract farming models.',
  },
  {
    id: 'milestone-2',
    year: 'Corporate Genesis',
    phase: 'Phase 02',
    title: 'Corporate Incorporation & Brand Architecture',
    category: 'Corporate & Products',
    pillarFocus: 'Corporate Identity & Governance',
    taglinePillar: 'Strategy',
    summary:
      'Formal incorporation of Cropix International (SMC Pvt.) Ltd. as a registered Single Member Company headquartered at Noon Avenue, Lahore, Pakistan. Formulated the unified corporate doctrine: "Strategy. Growth. Success."',
    deliverables: [
      'Official statutory incorporation under corporate regulatory frameworks',
      'Establishment of the integrated 5-pillar commercial architecture',
      'Registration of the official Cropix emblem featuring the global grid and upward growth arrow',
    ],
    strategicImpact:
      'Created a single, transparent corporate vehicle capable of handling complex domestic and international B2B engagements.',
  },
  {
    id: 'milestone-3',
    year: 'Product Development',
    phase: 'Phase 03',
    title: 'Hygiene Systems & Botanical Formulations Engineering',
    category: 'Corporate & Products',
    pillarFocus: 'Consumer & Professional Products',
    taglinePillar: 'Growth',
    summary:
      'Engineered initial commercial formulation suites for organic-inspired Aloe personal care, liquid handwash, and multi-surface concentrates, paired with architectural brushed AISI 304 stainless steel refillable dispensers.',
    deliverables: [
      'R&D completion of pH-balanced, plant-surfactant hygiene liquid formulations',
      'Prototyping of tamper-proof stainless steel wall-mounted dispensing hardware for luxury hospitality',
      'OEM/private-label modular packaging frameworks for corporate washrooms and institutional buyers',
    ],
    strategicImpact:
      'Transitioned botanical raw concepts into market-ready finished consumer and commercial janitorial product lines.',
  },
  {
    id: 'milestone-4',
    year: 'Sustainable Innovation',
    phase: 'Phase 04',
    title: 'Bio-Refinery Sampling & Agronomic Biofertilizer Trials',
    category: 'Bio-Refinery & Agronomy',
    pillarFocus: 'Bio-Refinery & Smarter Agriculture',
    taglinePillar: 'Growth',
    summary:
      'Expanded technological scope to circular bio-economy applications. Commenced sampling of biodegradable molded fiber tableware from wheat straw and bagasse residues alongside microbial biofertilizer inoculant trials.',
    deliverables: [
      'Formed sample production parameters for compostable takeout clamshells and plates',
      'In-situ crop residue digestion evaluations to mitigate open-field stubble burning',
      'Formulation of microbial consortia targeting soil organic carbon revival and root absorption',
    ],
    strategicImpact:
      'Validated circular waste valorization pathways, bridging agricultural byproducts with commercial packaging substitution.',
  },
  {
    id: 'milestone-5',
    year: 'Market Integration',
    phase: 'Phase 05',
    title: 'Cropix News Launch & Maritime Trade Corridor Mapping',
    category: 'Global Expansion',
    pillarFocus: 'Trade Intelligence & Logistics',
    taglinePillar: 'Success',
    summary:
      'Launched Cropix News intelligence center to monitor global freight rates, tariffs, and green trade directives. Established export shipping routes utilizing Karachi maritime hubs (KICT/PICT/QICT) toward GCC, Central Asian, and European corridors.',
    deliverables: [
      'Inauguration of commercial opportunity analysis platform covering international freight and agro-commodities',
      'Logistics blueprints for bulk containerized shipping of botanical ingredients and hygiene concentrates',
      'Inbound partnership portal operational for overseas distributors and institutional facilities',
    ],
    strategicImpact:
      'Turned market data into direct actionable export channels for regional sustainable products.',
  },
  {
    id: 'milestone-6',
    year: 'Growth Horizon',
    phase: 'Phase 06',
    title: 'Scaled Industrial Co-Development & Global Distribution',
    category: 'Global Expansion',
    pillarFocus: 'Strategic Alliances & Scaling',
    taglinePillar: 'Success',
    summary:
      'Advancing strategic discussions with international distributors, green packaging adopters, and technology partners to scale bio-refinery pilot lines and expand private-label manufacturing networks globally.',
    deliverables: [
      'Territory-level exclusive distribution agreements across target overseas jurisdictions',
      'Industrial joint-venture feasibility for full-scale molded agricultural fiber manufacturing',
      'Collaborative agronomy partnerships with commercial agricultural cooperatives and export growers',
    ],
    strategicImpact:
      'Positioning Cropix International as a premier South Asian innovation hub for nature-based sustainable commerce.',
  },
];

interface TimelineSectionProps {
  onOpenInquiry: (topic?: string) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ onOpenInquiry }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const categories = [
    'All',
    'Research & Inception',
    'Corporate & Products',
    'Bio-Refinery & Agronomy',
    'Global Expansion',
  ];

  const filteredMilestones =
    activeCategory === 'All'
      ? milestonesData
      : milestonesData.filter((m) => m.category === activeCategory);

  const currentMilestone =
    filteredMilestones[activeIndex] || filteredMilestones[0] || milestonesData[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredMilestones.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < filteredMilestones.length - 1 ? prev + 1 : 0));
  };

  const pillarIcons: Record<string, typeof Leaf> = {
    'Strategy': Compass,
    'Growth': TrendingUp,
    'Success': Sparkles,
  };

  const TaglineIcon = pillarIcons[currentMilestone.taglinePillar] || TrendingUp;

  return (
    <section id="timeline" className="py-24 bg-white border-b border-[#E4E7EC] relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A04A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#102B52]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase mb-2">
              <TrendingUp className="w-4 h-4 text-[#43845B]" />
              <span>Historical Milestones & Growth Trajectory</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
              Milestones That Define Our{' '}
              <span className="text-[#C5A04A]">Strategic Path.</span>
            </h2>

            <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

            <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
              Explore the purposeful evolution of Cropix International—from initial botanical resource mapping
              and single-member incorporation to integrated circular bio-refinery sampling and international trade corridors.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F7F2] rounded-xl border border-[#E4E7EC] shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-white text-[#102B52] shadow-xs border border-[#E4E7EC]'
                    : 'text-[#697586] hover:text-[#102B52]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Progress Stepper Bar */}
        <div className="mb-10 bg-[#F8F7F2] p-4 sm:p-6 rounded-2xl border border-[#E4E7EC] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
              Growth Sequence ({activeIndex + 1} of {filteredMilestones.length})
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-lg border border-[#E4E7EC] bg-white text-[#102B52] hover:bg-[#102B52] hover:text-[#E4CB83] transition-colors cursor-pointer"
                aria-label="Previous milestone"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-1.5 rounded-lg border border-[#E4E7EC] bg-white text-[#102B52] hover:bg-[#102B52] hover:text-[#E4CB83] transition-colors cursor-pointer"
                aria-label="Next milestone"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Step Indicator Pills with growth line */}
          <div className="relative">
            {/* Connecting Track Line */}
            <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-[#E4E7EC] -translate-y-1/2 z-0 hidden sm:block" />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 relative z-10">
              {filteredMilestones.map((m, idx) => {
                const isCurrent = idx === activeIndex;
                const isPast = idx < activeIndex;

                return (
                  <button
                    key={m.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`p-3 rounded-xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between border ${
                      isCurrent
                        ? 'bg-[#102B52] text-white border-[#C5A04A] shadow-md scale-[1.02]'
                        : isPast
                        ? 'bg-white text-[#102B52] border-[#43845B]/40 hover:border-[#102B52]'
                        : 'bg-white text-[#697586] border-[#E4E7EC] hover:border-[#C5A04A]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className={`text-[10px] font-bold tracking-wider uppercase ${
                          isCurrent ? 'text-[#E4CB83]' : isPast ? 'text-[#43845B]' : 'text-[#697586]'
                        }`}
                      >
                        {m.phase}
                      </span>
                      {isPast ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#43845B]" />
                      ) : (
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isCurrent ? 'bg-[#C5A04A]' : 'bg-slate-300'
                          }`}
                        />
                      )}
                    </div>
                    <div className="text-xs font-bold truncate leading-tight">{m.year}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Milestone Deep Dive Card */}
        <div className="bg-[#F8F7F2]/80 rounded-3xl border border-[#C5A04A]/40 p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Milestone Narrative */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-mono font-bold text-[#102B52] bg-white px-3 py-1 rounded-md border border-[#E4E7EC]">
                  {currentMilestone.phase} · {currentMilestone.year}
                </span>
                <span className="text-[#C5A04A] font-semibold">
                  {currentMilestone.category}
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-[#43845B] font-semibold">
                  {currentMilestone.pillarFocus}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#102B52] leading-snug">
                {currentMilestone.title}
              </h3>

              <p className="text-sm sm:text-base text-[#344054] leading-relaxed">
                {currentMilestone.summary}
              </p>

              {/* Key Deliverables */}
              <div className="space-y-2.5 pt-2">
                <div className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                  Strategic Deliverables & Milestones
                </div>
                <div className="space-y-2">
                  {currentMilestone.deliverables.map((del, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#344054]">
                      <CheckCircle2 className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategic Impact Highlight */}
              <div className="p-4 rounded-xl bg-white border border-[#E4E7EC] shadow-xs">
                <div className="text-[11px] font-bold text-[#C5A04A] uppercase tracking-wider mb-1">
                  Commercial & Strategic Realization
                </div>
                <div className="text-xs sm:text-sm text-[#102B52] font-medium leading-relaxed">
                  {currentMilestone.strategicImpact}
                </div>
              </div>

            </div>

            {/* Right Column: Corporate Alignment & Action Card */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Pillar Compass Box */}
              <div className="p-6 rounded-2xl bg-[#102B52] text-white border border-[#C5A04A]/40 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider">
                    <TaglineIcon className="w-4 h-4 text-[#C5A04A]" />
                    <span>Core Value Anchor</span>
                  </div>
                  <span className="text-xs font-bold text-[#C5A04A] border border-[#C5A04A]/40 px-2.5 py-0.5 rounded-full">
                    {currentMilestone.taglinePillar}
                  </span>
                </div>

                <div className="text-lg font-bold">
                  Guided by: "{currentMilestone.taglinePillar.toUpperCase()}"
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {currentMilestone.taglinePillar === 'Strategy' &&
                    'Careful market mapping, regulatory compliance, and rigorous identification of valuable plant biodiversity before capital deployment.'}
                  {currentMilestone.taglinePillar === 'Growth' &&
                    'Engineering commercial formulation recipes, scalable dispensers, and residue testing to create commercial value.'}
                  {currentMilestone.taglinePillar === 'Success' &&
                    'Opening direct international trade routes, intelligence-driven export contracts, and long-term joint ventures.'}
                </p>

                <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-400">
                  <span>Cropix International (SMC Pvt.) Ltd.</span>
                  <span className="text-[#E4CB83]">Lahore, Pakistan</span>
                </div>
              </div>

              {/* Action Callout */}
              <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] shadow-xs space-y-3">
                <div className="text-xs font-bold text-[#102B52]">
                  Collaborate On This Development Pillar
                </div>
                <p className="text-xs text-[#697586] leading-relaxed">
                  Interested in procurement, contract cultivation, or joint industrial venture related to {currentMilestone.pillarFocus}?
                </p>
                <button
                  onClick={() =>
                    onOpenInquiry(`Timeline Roadmap Inquiry: ${currentMilestone.title}`)
                  }
                  className="w-full py-2.5 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Discuss Commercial Collaboration</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* 5 Pillars Maturity Overview Strip */}
        <div className="mt-14 pt-10 border-t border-[#E4E7EC]">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#C5A04A] uppercase tracking-wider">
              Integrated Capabilities
            </span>
            <h4 className="text-xl sm:text-2xl font-bold text-[#102B52] mt-1">
              Five Interlocking Pillars of Growth
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                icon: Leaf,
                title: 'Botanicals',
                status: 'Sourced & Characterized',
                desc: 'Aloe Vera, Moringa, Neem & herbal raw ingredients mapped.',
              },
              {
                icon: Layers,
                title: 'Finished Products',
                status: 'Commercial Formulations',
                desc: 'Organic cosmetics, liquid hygiene & stainless dispensers.',
              },
              {
                icon: Factory,
                title: 'Bio-Refinery',
                status: 'Pilot Sampling Active',
                desc: 'Biodegradable fiber tableware & biomass valorization.',
              },
              {
                icon: TrendingUp,
                title: 'Agronomy',
                status: 'Biological Inputs',
                desc: 'Biofertilizers & crop stubble digestion solutions.',
              },
              {
                icon: Globe2,
                title: 'Global Trade',
                status: 'Maritime Corridors',
                desc: 'Karachi port connectivity & Cropix News intelligence.',
              },
            ].map((col, idx) => {
              const Icon = col.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] hover:border-[#C5A04A] transition-colors shadow-2xs"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#102B52] text-[#E4CB83] flex items-center justify-center mb-2.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-xs font-bold text-[#102B52]">{col.title}</div>
                  <div className="text-[10px] font-semibold text-[#43845B] uppercase tracking-wide mt-0.5">
                    {col.status}
                  </div>
                  <div className="text-[11px] text-[#697586] mt-1.5 leading-snug">
                    {col.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
