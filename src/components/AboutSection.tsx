import React from 'react';
import { Target, ShieldCheck, Globe2, Sparkles, ArrowRight, Lightbulb, TrendingUp, Handshake } from 'lucide-react';
import heroImg from '../assets/images/hero_botanical_industrial_1792084493228.jpg';
import { CropixLogo } from './CropixLogo';

interface AboutSectionProps {
  onOpenInquiry: (topic?: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenInquiry }) => {
  const pillars = [
    {
      icon: Lightbulb,
      title: 'Innovation & Product Development',
      desc: 'Formulating science-grounded botanicals, premium hygiene systems, and molded agricultural-fiber packaging that meet international safety, quality, and commercial viability benchmarks.',
    },
    {
      icon: TrendingUp,
      title: 'Sustainable Value Creation',
      desc: 'Valorizing regional agricultural residues and medicinal plant biodiversity into high-margin consumer products and bio-refinery solutions, creating measurable local economic upside.',
    },
    {
      icon: Handshake,
      title: 'International Partnerships',
      desc: 'Establishing reliable trade channels with overseas distributors, OEM brand owners, institutional facilities, and research consortiums seeking authentic, traceable production.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#F8F7F2] border-b border-[#E4E7EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Asset with Gold Frame */}
          <div className="lg:col-span-5 order-2 lg:order-1 min-w-0 pb-0 sm:pb-10">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Gold Border Accenting */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#C5A04A]/30 to-[#102B52]/20 blur-sm -z-10" />

              <div className="rounded-2xl overflow-hidden border-2 border-[#C5A04A]/60 shadow-xl bg-white p-2">
                <img
                  src={heroImg}
                  alt="Cropix International facility and agricultural landscape"
                  className="w-full h-[260px] sm:h-[420px] object-cover rounded-xl"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Corporate Identity Overlay Card (Stacked on narrow mobile, floating badge on sm+) */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:right-4 bg-[#102B52] text-white p-4 sm:p-5 rounded-2xl border border-[#C5A04A]/50 shadow-2xl w-full sm:max-w-xs space-y-2.5 mx-auto">
                <CropixLogo variant="dark" layout="stacked" size="sm" showTagline={true} />
                <div className="text-[11px] text-slate-300 text-center pt-2 border-t border-slate-700/60 leading-snug">
                  Registered Single Member Company under the corporate laws of Pakistan.
                </div>
                <div className="text-[10px] text-[#E4CB83] font-mono text-center">
                  info@cropixintel.com
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Mission, Vision, and Three Pillars */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase">
              <Globe2 className="w-4 h-4 text-[#43845B]" />
              <span>About Cropix International</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight leading-tight">
              Connecting Nature, Industry, and{' '}
              <span className="text-[#C5A04A]">Global Markets.</span>
            </h2>

            <div className="w-20 h-1 bg-[#C5A04A] rounded-full" />

            <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
              Cropix International (SMC Pvt.) Ltd. works at the intersection of botanical resources,
              sustainable products, agricultural innovation, and international business development. Our vision is
              to build collaborative pathways that connect valuable resources with practical products,
              responsible manufacturing, and commercial opportunities across global markets.
            </p>

            {/* Three Pillars List */}
            <div className="space-y-4 pt-2">
              {pillars.map((pil, idx) => {
                const Icon = pil.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-[#E4E7EC] hover:border-[#C5A04A]/50 transition-colors shadow-xs flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#102B52] text-[#E4CB83] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#102B52]">{pil.title}</h3>
                      <p className="text-xs sm:text-sm text-[#697586] leading-relaxed mt-1">
                        {pil.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <button
                onClick={() => onOpenInquiry('Corporate Partnership & Alliances')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#102B52] hover:bg-[#081A33] rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>Discover Partnership Opportunities</span>
                <ArrowRight className="w-4 h-4 text-[#C5A04A]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
