import React, { useState, useEffect, useRef } from 'react';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Pause, 
  Play, 
  CheckCircle2, 
  Globe2, 
  Building2, 
  ArrowUpRight, 
  Award, 
  ShieldCheck,
  TrendingUp,
  Sparkles
} from 'lucide-react';

function getPartnerInitials(name: string): string {
  const words = name
    .replace(/Dr\.|Engr\.|Prof\./gi, '')
    .trim()
    .split(/\s+/);
  if (words.length >= 2) {
    return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  countryCode: string;
  category: 'botanicals' | 'agriculture' | 'hospitality' | 'biorefinery';
  categoryLabel: string;
  avatar: string;
  quote: string;
  highlightText: string;
  keyMetric: {
    label: string;
    value: string;
  };
  scopeOfPartnership: string;
  certifications: string[];
  verifiedYear: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tariq-al-mansoor',
    author: 'Tariq Al-Mansoor',
    role: 'Head of Sustainable Procurement',
    company: 'Gulf BioHealth & Personal Care Ltd.',
    location: 'Dubai, United Arab Emirates',
    countryCode: 'AE',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts & Cosmetics',
    avatar: '',
    quote:
      'Cropix International’s organic-certified Aloe Vera freeze-dried powder and cold-pressed botanical oils have become the backbone of our premium skincare line across 40+ retail hubs in the GCC. Their batch-to-batch HPLC purity certificates and flawless export logistics through Karachi port have completely eliminated supply disruptions.',
    highlightText: 'flawless export logistics and batch-to-batch HPLC purity certificates',
    keyMetric: {
      value: '18 MT / Yr',
      label: 'Bulk Active Delivery',
    },
    scopeOfPartnership: 'Commercial Supply Contract across 4 GCC Countries',
    certifications: ['ISO 9001:2015', 'Halal Certified', 'HPLC Purity Tested'],
    verifiedYear: 'Partner since 2022',
  },
  {
    id: 'dr-helene-mercier',
    author: 'Dr. Hélène Mercier',
    role: 'Director of Agronomy & Soil Systems',
    company: 'EuroAgro Solutions S.A.',
    location: 'Lyon, France & Seville, Spain',
    countryCode: 'FR',
    category: 'agriculture',
    categoryLabel: 'Sustainable Agriculture',
    avatar: '',
    quote:
      'In our Mediterranean olive and citrus trial orchards, Cropix’s microbial biofertilizers and fulvic-potassium supplements delivered an 18.4% improvement in root mycorrhizal colonization under acute drought conditions. Their agronomists understand soil microbiology at an industrial research level.',
    highlightText: '18.4% improvement in root mycorrhizal colonization under acute drought',
    keyMetric: {
      value: '+18.4%',
      label: 'Root Mycorrhizal Vigor',
    },
    scopeOfPartnership: 'Commercial Trial Orchard & Soil Rehabilitation Program',
    certifications: ['ECOCERT Input Compatible', 'Non-GMO', 'Heavy Metal Free'],
    verifiedYear: 'Partner since 2023',
  },
  {
    id: 'marcus-vance',
    author: 'Marcus Vance',
    role: 'VP of Facilities & Guest Operations',
    company: 'Australis Eco-Hotels & Resorts',
    location: 'Gold Coast, Queensland, Australia',
    countryCode: 'AU',
    category: 'hospitality',
    categoryLabel: 'Hospitality & Institutional',
    avatar: '',
    quote:
      'Transitioning our 14 luxury eco-resort properties to Cropix’s refillable brushed 304 stainless dispensers and plant-derived janitorial hygiene concentrates cut our single-use plastic container waste by 82% within the very first operational quarter. Our guests frequently praise the signature lemongrass-aloe wellness fragrance.',
    highlightText: 'cut our single-use plastic container waste by 82% in quarter one',
    keyMetric: {
      value: '-82%',
      label: 'Plastic Container Waste',
    },
    scopeOfPartnership: '1,850 Luxury Suites & Wellness Spas Furnished',
    certifications: ['Grade 304 Stainless', 'Biodegradable Surfactants', 'Cradle-to-Cradle'],
    verifiedYear: 'Partner since 2021',
  },
  {
    id: 'klaus-becker',
    author: 'Klaus Becker',
    role: 'Chief Supply Chain Officer',
    company: 'Nordic BioPackaging & Fiberworks',
    location: 'Copenhagen, Denmark',
    countryCode: 'DK',
    category: 'biorefinery',
    categoryLabel: 'Bio-Refinery & Packaging',
    avatar: '',
    quote:
      'The molded agricultural fiber food trays engineered through Cropix’s Bio-Refinery division fulfill stringent European single-use plastics directives without requiring toxic fluorochemical (PFAS) coatings. Their circular capacity to transform agricultural crop residue into food-grade packaging is world-class.',
    highlightText: 'fulfill stringent EU plastics directives without toxic PFAS coatings',
    keyMetric: {
      value: '2.4M Units',
      label: 'Annual Tray Supply',
    },
    scopeOfPartnership: 'European Institutional Foodservice Distribution',
    certifications: ['DIN CERTCO Compostable', 'FDA Food Contact', 'PFAS-Free'],
    verifiedYear: 'Partner since 2023',
  },
  {
    id: 'farhan-qureshi',
    author: 'Engr. Farhan Qureshi',
    role: 'Managing Director',
    company: 'Indus Basin Agro-Growers Consortium',
    location: 'Multan & Rahim Yar Khan, Pakistan',
    countryCode: 'PK',
    category: 'agriculture',
    categoryLabel: 'Sustainable Agriculture',
    avatar: '',
    quote:
      'As a commercial cotton and wheat grower network spanning over 6,500 acres, adopting Cropix crop residue decomposers allowed us to end field stubble burning entirely. The biological rapid-decomposition returned organic carbon directly to the topsoil, saving our members thousands in deep-tillage diesel.',
    highlightText: 'ended field stubble burning entirely across 6,500+ grower acres',
    keyMetric: {
      value: '6,500+ Ac',
      label: 'Regenerated Farmland',
    },
    scopeOfPartnership: 'Direct Farmer Cooperative Supply & Soil Health Audits',
    certifications: ['Zero-Burn Certified', 'Organic Matter Enrichment', 'ISO 14001'],
    verifiedYear: 'Partner since 2020',
  },
  {
    id: 'siti-rahman',
    author: 'Siti Nurhaliza Rahman',
    role: 'Commercial Sourcing Director',
    company: 'ASEAN Green Botanicals Corp.',
    location: 'Kuala Lumpur, Malaysia & Jakarta, ID',
    countryCode: 'MY',
    category: 'botanicals',
    categoryLabel: 'Botanical Extracts & Cosmetics',
    avatar: '',
    quote:
      'We rely on Cropix for pesticide-free dried Moringa oleifera leaf powder and cold-milled Neem seed oil. Their specialized multi-barrier ocean freight packaging preserves bio-active polyphenol levels through tropical humidity in every single sea shipment without fail.',
    highlightText: 'preserves bio-active polyphenol levels through tropical equatorial transit',
    keyMetric: {
      value: '99.8%',
      label: 'Active Constituent Retention',
    },
    scopeOfPartnership: 'Long-term Raw Botanical Import Contract',
    certifications: ['GMP Compliant', 'Pesticide Residue Free', 'Phytosanitary Cleared'],
    verifiedYear: 'Partner since 2022',
  },
];

interface PartnerTestimonialsSectionProps {
  onOpenInquiry: (initialTopic?: string) => void;
}

export const PartnerTestimonialsSection: React.FC<PartnerTestimonialsSectionProps> = ({
  onOpenInquiry,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Filter items by category
  const filteredTestimonials = selectedCategory === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.category === selectedCategory);

  // Keep index within bounds when category changes
  useEffect(() => {
    setCurrentIndex(0);
    setProgress(0);
  }, [selectedCategory]);

  // Auto-rotation timer (6.5 seconds per testimonial)
  const ROTATION_DURATION = 6500;
  const UPDATE_INTERVAL = 100;

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentIndex((idx) => (idx + 1) % filteredTestimonials.length);
          return 0;
        }
        return prev + (UPDATE_INTERVAL / ROTATION_DURATION) * 100;
      });
    }, UPDATE_INTERVAL);

    timerRef.current = interval as unknown as number;

    return () => clearInterval(interval);
  }, [isPlaying, filteredTestimonials.length]);

  const currentItem = filteredTestimonials[currentIndex] || TESTIMONIALS[0];

  const handlePrev = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  const handleNext = () => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const handleSelectIndex = (idx: number) => {
    setProgress(0);
    setCurrentIndex(idx);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#081A33] text-white relative overflow-hidden border-b border-[#102B52]">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#102B52]/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-[#C5A04A]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#102B52]/80 border border-[#C5A04A]/30 rounded-full text-xs font-semibold text-[#C5A04A] tracking-wider uppercase mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Corporate Credibility & Client Endorsements
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight">
              Trusted by Agricultural & Industry Leaders Worldwide
            </h2>
            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              From GCC botanical skincare brands and European research orchards to multinational hospitality groups, explore verified testimonies from partners who rely on Cropix International.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Partners' },
              { id: 'botanicals', label: 'Botanicals & Cosmetics' },
              { id: 'agriculture', label: 'Agriculture & Soils' },
              { id: 'hospitality', label: 'Hospitality & Hygiene' },
              { id: 'biorefinery', label: 'Bio-Refinery & Fiber' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#C5A04A] text-[#081A33] shadow-md font-bold'
                    : 'bg-[#102B52]/70 text-slate-300 hover:bg-[#102B52] hover:text-white border border-slate-700/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Testimonial Showcase Card */}
        <div 
          className="bg-gradient-to-br from-[#102B52]/90 to-[#081A33]/95 border border-[#C5A04A]/30 rounded-3xl p-5 sm:p-10 lg:p-12 shadow-2xl relative backdrop-blur-sm"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {/* Top subtle progress bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 rounded-t-3xl overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#C5A04A] to-[#43845B] transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            
            {/* Left 8 Columns: Quote & Verification */}
            <div className="lg:col-span-8 min-w-0 flex flex-col justify-between space-y-6">
              
              {/* Category & Verified Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#43845B]/20 border border-[#43845B]/40 text-emerald-300 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {currentItem.categoryLabel}
                </span>

                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#C5A04A]/15 border border-[#C5A04A]/30 text-[#C5A04A] inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5" />
                  {currentItem.verifiedYear}
                </span>

                <span className="text-xs text-slate-400 hidden sm:inline-flex items-center gap-1">
                  <Globe2 className="w-3.5 h-3.5 text-slate-400" />
                  {currentItem.location}
                </span>
              </div>

              {/* The Quote */}
              <div className="relative">
                <Quote className="w-10 h-10 sm:w-14 sm:h-14 text-[#C5A04A]/20 absolute -top-4 -left-2 -z-0" />
                <blockquote className="relative z-10 text-lg sm:text-2xl font-serif text-white leading-relaxed font-normal">
                  "{currentItem.quote}"
                </blockquote>
              </div>

              {/* Key Highlights & Certifications */}
              <div className="pt-2 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                    Verified Quality Attributes:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentItem.certifications.map((cert) => (
                      <span 
                        key={cert} 
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-white/5 border border-white/10 text-slate-300"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#C5A04A]" />
                  <span className="font-medium text-slate-300">{currentItem.scopeOfPartnership}</span>
                </div>
              </div>

            </div>

            {/* Right 4 Columns: Client Profile & Key Metric Banner */}
            <div className="lg:col-span-4 min-w-0 bg-[#081A33]/80 border border-[#C5A04A]/25 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-6">
              
              {/* Profile Card */}
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  {currentItem.avatar ? (
                    <img
                      src={currentItem.avatar}
                      alt={currentItem.author}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-[#C5A04A]/50 shadow-md"
                    />
                  ) : (
                    <div
                      aria-label={currentItem.author}
                      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#183C69] to-[#0B1D39] border-2 border-[#C5A04A]/60 shadow-md flex flex-col items-center justify-center text-white"
                    >
                      <span className="text-lg font-extrabold tracking-wide text-[#E4CB83]">
                        {getPartnerInitials(currentItem.author)}
                      </span>
                      <span className="text-[9px] font-mono uppercase tracking-widest text-slate-300">
                        {currentItem.countryCode}
                      </span>
                    </div>
                  )}
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#43845B] border-2 border-[#081A33] flex items-center justify-center" title="Verified Enterprise Partner">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>

                <div className="min-w-0">
                  <h4 className="font-bold text-white text-base sm:text-lg truncate">
                    {currentItem.author}
                  </h4>
                  <p className="text-xs font-medium text-[#C5A04A] leading-snug">
                    {currentItem.role}
                  </p>
                  <p className="text-xs text-slate-300 mt-1 flex items-center gap-1">
                    <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                    <span className="truncate">{currentItem.company}</span>
                  </p>
                </div>
              </div>

              {/* Quantified Partnership Metric */}
              <div className="bg-[#102B52]/60 border border-slate-700/80 rounded-xl p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    {currentItem.keyMetric.label}
                  </span>
                  <TrendingUp className="w-4 h-4 text-[#C5A04A]" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight text-[#C5A04A]">
                  {currentItem.keyMetric.value}
                </div>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-tight">
                  Validated in corporate reporting & export clearance records.
                </p>
              </div>

              {/* Direct CTA */}
              <button
                type="button"
                onClick={() => onOpenInquiry(`Partnership Inquiry - Referencing ${currentItem.company}`)}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] active:scale-[0.98] transition-all cursor-pointer shadow-sm"
              >
                <span>Partner in this Sector</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

            </div>

          </div>

          {/* Bottom Controls Bar: Rotation Status, Indicator Dots, Prev/Next */}
          <div className="mt-8 pt-6 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Left: Thumbnail selector */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0">
              {filteredTestimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectIndex(idx)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition-all cursor-pointer ${
                    currentIndex === idx
                      ? 'bg-[#102B52] border-[#C5A04A] text-white shadow-sm'
                      : 'bg-white/5 border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/10'
                  }`}
                  aria-label={`View testimonial from ${t.author}`}
                >
                  {t.avatar ? (
                    <img
                      src={t.avatar}
                      alt={t.author}
                      className="w-5 h-5 rounded-full object-cover"
                    />
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-[#C5A04A]/20 border border-[#C5A04A]/50 text-[#E4CB83] text-[10px] font-bold flex items-center justify-center shrink-0">
                      {getPartnerInitials(t.author)}
                    </span>
                  )}
                  <span className="font-medium whitespace-nowrap hidden md:inline">{t.author.split(' ')[0]} ({t.company.split(' ')[0]})</span>
                </button>
              ))}
            </div>

            {/* Right: Pause/Play & Prev/Next Arrows */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={isPlaying ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
                aria-label={isPlaying ? 'Pause auto-rotation' : 'Play auto-rotation'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Previous quote"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-2 text-xs font-mono font-medium text-slate-300">
                  {currentIndex + 1} / {filteredTestimonials.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  aria-label="Next quote"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Global Credentials & Assurance Strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-[#102B52]/40 border border-slate-700/60 rounded-2xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#C5A04A] font-mono">14+</div>
            <div className="text-xs text-slate-300 font-medium mt-1">Export Destinations</div>
            <p className="text-[11px] text-slate-400 mt-0.5">GCC, EU, ASEAN & Australasia</p>
          </div>

          <div className="bg-[#102B52]/40 border border-slate-700/60 rounded-2xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#C5A04A] font-mono">99.4%</div>
            <div className="text-xs text-slate-300 font-medium mt-1">On-Time Vessel Dispatch</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Port Qasim & Karachi corridors</p>
          </div>

          <div className="bg-[#102B52]/40 border border-slate-700/60 rounded-2xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#C5A04A] font-mono">100%</div>
            <div className="text-xs text-slate-300 font-medium mt-1">Batch Traceability</div>
            <p className="text-[11px] text-slate-400 mt-0.5">HPLC & pesticide residue tested</p>
          </div>

          <div className="bg-[#102B52]/40 border border-slate-700/60 rounded-2xl p-4 text-center">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#C5A04A] font-mono">6,500+</div>
            <div className="text-xs text-slate-300 font-medium mt-1">Acres Sustainable Farming</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Zero-stubble burning adoption</p>
          </div>
        </div>

      </div>
    </section>
  );
};
