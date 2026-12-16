import React, { useState } from 'react';
import { Newspaper, Search, ArrowUpRight, Calendar, Globe, Bell, CheckCircle2, TrendingUp, Ship, ExternalLink } from 'lucide-react';
import cargoImg from '../assets/images/cargo_global_trade_1792084512810.jpg';
import agricultureImg from '../assets/images/agriculture_biofertilizer_1792084495823.jpg';
import bioRefineryImg from '../assets/images/biorefinery_sustainable_1792084495304.jpg';
import { TradeExportCostCalculator } from './TradeExportCostCalculator';
import { SmartImage } from './SmartImage';

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Business News' | 'International Trade' | 'Economy' | 'Agriculture' | 'Cargo & Logistics' | 'Sustainability & Industry';
  source: string;
  date: string;
  summary: string;
  commercialOpportunity: string;
  image: string;
  readTime: string;
}

export const verifiedArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Container Freight Rebalancing and South Asian Ocean Cargo Corridors',
    category: 'Cargo & Logistics',
    source: 'UNCTAD Review of Maritime Transport & WTO Trade Monitor',
    date: 'October 2026',
    readTime: '4 min read',
    image: cargoImg,
    summary:
      'Global freight indices show strategic stabilization in Arabian Sea and Indian Ocean cargo rates, opening favorable pricing windows for regional agricultural and bio-based manufactured exporters.',
    commercialOpportunity:
      'Exporters securing quarterly container slots can lower freight overheads by 12–18%, enhancing the landed price competitiveness of bulk botanical powders, organic hygiene products, and fiber crockery across Middle Eastern and European ports.',
  },
  {
    id: 'news-2',
    title: 'EU Green Claims Directive & Accelerated Demand for Natural Surfactants',
    category: 'Sustainability & Industry',
    source: 'European Chemicals Agency (ECHA) & Trade Briefs',
    date: 'September 2026',
    readTime: '3 min read',
    image: bioRefineryImg,
    summary:
      'Tightening chemical safety rules and anti-greenwashing mandates in OECD markets are prompting major brand aggregators to replace synthetic petro-surfactants with botanical and plant-derived cleaning bases.',
    commercialOpportunity:
      'Provides immediate OEM supply opportunities for certified plant-based formulations, bulk refillable dispensing systems, and traceable botanical ingredients such as aloe and neem extracts.',
  },
  {
    id: 'news-3',
    title: 'Global Organic Soil Input Adoption and Biological Fertilizer Trends',
    category: 'Agriculture',
    source: 'FAO Agricultural Outlook & Regional Agribusiness Reports',
    date: 'September 2026',
    readTime: '5 min read',
    image: agricultureImg,
    summary:
      'Surging commercial demand for biological soil inputs and microbial nitrogen fixers reflects farmers seeking buffer against volatile synthetic chemical fertilizer imports.',
    commercialOpportunity:
      'Regional agronomists and distributors distributing high-carbon composts, biofertilizers, and microbial inoculants are capturing market share among cash-crop growers aiming for export quality certifications.',
  },
  {
    id: 'news-4',
    title: 'Single-Use Plastics Restrictions Expand Across Global Hospitality Chains',
    category: 'Business News',
    source: 'International Hotel & Tourism Sustainability Council',
    date: 'August 2026',
    readTime: '3 min read',
    image: bioRefineryImg,
    summary:
      'Over 60 major luxury hotel flags have mandated the elimination of individual 30ml bathroom amenity bottles, switching to permanently mounted stainless-steel refillable dispensers.',
    commercialOpportunity:
      'Accelerates procurement contracts for architectural stainless dispensers and bulk 5-litre liquid body wash refills, creating long-term recurring revenue for hospitality hygiene suppliers.',
  },
  {
    id: 'news-5',
    title: 'Middle East & Central Asia Bilateral Agritech Trade Agreements',
    category: 'International Trade',
    source: 'Ministry of Commerce & Trade Development Authority Reports',
    date: 'August 2026',
    readTime: '4 min read',
    image: cargoImg,
    summary:
      'New trade protocols between Pakistan, the GCC, and Central Asian Republics streamline customs tariffs for agricultural residue byproducts and bio-refinery inputs.',
    commercialOpportunity:
      'Opens zero-duty transit corridors for value-added processed agro-residues, bio-pellets, and sustainable packaging materials into emerging industrial markets.',
  },
  {
    id: 'news-6',
    title: 'Macroeconomic Drivers for Circular Fiber Packaging Substitution',
    category: 'Economy',
    source: 'World Bank Commodity Markets & Packaging Digest',
    date: 'July 2026',
    readTime: '4 min read',
    image: bioRefineryImg,
    summary:
      'Rising wood pulp prices and carbon import border mechanisms (CBAM) make annual agricultural residues—such as bagasse and wheat straw—a cost-advantaged packaging feedstock.',
    commercialOpportunity:
      'Food service operators and fast-casual dining chains are actively securing forward contracts with molded fiber tableware manufacturers to shield themselves from pulp volatility.',
  },
];

export interface CropixNewsProps {
  onOpenInquiry: (topic?: string) => void;
  onSelectArticle?: (article: NewsArticle) => void;
}

export const CropixNews: React.FC<CropixNewsProps> = ({ onOpenInquiry, onSelectArticle }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [localArticle, setLocalArticle] = useState<NewsArticle | null>(null);

  const handleOpenArticle = (art: NewsArticle) => {
    if (onSelectArticle) {
      onSelectArticle(art);
    } else {
      setLocalArticle(art);
    }
  };
  const [emailSub, setEmailSub] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const categories = [
    'All',
    'Cargo & Logistics',
    'Sustainability & Industry',
    'Agriculture',
    'Business News',
    'International Trade',
    'Economy',
  ];

  const filteredArticles = verifiedArticles.filter((article) => {
    const matchesCat = activeCategory === 'All' || article.category === activeCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.commercialOpportunity.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredArticle = filteredArticles[0] || verifiedArticles[0];
  const sideArticles = filteredArticles.slice(1, 3);
  const bottomArticles = filteredArticles.slice(3);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub.trim() && emailSub.includes('@')) {
      setSubscribed(true);
      setEmailSub('');
    }
  };

  return (
    <section id="news" className="py-24 bg-white border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#C5A04A] uppercase mb-2">
              <Newspaper className="w-4 h-4 text-[#C5A04A]" />
              <span>Pillar 05 · Trade, Cargo & Economic Intelligence</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
              News That Creates <span className="text-[#C5A04A]">An Opportunity.</span>
            </h2>

            <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

            <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
              Follow developments shaping business, international trade, agriculture, economic growth, and cargo movement—and discover the actionable commercial opportunities behind the headlines.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 w-full lg:w-auto">
            {/* Dedicated News Portal Backlink */}
            <a
              href="https://www.cropixnews.cropixintel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102B52] hover:bg-[#081A33] text-white border-2 border-[#C5A04A] shadow-md hover:shadow-lg transition-all text-xs font-bold"
              title="Visit dedicated Cropix News & Cargo Intelligence Portal"
            >
              <Globe className="w-4 h-4 text-[#C5A04A]" />
              <span>www.cropixnews.cropixintel.com</span>
              <ExternalLink className="w-4 h-4 text-[#E4CB83] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Search Bar */}
            <div className="relative w-full lg:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trade & cargo news..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-[#F8F7F2] border border-[#E4E7EC] rounded-xl focus:outline-none focus:border-[#C5A04A] text-[#102B52]"
              />
              <Search className="w-4 h-4 text-[#697586] absolute left-3.5 top-3" />
            </div>
          </div>
        </div>

        {/* Official Cropix News Broadcast & Channel Identification Card */}
        <div className="mb-10 rounded-2xl bg-gradient-to-r from-[#081A33] via-[#102B52] to-[#081A33] text-white p-5 sm:p-8 border-2 border-[#C5A04A]/60 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A04A]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left Column: Official 3D Logo & Mission */}
            <div className="lg:col-span-4 min-w-0 flex flex-col sm:flex-row lg:flex-col items-center lg:items-start text-center sm:text-left gap-4">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-white border border-[#C5A04A]/40 shadow-lg shrink-0 p-1.5">
                <SmartImage
                  src="/assets/aistudio/Channel_Water_Mark_a7d121ce.jpeg"
                  alt="Official Cropix News 3D Logo"
                  loading="eager"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#E4CB83] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                  <span>Official Business Broadcast Network</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  CROPIX NEWS
                </h3>
                <p className="text-xs text-slate-300 italic">
                  "The News that Creates an Opportunity"
                </p>
                <div className="pt-2">
                  <a
                    href="https://www.cropixnews.cropixintel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C5A04A] hover:text-[#E4CB83] underline underline-offset-4 break-all"
                  >
                    <span>Visit www.cropixnews.cropixintel.com</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Studio Broadcast Feed Preview (Clean Non-Cropped Studio Frame) */}
            <div className="lg:col-span-8 min-w-0 rounded-xl overflow-hidden border border-white/20 bg-[#061224] shadow-md group flex flex-col">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#061224]">
                <SmartImage
                  src="/assets/aistudio/CROPIX_News_Business_Broadcast_8928860c.png"
                  alt="Cropix News Anchor Live Broadcast Studio"
                  loading="eager"
                  className="w-full h-full object-contain object-center group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-red-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded shadow-sm flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                  <span>Live Studio Broadcast</span>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 bg-[#081629] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                    Business Desk: Markets Rally as Global Trade Optimism Grows
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Coverage: Economy | Trade | Agriculture | Industry | Cargo Corridors
                  </div>
                </div>

                <a
                  href="https://www.cropixnews.cropixintel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-3.5 py-2 bg-[#C5A04A] hover:bg-[#D4AF37] text-[#081A33] text-xs font-bold rounded-lg transition-all shadow-sm inline-flex items-center justify-center gap-1.5"
                >
                  <span>Full Coverage</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                  : 'bg-[#F8F7F2] text-[#697586] hover:text-[#102B52] hover:bg-slate-200/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Layout: Featured Left + 2 Right */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            
            {/* Featured Lead Story */}
            <div className="lg:col-span-7 bg-[#F8F7F2] rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A]/60 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="relative h-64 sm:h-80 overflow-hidden bg-slate-200">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-[#102B52] text-[#E4CB83] px-3 py-1 rounded-md text-xs font-bold shadow-md">
                    {featuredArticle.category}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[11px] px-2.5 py-0.5 rounded">
                    {featuredArticle.readTime}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  {/* Clean unboxed metadata with separators */}
                  <div className="flex items-center gap-2 text-xs text-[#697586] mb-3">
                    <span>{featuredArticle.source}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredArticle.date}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#102B52] group-hover:text-[#C5A04A] transition-colors leading-tight mb-3">
                    {featuredArticle.title}
                  </h3>

                  <p className="text-sm text-[#697586] leading-relaxed mb-4">
                    {featuredArticle.summary}
                  </p>

                  {/* Commercial Opportunity Highlight Box */}
                  <div className="p-4 rounded-xl bg-white border border-[#C5A04A]/40 shadow-xs">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#C5A04A] uppercase tracking-wider mb-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Cropix Commercial Angle</span>
                    </div>
                    <p className="text-xs text-[#344054] leading-relaxed">
                      {featuredArticle.commercialOpportunity}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <button
                  onClick={() => handleOpenArticle(featuredArticle)}
                  className="w-full py-2.5 text-xs sm:text-sm font-semibold text-[#102B52] bg-white hover:bg-[#102B52] hover:text-[#E4CB83] border border-[#E4E7EC] rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Read Full Commercial Analysis</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: 2 Secondary Stories */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {sideArticles.map((art) => (
                <div
                  key={art.id}
                  className="bg-[#F8F7F2] rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A]/60 overflow-hidden p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#697586] mb-2">
                      <span className="font-bold text-[#C5A04A] uppercase text-[10px] tracking-wider">
                        {art.category}
                      </span>
                      <span>{art.date}</span>
                    </div>

                    <h4 className="text-base font-bold text-[#102B52] group-hover:text-[#C5A04A] transition-colors leading-snug mb-2">
                      {art.title}
                    </h4>

                    <p className="text-xs text-[#697586] line-clamp-2 leading-relaxed mb-3">
                      {art.summary}
                    </p>

                    <div className="text-[11px] text-[#344054] bg-white p-2.5 rounded-lg border border-[#E4E7EC]">
                      <span className="font-semibold text-[#43845B]">Opportunity: </span>
                      {art.commercialOpportunity}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs">
                    <span className="text-[#697586] truncate max-w-[180px]">{art.source}</span>
                    <button
                      onClick={() => handleOpenArticle(art)}
                      className="font-bold text-[#102B52] hover:text-[#C5A04A] transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Examine</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Newsletter / Opportunity Alerts Box */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#102B52] to-[#081A33] text-white border border-[#C5A04A]/30 shadow-md">
                <div className="flex items-center gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider mb-1">
                  <Bell className="w-3.5 h-3.5" />
                  <span>Opportunity Alert Dispatch</span>
                </div>
                <h4 className="text-base font-bold mb-1">Stay Informed on Trade Shifts</h4>
                <p className="text-xs text-slate-300 mb-3">
                  Receive bi-weekly briefings on cargo freight, sustainable packaging regulations, and botanical export tenders.
                </p>

                {subscribed ? (
                  <div className="p-3 bg-white/10 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Subscribed! You will receive our next trade brief.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-2">
                    <input
                      type="email"
                      required
                      value={emailSub}
                      onChange={(e) => setEmailSub(e.target.value)}
                      placeholder="Enter your corporate email..."
                      className="w-full px-3 py-2 text-xs rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-[#C5A04A]"
                    />
                    <button
                      type="submit"
                      className="w-full py-2 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-lg transition-colors cursor-pointer"
                    >
                      Subscribe to Cropix News
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        ) : (
          <div className="p-12 text-center bg-[#F8F7F2] rounded-2xl border border-[#E4E7EC] my-8">
            <p className="text-sm text-[#697586]">No news briefings found matching your search term.</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-bold text-[#102B52] hover:underline"
            >
              Reset Search & Filters
            </button>
          </div>
        )}

        {/* Lower Row of Category Articles */}
        {bottomArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E4E7EC]">
            {bottomArticles.map((art) => (
              <div
                key={art.id}
                className="p-5 rounded-xl border border-[#E4E7EC] hover:border-[#C5A04A] transition-all bg-[#F8F7F2]/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#697586] mb-1.5">
                    <span className="font-semibold text-[#43845B] text-[11px]">{art.category}</span>
                    <span>{art.date}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#102B52] hover:text-[#C5A04A] transition-colors leading-snug mb-2">
                    {art.title}
                  </h4>
                  <p className="text-xs text-[#697586] line-clamp-2 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
                <button
                  onClick={() => handleOpenArticle(art)}
                  className="mt-3 text-xs font-semibold text-[#102B52] hover:text-[#C5A04A] text-left inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Examine Briefing</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Dedicated Trade Export Cost Calculator (D3.js: Weight Classes vs. Maritime Distance) */}
        <TradeExportCostCalculator onOpenInquiry={onOpenInquiry} />

        {/* Dedicated Live News Portal Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#F8F7F2] border border-[#C5A04A]/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#102B52] bg-white border border-[#E4E7EC]">
              <Globe className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Real-Time Trade & Cargo News Desk</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#102B52]">
              Looking for 24/7 Shipping Bulletins & Economic Dispatches?
            </h3>
            <p className="text-xs sm:text-sm text-[#697586] max-w-xl">
              Access live maritime freight indices, commodity export reports, and customs updates directly on our dedicated intelligence portal.
            </p>
          </div>

          <a
            href="https://www.cropixnews.cropixintel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Visit www.cropixnews.cropixintel.com</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Local Article Detail Modal (used if external handler not provided) */}
      {!onSelectArticle && localArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] p-6 sm:p-8 relative">
            <button
              onClick={() => setLocalArticle(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
              aria-label="Close article modal"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-xs text-[#697586] mb-2">
              <span className="font-bold text-[#C5A04A] uppercase">{localArticle.category}</span>
              <span>·</span>
              <span>{localArticle.date}</span>
              <span>·</span>
              <span>{localArticle.readTime}</span>
            </div>

            <h3 className="text-2xl font-bold text-[#102B52] mb-3 leading-snug">
              {localArticle.title}
            </h3>

            <div className="text-xs text-[#697586] mb-4 pb-3 border-b border-[#E4E7EC]">
              Source: <span className="font-semibold text-[#344054]">{localArticle.source}</span>
            </div>

            <div className="space-y-4 text-sm text-[#344054] leading-relaxed mb-6">
              <p>{localArticle.summary}</p>

              <div className="p-4 rounded-xl bg-[#F8F7F2] border border-[#C5A04A]/40 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#C5A04A] uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4" />
                  <span>Strategic Commercial Assessment</span>
                </div>
                <p className="text-xs sm:text-sm text-[#102B52] font-medium leading-relaxed">
                  {localArticle.commercialOpportunity}
                </p>
              </div>

              <p className="text-xs text-[#697586] italic">
                * Cropix Intelligence tracks trade and regulatory frameworks to connect supply partners with verified commercial export channels.
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E4E7EC]">
              <button
                onClick={() => setLocalArticle(null)}
                className="px-4 py-2 text-xs font-semibold text-[#697586] hover:text-[#102B52]"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const topic = `Trade Inquiry regarding: ${localArticle.title}`;
                  setLocalArticle(null);
                  onOpenInquiry(topic);
                }}
                className="px-5 py-2.5 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl transition-colors cursor-pointer"
              >
                Discuss Related Business Proposal
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
