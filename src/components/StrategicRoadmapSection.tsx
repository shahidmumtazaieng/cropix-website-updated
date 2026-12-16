import React, { useState, useRef, useEffect } from 'react';
import {
  ROADMAP_MILESTONES,
  STRATEGIC_METRICS,
  RoadmapMilestone,
  RoadmapPillar,
} from '../data/strategicRoadmapData';
import { RoadmapMilestoneModal } from './RoadmapMilestoneModal';
import {
  Calendar,
  Compass,
  ArrowRight,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Building2,
  FlaskConical,
  Globe2,
  CheckCircle2,
  Target,
  Layers,
  ArrowUpRight,
  Beaker,
  Award,
  Microscope,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface StrategicRoadmapSectionProps {
  onOpenInquiry: (topic?: string) => void;
}

// R&D Milestones Breakdown by Year
export interface YearRDBreakdown {
  year: '2026' | '2027' | '2028';
  focusTheme: string;
  leadBiotechProject: string;
  scientificBreakthrough: string;
  keyKpis: { label: string; value: string }[];
  rdMilestones: {
    id: string;
    title: string;
    targetOutcome: string;
    stage: 'Active' | 'Validation' | 'Scheduled' | 'Research';
  }[];
  partnerInstitutions: string;
  patentMilestone: string;
}

export const YEAR_RD_BREAKDOWNS: Record<'2026' | '2027' | '2028', YearRDBreakdown> = {
  '2026': {
    year: '2026',
    focusTheme: 'Phytochemical Preservation, Acemannan Stabilization & Bio-Tablets',
    leadBiotechProject: 'Acemannan Bio-Fractionation & Low-Temp Lyophilization',
    scientificBreakthrough:
      'Proprietary cold ceramic membrane ultrafiltration yielding >18% acemannan polysaccharide fractions with zero thermal degradation and aloin <1 ppm.',
    keyKpis: [
      { label: 'Acemannan Purity', value: '>18% Bioactive' },
      { label: 'Aloin Content', value: '<1 ppm (Pure)' },
      { label: 'Effervescence', value: '<45s Dissolution' },
      { label: 'Phyto-Retention', value: '>96.4% Terpenes' },
    ],
    rdMilestones: [
      {
        id: 'rd-26-1',
        title: 'Ceramic Membrane Ultrafiltration Skid',
        targetOutcome: 'Non-thermal clarification of inner leaf aloe mucilage without chemical flocculants.',
        stage: 'Active',
      },
      {
        id: 'rd-26-2',
        title: 'Bio-Tablet Effervescent Dissolution Trials',
        targetOutcome: 'Cold-compressed bio-fertilizer tablet matrix with zero nutrient caking.',
        stage: 'Validation',
      },
      {
        id: 'rd-26-3',
        title: 'Low-Temp (38°C) Solar Cryo-Milling',
        targetOutcome: 'Preservation of sensitive chlorophyll and polyphenols in dried Moringa.',
        stage: 'Active',
      },
      {
        id: 'rd-26-4',
        title: 'HPLC & GC-MS Purity Verification',
        targetOutcome: 'Third-party validated certificate of analysis for export cosmetic batches.',
        stage: 'Scheduled',
      },
    ],
    partnerInstitutions: 'University Biochemical Research Labs & European Herbal Pharmacopeia Advisors',
    patentMilestone: 'Provisional patent filing for non-thermal enzyme-free aloe stabilization.',
  },
  '2027': {
    year: '2027',
    focusTheme: 'PFAS-Free Circular Biomaterials, Bio-Resins & Supercritical Extraction',
    leadBiotechProject: '100% Molded Fiber Circular Bio-Resins & Barrier Coatings',
    scientificBreakthrough:
      'Commercialization of aquatic plant alginates and plant waxes to provide water and lipid resistance for thermoformed bagasse tableware with <75 days full soil degradation.',
    keyKpis: [
      { label: 'Soil Biodegradation', value: '<75 Days Full' },
      { label: 'Oil/Water Cobb', value: '<20 g/m² (PFAS-Free)' },
      { label: 'Thermal Range', value: '-20°C to +140°C' },
      { label: 'Plastic Offset', value: '400 MT/Year' },
    ],
    rdMilestones: [
      {
        id: 'rd-27-1',
        title: 'PFAS-Free Plant Alginate Barrier Formulation',
        targetOutcome: 'Elimination of synthetic fluorochemicals on disposable dining ware.',
        stage: 'Scheduled',
      },
      {
        id: 'rd-27-2',
        title: 'Supercritical CO2 Botanical Extraction Pilot',
        targetOutcome: 'Solvent-free lipophilic extraction for pure cold-pressed neem & moringa oils.',
        stage: 'Research',
      },
      {
        id: 'rd-27-3',
        title: 'Class 100,000 Cleanroom Validation',
        targetOutcome: 'Zero microbiological contamination protocols for EU cosmetic bulk export.',
        stage: 'Scheduled',
      },
      {
        id: 'rd-27-4',
        title: 'Cassava Starch Biopolymer Compounding',
        targetOutcome: 'High-tensile compostable film extrusion for retail shopping bags.',
        stage: 'Validation',
      },
    ],
    partnerInstitutions: 'Pulp Molding Machine Engineering Consortium & Sustainable Materials Research Institutes',
    patentMilestone: 'FDA 21 CFR & EU Regulation No 10/2011 Food Contact Migration Certifications.',
  },
  '2028': {
    year: '2028',
    focusTheme: 'Micro-Encapsulated Bio-Inoculants, Smart Agro-IoT & Carbon MRV',
    leadBiotechProject: 'Controlled-Release Micro-Encapsulated Biofertilizers & Inoculants',
    scientificBreakthrough:
      'Alginate-chitosan microcapsules protecting living mycorrhizal fungi and nitrogen-fixing bacteria against high UV and desert soil temperatures, extending viability to 18 months.',
    keyKpis: [
      { label: 'Microbial Viability', value: '>90% @ 18 Mo.' },
      { label: 'Synthetic NPK Cut', value: '30% Reduction' },
      { label: 'Telemetry Grid', value: '1 Node / 25 Acres' },
      { label: 'Carbon Offset', value: '8,400 tCO2e/Yr' },
    ],
    rdMilestones: [
      {
        id: 'rd-28-1',
        title: 'Microbial Micro-Encapsulation Scale-Up',
        targetOutcome: 'Extrusion encapsulation protecting Bacillus subtilis & mycorrhizal spore viability.',
        stage: 'Research',
      },
      {
        id: 'rd-28-2',
        title: 'Root-Zone Telemetry Sensor Mesh',
        targetOutcome: 'LoRaWAN IoT nodes tracking real-time nitrate fluxes & soil moisture.',
        stage: 'Scheduled',
      },
      {
        id: 'rd-28-3',
        title: 'Carbon MRV Satellite Methodology',
        targetOutcome: 'Multispectral remote-sensing verification under Gold Standard/Verra registries.',
        stage: 'Research',
      },
      {
        id: 'rd-28-4',
        title: 'Pharma-Grade Bioactive Crystallization',
        targetOutcome: 'Commercial crystallization facility for pure botanical polyphenols.',
        stage: 'Research',
      },
    ],
    partnerInstitutions: 'International Ag-Biotech Institutes, Carbon Registry Methodologists & Field Agronomists',
    patentMilestone: '3 Intellectual Property filings & biological registrations in North America and Australia.',
  },
};

export const StrategicRoadmapSection: React.FC<StrategicRoadmapSectionProps> = ({
  onOpenInquiry,
}) => {
  const { t } = useLanguage();
  const [selectedYear, setSelectedYear] = useState<'all' | '2026' | '2027' | '2028'>('all');
  const [selectedPillar, setSelectedPillar] = useState<RoadmapPillar>('all');
  const [activeModalMilestone, setActiveModalMilestone] = useState<RoadmapMilestone | null>(null);
  const [hoveredMilestoneId, setHoveredMilestoneId] = useState<string | null>(null);
  const [mobileExpandedMilestoneId, setMobileExpandedMilestoneId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Filter milestones based on selectedYear and selectedPillar
  const filteredMilestones = ROADMAP_MILESTONES.filter((m) => {
    const matchesYear = selectedYear === 'all' || m.year === selectedYear;
    const matchesPillar = selectedPillar === 'all' || m.pillar === selectedPillar;
    return matchesYear && matchesPillar;
  });

  // Track scroll state for arrow buttons
  const checkScrollState = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  useEffect(() => {
    checkScrollState();
    window.addEventListener('resize', checkScrollState);
    return () => window.removeEventListener('resize', checkScrollState);
  }, [filteredMilestones]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 380;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(checkScrollState, 350);
    }
  };

  const getPillarIcon = (pillar: string) => {
    switch (pillar) {
      case 'expansion':
        return <Globe2 className="w-4 h-4 text-[#C5A04A]" />;
      case 'rd':
        return <FlaskConical className="w-4 h-4 text-[#43845B]" />;
      case 'infrastructure':
        return <Building2 className="w-4 h-4 text-[#102B52]" />;
      default:
        return <Layers className="w-4 h-4 text-[#C5A04A]" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in-progress':
        return 'border-emerald-500 bg-emerald-500 text-white';
      case 'active-prep':
        return 'border-amber-500 bg-amber-500 text-white';
      case 'scheduled':
        return 'border-[#102B52] bg-[#102B52] text-white';
      case 'vision':
        return 'border-[#C5A04A] bg-[#C5A04A] text-[#081A33]';
      default:
        return 'border-slate-400 bg-slate-400 text-white';
    }
  };

  const getStageBadge = (stage: string) => {
    switch (stage) {
      case 'Active':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'Validation':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Scheduled':
        return 'bg-sky-500/20 text-sky-300 border-sky-500/40';
      default:
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
    }
  };

  return (
    <section id="roadmap" className="py-24 bg-[#081A33] text-white relative overflow-hidden">
      {/* Background ambient lighting accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C5A04A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#43845B]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#1e3a5f_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-slate-800">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#E4CB83] uppercase">
              <span className="w-6 h-[1.5px] bg-[#C5A04A]" />
              <span>3-YEAR STRATEGIC ROADMAP · 2026–2028 · FUTURE HORIZONS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Scaling Expansion, R&D & Infrastructure
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              A chronological blueprint detailing our capital deployment, pharmaceutical-grade botanical extraction facilities, circular bio-refinery commercialization, and international trade corridors across the next 36 months.
            </p>

            {/* Interactive Hover Instruction Notice */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#43845B]/20 border border-[#43845B]/40 text-xs font-medium text-emerald-300">
              <FlaskConical className="w-3.5 h-3.5 text-[#E4CB83] animate-pulse" />
              <span>
                <strong>Hover over any roadmap phase</strong> to reveal the active R&D milestones breakdown for that year.
              </span>
            </div>
          </div>

          {/* Slider Navigation Arrows (Desktop) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleScroll('left')}
              disabled={!canScrollLeft}
              className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm hover:border-[#C5A04A]"
              aria-label="Scroll roadmap left"
            >
              <ChevronLeft className="w-5 h-5 text-[#E4CB83]" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              disabled={!canScrollRight}
              className="p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white border border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm hover:border-[#C5A04A]"
              aria-label="Scroll roadmap right"
            >
              <ChevronRight className="w-5 h-5 text-[#E4CB83]" />
            </button>
          </div>
        </div>

        {/* 3-Year Strategic Target Metrics Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 py-10 border-b border-slate-800">
          {STRATEGIC_METRICS.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C5A04A]/50 transition-colors backdrop-blur-sm"
            >
              <div className="text-2xl sm:text-3xl font-black text-[#E4CB83] tracking-tight">
                {item.metric}
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-1">
                {item.label}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                {item.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 py-8 min-w-0">
          
          {/* Year Segmented Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl overflow-x-auto max-w-full min-w-0">
            {(['all', '2026', '2027', '2028'] as const).map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedYear === year
                    ? 'bg-[#C5A04A] text-[#081A33] font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {year === 'all' ? 'All 3 Years' : `Year ${year}`}
              </button>
            ))}
          </div>

          {/* Strategic Pillar Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-white/5 border border-white/10 rounded-xl overflow-x-auto max-w-full min-w-0">
            {[
              { id: 'all' as const, label: 'All Pillars' },
              { id: 'expansion' as const, label: 'Planned Expansion' },
              { id: 'rd' as const, label: 'R&D Milestones' },
              { id: 'infrastructure' as const, label: 'Infrastructure Goals' },
            ].map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  selectedPillar === pillar.id
                    ? 'bg-white/20 text-white font-bold border border-white/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {pillar.label}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Timeline Track */}
        <div className="relative pt-6 pb-4">
          
          {/* Continuous Timeline Axis Line */}
          <div className="absolute top-10 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C5A04A] via-emerald-500 to-sky-500 opacity-30 hidden md:block" />

          {/* Horizontal Scrollable Rail */}
          <div
            ref={scrollContainerRef}
            onScroll={checkScrollState}
            className="flex items-stretch gap-6 overflow-x-auto pb-8 pt-4 scroll-smooth snap-x snap-mandatory no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredMilestones.map((milestone) => {
              const rdBreakdown = YEAR_RD_BREAKDOWNS[milestone.year];
              const isHovered = hoveredMilestoneId === milestone.id;
              const isMobileExpanded = mobileExpandedMilestoneId === milestone.id;
              const showBreakdown = isHovered || isMobileExpanded;

              return (
                <div
                  key={milestone.id}
                  onMouseEnter={() => setHoveredMilestoneId(milestone.id)}
                  onMouseLeave={() => setHoveredMilestoneId(null)}
                  onClick={() => setActiveModalMilestone(milestone)}
                  className={`w-[280px] sm:w-[380px] shrink-0 snap-start bg-slate-900/90 border rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer group relative overflow-hidden ${
                    showBreakdown
                      ? 'border-[#43845B] ring-2 ring-[#43845B]/60 shadow-[0_0_30px_rgba(67,132,91,0.3)]'
                      : 'border-slate-800 hover:border-[#C5A04A]'
                  }`}
                >
                  {/* Timeline Node Connector (Desktop) */}
                  <div className="hidden md:flex items-center gap-2 mb-4">
                    <span className={`w-3.5 h-3.5 rounded-full border-2 ${getStatusColor(milestone.status)}`} />
                    <span className="text-xs font-mono text-slate-400">{milestone.quarterCode}</span>
                    <span className="text-slate-600">·</span>
                    <span className="text-xs font-bold text-[#E4CB83]">{milestone.year}</span>
                  </div>

                  {/* Top Block: Quarter & Pillar */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      {/* Quarter & Status Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#E4CB83]">
                          {milestone.quarter}
                        </span>
                        <span className="text-slate-500">·</span>
                        <span className="text-[11px] font-medium text-slate-300">
                          {milestone.statusLabel}
                        </span>
                      </div>

                      {/* Pillar Icon Box */}
                      <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:border-[#C5A04A]/60 transition-colors">
                        {getPillarIcon(milestone.pillar)}
                      </div>
                    </div>

                    {/* Milestone Title & Tagline */}
                    <h3 className="text-base font-bold text-white group-hover:text-[#E4CB83] transition-colors leading-snug line-clamp-2">
                      {milestone.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 font-medium leading-relaxed">
                      {milestone.tagline}
                    </p>

                    {/* Summary Excerpt */}
                    <p className="text-xs text-slate-300/80 line-clamp-3 mt-3 leading-relaxed">
                      {milestone.overview}
                    </p>
                  </div>

                  {/* Middle: KPI Targets Ribbon */}
                  <div className="my-5 pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-2">
                    {milestone.kpis.slice(0, 2).map((kpi, kIdx) => (
                      <div key={kIdx} className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                        <div className="text-xs font-black text-white truncate">{kpi.value}</div>
                        <div className="text-[10px] text-slate-400 truncate mt-0.5">{kpi.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Card Bottom Bar: Budget & Hover Prompt */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span className="text-[11px] font-semibold text-[#E4CB83]">
                      {milestone.budgetAllocation}
                    </span>

                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-400 text-[11px] group-hover:text-[#E4CB83] transition-colors">
                      <FlaskConical className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Year {milestone.year} R&D</span>
                      <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>

                  {/* ======================================================== */}
                  {/* HOVER OVERLAY: R&D MILESTONES BREAKDOWN FOR CURRENT YEAR */}
                  {/* ======================================================== */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-b from-[#0B1E36]/98 via-[#09182C]/98 to-[#06101E]/98 p-5 rounded-2xl z-20 flex flex-col justify-between overflow-y-auto backdrop-blur-md border-2 border-[#43845B] shadow-2xl transition-all duration-300 ${
                      showBreakdown
                        ? 'opacity-100 pointer-events-auto translate-y-0'
                        : 'opacity-0 pointer-events-none translate-y-3'
                    }`}
                    onClick={(e) => {
                      // Clicking modal inspect button inside
                      e.stopPropagation();
                      setActiveModalMilestone(milestone);
                    }}
                  >
                    <div>
                      {/* Overlay Header */}
                      <div className="flex items-center justify-between pb-2.5 border-b border-emerald-500/30 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                            <FlaskConical className="w-4 h-4 animate-pulse" />
                          </div>
                          <div>
                            <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 block">
                              Year {milestone.year} R&D Horizon
                            </span>
                            <h4 className="text-xs font-black text-white">
                              R&D Milestones Breakdown
                            </h4>
                          </div>
                        </div>

                        <span className="text-[10px] font-mono font-bold text-[#E4CB83] bg-white/10 px-2 py-0.5 rounded border border-white/15">
                          {milestone.quarter}
                        </span>
                      </div>

                      {/* Lead Biotech Innovation Highlight */}
                      <div className="p-2.5 rounded-xl bg-white/5 border border-emerald-500/20 mb-3">
                        <div className="text-[10px] font-bold text-[#E4CB83] uppercase tracking-wide">
                          Lead Biotech Focus:
                        </div>
                        <div className="text-xs font-bold text-white mt-0.5 line-clamp-1">
                          {rdBreakdown.leadBiotechProject}
                        </div>
                        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed line-clamp-2">
                          {rdBreakdown.scientificBreakthrough}
                        </p>
                      </div>

                      {/* R&D Key Deliverables List */}
                      <div className="space-y-1.5 mb-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                          <span>Active R&D Workstreams ({milestone.year})</span>
                          <span className="text-emerald-400">4 Deliverables</span>
                        </div>

                        <div className="space-y-1.5 max-h-[140px] overflow-y-auto pr-1">
                          {rdBreakdown.rdMilestones.map((item) => (
                            <div
                              key={item.id}
                              className="p-2 rounded-lg bg-black/40 border border-white/10 flex items-start justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <div className="text-[11px] font-bold text-white leading-tight truncate">
                                  {item.title}
                                </div>
                                <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                                  {item.targetOutcome}
                                </div>
                              </div>
                              <span
                                className={`text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${getStageBadge(
                                  item.stage
                                )}`}
                              >
                                {item.stage}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Quick R&D Targets Strip */}
                      <div className="grid grid-cols-2 gap-1.5 mb-2">
                        {rdBreakdown.keyKpis.slice(0, 2).map((kpi, kIdx) => (
                          <div
                            key={kIdx}
                            className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-[10px]"
                          >
                            <span className="text-slate-400 block truncate">{kpi.label}</span>
                            <strong className="text-emerald-300 font-mono font-bold">{kpi.value}</strong>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Overlay Footer Action */}
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 text-[10px] truncate max-w-[190px]">
                        ★ {rdBreakdown.patentMilestone}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveModalMilestone(milestone);
                        }}
                        className="px-2.5 py-1 bg-[#C5A04A] hover:bg-[#D4AF37] text-[#081A33] font-bold rounded-lg text-[10px] transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                      >
                        <span>Full Dossier</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Mobile Tap-to-Reveal Indicator */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setMobileExpandedMilestoneId(
                        mobileExpandedMilestoneId === milestone.id ? null : milestone.id
                      );
                    }}
                    className="md:hidden mt-2 py-1.5 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>
                      {isMobileExpanded ? 'Hide R&D Breakdown' : `View Year ${milestone.year} R&D`}
                    </span>
                  </button>

                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Strategic Alliances Callout */}
        <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-[#102B52] to-slate-900 border border-[#C5A04A]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C5A04A]" />
              <span>Institutional Alliance Opportunities</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Align With Our 3-Year Infrastructure & Processing Horizon
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We invite joint-venture processing partners, pharmaceutical formulation buyers, university R&D laboratories, and regional port freight operators to submit strategic collaboration proposals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => onOpenInquiry('3-Year Strategic Roadmap Proposal')}
              className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-lg transition-all active:scale-[0.98] cursor-pointer text-center"
            >
              Submit Strategic Proposal
            </button>
            <a
              href="#partnerships"
              className="w-full sm:w-auto px-5 py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-colors text-center"
            >
              View Partnership Tracks
            </a>
          </div>
        </div>

      </div>

      {/* Deep Milestone Detail Modal */}
      <RoadmapMilestoneModal
        milestone={activeModalMilestone}
        onClose={() => setActiveModalMilestone(null)}
        onInquire={onOpenInquiry}
      />
    </section>
  );
};
