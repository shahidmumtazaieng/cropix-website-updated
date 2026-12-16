import React from 'react';
import { ExternalLink, Sprout, Award, CheckCircle2, ShieldCheck, ArrowRight, Droplets, Sparkles, FileText, Globe } from 'lucide-react';
import aloeImg from '../assets/images/botanical_aloe_vera_1792084493460.jpg';
import { SmartImage } from './SmartImage';

interface AloeVeraProjectSectionProps {
  onOpenInquiry?: (topic?: string) => void;
  onOpenChat?: (initialPrompt?: string) => void;
}

export const AloeVeraProjectSection: React.FC<AloeVeraProjectSectionProps> = ({
  onOpenInquiry,
  onOpenChat,
}) => {
  const projectHighlights = [
    {
      icon: Sprout,
      title: 'Indus Basin Agronomy',
      desc: 'Sustainably farmed across certified fertile alluvial belts utilizing solar-powered precision drip fertigation and zero chemical pesticides.',
    },
    {
      icon: Droplets,
      title: 'Cold-Stabilized Extraction',
      desc: 'Processed within 3 hours of leaf harvest to preserve native acemannan mucopolysaccharides, vitamins, and bio-active enzymes.',
    },
    {
      icon: Award,
      title: 'Standardized Export Grades',
      desc: 'Supplying 1:1 single-strength gel, 10:1 liquid concentrate, 100:1 spray-dried, and 200:1 freeze-dried crystalline powders with batch HPLC CoAs.',
    },
    {
      icon: ShieldCheck,
      title: 'Farmer Buyback Guarantee',
      desc: 'Empowering over 350 rural farming families with high-yield Barbadensis Miller rootstocks, agronomic guidance, and committed off-take contracts.',
    },
  ];

  const productGrades = [
    {
      grade: '200:1 Freeze-Dried Powder',
      purity: '99.8% Active Solids',
      usage: 'High-end dermo-cosmetics, oral supplements & pharma',
      spec: 'Acemannan > 10% | Aloin < 10 ppm',
    },
    {
      grade: '100:1 Spray-Dried Powder',
      purity: 'Soluble Micro-Fine Powder',
      usage: 'Skincare lotions, haircare, shampoo & functional foods',
      spec: 'Moisture < 5% | 100% Water Soluble',
    },
    {
      grade: '1:1 Decolorized Inner Fillet Gel',
      purity: 'Freshly Cold-Pressed Liquid',
      usage: 'Direct beverage bottling, soothing gels & industrial hygiene',
      spec: 'pH 3.8 - 4.3 | Total Solids > 0.5%',
    },
  ];

  return (
    <div id="aloe-project" className="my-12 scroll-mt-28">
      {/* Container Card with Gold and Navy styling */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#081A33] via-[#102B52] to-[#0A2244] border-2 border-[#C5A04A]/40 text-white shadow-2xl">
        
        {/* Subtle Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A04A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#43845B]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

        <div className="relative z-10 p-5 sm:p-10 lg:p-12">
          
          {/* Header Tag and Official Project Backlink Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#C5A04A]/20 text-[#E4CB83] border border-[#C5A04A]/40">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A04A] shrink-0" />
                <span>Featured Agricultural Initiative Under Grow with Cropix</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#43845B]/30 text-[#85E0A3] border border-[#43845B]/40">
                <CheckCircle2 className="w-3 h-3 text-[#43845B]" />
                Commercial Scale & Export Ready
              </span>
            </div>

            {/* Prominent Backlink Badge */}
            <a
              href="https://www.aloevera.cropixintel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-xl bg-white/10 hover:bg-[#C5A04A] text-white hover:text-[#081A33] text-xs font-bold transition-all duration-300 border border-white/20 hover:border-[#C5A04A] shadow-sm max-w-full"
              title="Visit dedicated Aloe Vera Project web portal"
            >
              <Globe className="w-3.5 h-3.5 text-[#E4CB83] group-hover:text-[#081A33] transition-colors shrink-0" />
              <span className="truncate">www.aloevera.cropixintel.com</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E4CB83] group-hover:text-[#081A33] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </a>
          </div>

          {/* Main Content Grid: Intro Text & Visual Asset */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mt-8">
            
            {/* Left 7 Columns: Introduction & Narrative */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              <div>
                <span className="text-xs font-bold tracking-widest text-[#E4CB83] uppercase block mb-1">
                  Pillar of Agri-Valorization & Green Bio-Economy
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Our Aloe Vera Project:{' '}
                  <span className="text-[#E4CB83]">Pure Indus Cultivation to Certified Global Extracts</span>
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                As part of the <span className="text-white font-semibold">Grow With Cropix</span> commercial alliance framework, Cropix International operates a vertically integrated Aloe Vera agro-industrial program in Pakistan’s sun-drenched Indus alluvial corridor. We cultivate true <span className="text-[#E4CB83] font-semibold italic">Aloe Barbadensis Miller</span>, combining drought-resilient micro-irrigation with proprietary cold-processing stabilization.
              </p>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Our model bridges smallholder contract farmers directly with global B2B supply chains—eliminating intermediary inefficiencies while assuring strict traceability, high acemannan polysaccharide density, and full compliance with international pharmacopeia standards.
              </p>

              {/* 4 Feature Pillars Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {projectHighlights.map((hl, idx) => {
                  const Icon = hl.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#C5A04A]/40 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <div className="p-1.5 rounded-lg bg-[#C5A04A]/20 text-[#E4CB83]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="text-xs font-bold text-white tracking-wide">{hl.title}</h4>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">{hl.desc}</p>
                    </div>
                  );
                })}
              </div>

              {/* Metric Highlights Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-white/10">
                <div className="text-center sm:text-left">
                  <div className="text-xl sm:text-2xl font-black text-[#E4CB83]">500+ MT</div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Annual Capacity</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-xl sm:text-2xl font-black text-[#E4CB83]">&gt; 10%</div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Acemannan Density</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-xl sm:text-2xl font-black text-[#E4CB83]">&lt; 10 ppm</div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Aloin Safety Level</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-xl sm:text-2xl font-black text-[#85E0A3]">200:1 / 100:1</div>
                  <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Concentrates & Powders</div>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Visual Image & Product Specifications Card */}
            <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
              
              {/* Plantation Visual Asset Card */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-[#C5A04A]/30 shadow-xl group">
                <SmartImage
                  src={aloeImg}
                  alt="Cropix Organic Aloe Barbadensis Miller Plantation"
                  className="w-full h-52 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081A33] via-[#081A33]/40 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="bg-[#081A33]/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15">
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#43845B]" />
                      Aloe Barbadensis Miller
                    </div>
                    <div className="text-[10px] text-slate-300">Indus Alluvial Certified Origin</div>
                  </div>

                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-[#C5A04A] text-[#081A33]">
                    100% Organic
                  </span>
                </div>
              </div>

              {/* Product Specifications Showcase */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E4CB83]">
                    Commercial Aloe Vera Grades
                  </span>
                  <span className="text-[10px] text-slate-400">Available in Bulk Drums & Liners</span>
                </div>

                <div className="space-y-2">
                  {productGrades.map((item, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-xs">
                      <div className="flex items-center justify-between font-bold text-white mb-0.5">
                        <span>{item.grade}</span>
                        <span className="text-[#85E0A3] text-[11px]">{item.purity}</span>
                      </div>
                      <div className="text-[11px] text-slate-300">{item.usage}</div>
                      <div className="text-[10px] text-[#E4CB83] font-mono mt-1 pt-1 border-t border-white/5">
                        {item.spec}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call-to-Action Bar for Aloe Vera Project */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#C5A04A]/20 via-[#C5A04A]/10 to-transparent border border-[#C5A04A]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#C5A04A] shrink-0" />
                    <span>Explore Technical Specs & Live Contracts</span>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Visit our dedicated Aloe Vera portal for batch CoAs and global contracts.
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                  <a
                    href="https://www.aloevera.cropixintel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs font-bold shadow-md transition-all cursor-pointer"
                  >
                    <span className="truncate">aloevera.cropixintel.com</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  {onOpenInquiry && (
                    <button
                      type="button"
                      onClick={() => onOpenInquiry('Aloe Vera Project Commercial Supply')}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-all cursor-pointer whitespace-nowrap"
                    >
                      RFQ
                    </button>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
