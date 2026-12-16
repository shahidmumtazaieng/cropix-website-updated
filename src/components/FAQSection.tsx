import React, { useState, useMemo } from 'react';
import {
  HelpCircle,
  ChevronDown,
  Search,
  MessageSquare,
  Mail,
  ShieldCheck,
  Truck,
  FileCheck2,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export interface FAQItem {
  id: string;
  category: 'aloe' | 'trade' | 'oem' | 'biorefinery' | 'quality';
  categoryLabel: string;
  question: string;
  answer: string;
  highlightTag?: string;
  link?: {
    text: string;
    url: string;
  };
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-aloe-1',
    category: 'aloe',
    categoryLabel: 'Aloe Vera & Botanicals',
    question: 'What grades of Aloe Vera does Cropix supply, and what are the bioactive specifications?',
    answer:
      'Cropix International manufactures and exports 4 primary commercial grades: (1) 1:1 Pure Decolorized Inner Fillet Gel & Juice, (2) 10:1 Liquid Concentrate, (3) 100:1 Micro-Fine Spray-Dried Powder, and (4) 200:1 Freeze-Dried Crystalline Powder. Our cultivars are pure Aloe Barbadensis Miller grown in Pakistan’s Indus Basin with active acemannan polysaccharide density exceeding 10% by dry weight and aloin rigorously refined to under 10 ppm (<0.001%) to meet strict cosmetic and oral pharmaceutical standards.',
    highlightTag: 'Aloe Barbadensis Miller',
    link: {
      text: 'Visit dedicated Aloe Vera portal (www.aloevera.cropixintel.com)',
      url: 'https://www.aloevera.cropixintel.com',
    },
  },
  {
    id: 'faq-trade-1',
    category: 'trade',
    categoryLabel: 'Trade Terms & Logistics',
    question: 'What are your standard Minimum Order Quantities (MOQs) for international export?',
    answer:
      'For raw botanical extracts (such as spray-dried/freeze-dried Aloe Vera powders, Moringa leaf powder, and lemongrass oil), our export MOQ starts at 25 kg to 100 kg for trial air-freight consignments, and 500 kg to 1 Metric Ton for standard sea freight shipments. For packaged personal care and liquid hygiene formulations, containerized MOQs typically range from 2,000 to 5,000 retail units per SKU, with flexible mixed-container consolidations for certified regional distributors.',
    highlightTag: 'Flexible Commercial MOQs',
  },
  {
    id: 'faq-trade-2',
    category: 'trade',
    categoryLabel: 'Trade Terms & Logistics',
    question: 'Which shipping Incoterms and ports of departure do you support?',
    answer:
      'We routinely dispatch via FOB (Port Qasim or Karachi Port Trust - KICT/PICT/SAPT, Pakistan), CFR, and CIF to major destination hubs including Jebel Ali (Dubai), Jeddah, Rotterdam, Hamburg, Singapore, and Houston. For urgent pharmaceutical-grade extracts or laboratory samples, we support FCA/CPT via Allama Iqbal International Airport (LHE) and Jinnah International Airport (KHI) via chartered air courier (DHL Express, FedEx, Emirates SkyCargo).',
    highlightTag: 'FOB, CIF & Air Freight',
  },
  {
    id: 'faq-oem-1',
    category: 'oem',
    categoryLabel: 'OEM & Private Label',
    question: 'Can Cropix manufacture custom formulations and private-label products under our brand?',
    answer:
      'Yes. Cropix operates modern turnkey OEM/ODM formulation and filling suites. We formulate bespoke organic-inspired cosmetics (aloe vera gels, botanical face washes, nourishing serums, lotions) and institutional janitorial hygiene liquids (industrial floor degreasers, antibacterial foam soaps, heavy-duty sanitizers). We accommodate custom fragrance profiles, active ingredient titrations, silk-screened bottles, and private-label labeling according to international market regulations.',
    highlightTag: 'Turnkey Contract Packaging',
  },
  {
    id: 'faq-quality-1',
    category: 'quality',
    categoryLabel: 'Quality & Certifications',
    question: 'What laboratory certifications and testing documentation accompany each batch?',
    answer:
      'Every export consignment is accompanied by a comprehensive Batch Certificate of Analysis (CoA) issued by accredited third-party laboratories. Documentation includes High-Performance Liquid Chromatography (HPLC) active assay profiling, Heavy Metals ICP-MS screening (Lead, Arsenic, Cadmium, Mercury strictly within international limits), complete microbiological enumeration (Total Plate Count, Yeast/Mold, E. coli, Salmonella negative), and certified Phytosanitary Inspection Certificates from Pakistan’s Department of Plant Protection.',
    highlightTag: 'HPLC & Heavy Metals Tested',
  },
  {
    id: 'faq-aloe-2',
    category: 'aloe',
    categoryLabel: 'Aloe Vera & Botanicals',
    question: 'How does the Cropix contract farming and agricultural buyback model operate?',
    answer:
      'Under the Grow With Cropix program, we supply vetted smallholder and commercial farming clusters in Punjab and Sindh with certified high-yield Aloe Barbadensis Miller rootstocks and tissue-cultured pups. Our agronomists provide on-site technical supervision, precision drip fertigation schematics, and organic pest monitoring. In return, we sign multi-year guaranteed buyback contracts at fair market floor prices, ensuring stable farmer income and uninterrupted supply chain integrity.',
    highlightTag: 'Guaranteed Buyback Contracts',
  },
  {
    id: 'faq-quality-2',
    category: 'quality',
    categoryLabel: 'Quality & Certifications',
    question: 'Can prospective international clients request laboratory test samples before issuing a purchase order?',
    answer:
      'Absolutely. We welcome accredited commercial buyers, cosmetic laboratories, and industrial procurement teams to request official pre-shipment sample kits. We provide 50g to 250g sample packs of botanical powders, stabilized gels, or finished hygiene formulations shipped via international express courier within 48 to 72 hours, accompanied by full Material Safety Data Sheets (MSDS) and batch CoAs.',
    highlightTag: 'Express Courier Sample Kits',
  },
  {
    id: 'faq-biorefinery-1',
    category: 'biorefinery',
    categoryLabel: 'Bio-Refinery & Eco Packaging',
    question: 'What materials and compostability standards are used in Cropix molded fiber products?',
    answer:
      'Our molded fiber tableware, industrial protective inserts, and takeaway containers are manufactured from 100% annually renewable agricultural residues—principally sugarcane bagasse, non-wood riverine straw, and wheat residues. They contain zero fluorinated PFAS chemicals, are water- and oil-resistant up to 100°C, and fully biodegrade into nutrient-rich organic compost within 60 to 90 days under industrial and home composting conditions (EN 13432 & ASTM D6400 alignment).',
    highlightTag: '100% PFAS-Free Compostable',
  },
  {
    id: 'faq-trade-3',
    category: 'trade',
    categoryLabel: 'Trade Terms & Logistics',
    question: 'What payment terms and financial instruments does Cropix International accept?',
    answer:
      'Standard terms for initial international trade orders are 30% advance deposit via T/T (Telegraphic Transfer) and 70% balance upon submission of Bill of Lading (B/L) and shipping documents. For established commercial importers and recurring government or corporate contracts, we accept 100% Confirmed, Irrevocable Letters of Credit (L/C at sight) opened through top-tier international banking institutions.',
    highlightTag: 'L/C at Sight & T/T Supported',
  },
  {
    id: 'faq-biorefinery-2',
    category: 'biorefinery',
    categoryLabel: 'Bio-Refinery & Eco Packaging',
    question: 'How do Cropix 304 stainless steel dispensers support corporate zero-waste initiatives?',
    answer:
      'Our wall-mounted and countertop dispensers are engineered from commercial-grade architectural 304 stainless steel, built for high-traffic hotels, hospitals, and educational facilities. By pairing these permanent dispensers with our bulk 5L and 20L concentrated hygiene refills, client facilities eliminate up to 85% of single-use plastic cartridge waste while achieving significant cost-per-wash savings.',
    highlightTag: '85% Single-Use Plastic Reduction',
  },
];

interface FAQSectionProps {
  onOpenInquiry?: (topic?: string) => void;
  onOpenChat?: (initialPrompt?: string) => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenInquiry, onOpenChat }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-aloe-1': true,
    'faq-trade-1': true,
  });

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'aloe', label: 'Aloe Vera & Botanicals' },
    { id: 'trade', label: 'Trade Terms & Logistics' },
    { id: 'oem', label: 'OEM & Private Label' },
    { id: 'biorefinery', label: 'Bio-Refinery & Eco Packaging' },
    { id: 'quality', label: 'Quality & Testing' },
  ];

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      const matchesSearch =
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        (item.highlightTag && item.highlightTag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleExpandAll = () => {
    const allOpened: Record<string, boolean> = {};
    filteredFaqs.forEach((item) => {
      allOpened[item.id] = true;
    });
    setOpenIds(allOpened);
  };

  const handleCollapseAll = () => {
    setOpenIds({});
  };

  return (
    <section id="faq" className="py-24 bg-[#F8F7F2] border-b border-[#E4E7EC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#C5A04A] uppercase bg-[#C5A04A]/10 border border-[#C5A04A]/25 mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-[#C5A04A]" />
            <span>Commercial & Technical FAQs</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
            Frequently Asked Questions
          </h2>

          <div className="w-20 h-1 bg-[#C5A04A] rounded-full mx-auto my-4" />

          <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
            Essential operational guidance on international trade terms, Aloe Vera specifications, MOQ thresholds, contract packaging, and global logistics corridors.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="w-5 h-5 text-[#98A2B3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords (e.g., MOQ, Aloe Vera, CIF, ISO, HPLC, bagasse, samples)..."
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border border-[#D0D5DD] text-sm text-[#102B52] placeholder-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#C5A04A] focus:border-[#C5A04A] shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#697586] hover:text-[#102B52] px-1.5 py-0.5 rounded-md hover:bg-slate-100"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Chips Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#102B52] text-white shadow-sm'
                      : 'bg-white text-[#697586] hover:bg-slate-100 border border-[#E4E7EC]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#697586]">
              <span>
                Showing <strong className="text-[#102B52]">{filteredFaqs.length}</strong> questions
              </span>
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={handleExpandAll}
                className="hover:text-[#102B52] font-medium underline underline-offset-2 cursor-pointer"
              >
                Expand all
              </button>
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={handleCollapseAll}
                className="hover:text-[#102B52] font-medium underline underline-offset-2 cursor-pointer"
              >
                Collapse all
              </button>
            </div>
          </div>

        </div>

        {/* FAQs Accordion Container */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white rounded-3xl p-6 sm:p-12 text-center border border-[#E4E7EC] shadow-xs">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#102B52]">No matching questions found</h3>
              <p className="text-sm text-[#697586] max-w-md mx-auto mt-1 mb-5">
                We couldn't find any FAQs matching "{searchQuery}". Try modifying your search term or speak directly with our export desk.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#102B52]"
                >
                  Reset filters
                </button>
                {onOpenChat && (
                  <button
                    type="button"
                    onClick={() => onOpenChat(`I have an inquiry regarding: ${searchQuery}`)}
                    className="px-4 py-2 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-xs font-bold text-[#081A33]"
                  >
                    Ask Live Trade Concierge
                  </button>
                )}
              </div>
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = !!openIds[item.id];
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-[#C5A04A] shadow-md ring-1 ring-[#C5A04A]/20'
                      : 'bg-white/80 hover:bg-white border-[#E4E7EC] shadow-xs'
                  }`}
                >
                  {/* Accordion Question Trigger */}
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full px-4 py-4 sm:px-6 sm:py-5 text-left flex items-start justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="space-y-1 pr-1 sm:pr-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#43845B]">
                          {item.categoryLabel}
                        </span>
                        {item.highlightTag && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#C5A04A]/15 text-[#916E1D]">
                            {item.highlightTag}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#102B52] leading-snug">
                        {item.question}
                      </h3>
                    </div>

                    <div
                      className={`p-2 rounded-xl shrink-0 transition-transform duration-300 ${
                        isOpen ? 'bg-[#C5A04A] text-[#081A33] rotate-180' : 'bg-slate-100 text-[#697586]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Expanded Answer */}
                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-2 border-t border-slate-100 text-sm text-[#475467] leading-relaxed animate-fadeIn">
                      <p>{item.answer}</p>
                      
                      {item.link && (
                        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center">
                          <a
                            href={item.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102B52] hover:text-[#C5A04A] transition-colors"
                          >
                            <span>{item.link.text}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Contact / Live Chat Help Banner */}
        <div className="max-w-4xl mx-auto mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white shadow-xl border border-[#C5A04A]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#E4CB83] bg-white/10 border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
              Trade Desk Concierge Available
            </div>
            <h3 className="text-xl sm:text-2xl font-bold">Have a specific trade or technical requirement?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Our export specialists are available on live chat for immediate answers regarding bulk shipping, custom packaging, or laboratory testing protocols.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            {onOpenChat && (
              <button
                type="button"
                onClick={() => onOpenChat('Hello, I have an inquiry from the FAQs section.')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs font-bold shadow-lg transition-all cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open Live Trade Chat</span>
              </button>
            )}

            {onOpenInquiry && (
              <button
                type="button"
                onClick={() => onOpenInquiry('Formal Trade & Specification Inquiry')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all cursor-pointer whitespace-nowrap"
              >
                <FileCheck2 className="w-4 h-4 text-[#E4CB83]" />
                <span>Submit Trade RFQ</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
