import React from 'react';
import {
  Quote,
  Building2,
  Recycle,
  Newspaper,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Globe2,
  Sparkles,
  Award,
  ExternalLink,
} from 'lucide-react';
import { SmartImage } from './SmartImage';

interface CeoMessageSectionProps {
  onOpenInquiry: (topic?: string) => void;
}

export const CeoMessageSection: React.FC<CeoMessageSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="ceo-message" className="py-24 bg-gradient-to-b from-white via-[#F8F7F2] to-white border-b border-[#E4E7EC] relative overflow-hidden">
      {/* Subtle Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A04A]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#102B52]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase mb-2">
            <Award className="w-4 h-4 text-[#C5A04A]" />
            <span>Executive Leadership & Corporate Vision</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
            Founder & CEO <span className="text-[#C5A04A]">Message.</span>
          </h2>

          <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

          <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
            A message on strategic purpose, sustainable industrialization, and global economic empowerment from
            the founder of Cropix International, Cropix Bio-Refinery, and Cropix News.
          </p>
        </div>

        {/* Main Leadership Feature Card */}
        <div className="bg-white rounded-3xl border border-[#E4E7EC] shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]">
            
            {/* Left Column: CEO Portrait & Official Credentials (5 cols) */}
            <div className="lg:col-span-5 min-w-0 bg-gradient-to-br from-[#102B52] to-[#081A33] text-white p-5 sm:p-8 lg:p-10 flex flex-col justify-between relative">
              <div className="space-y-6">
                
                {/* Portrait Container */}
                <div className="relative mx-auto lg:mx-0 max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border-2 border-[#C5A04A]/40 shadow-2xl bg-[#081A33] group">
                  <div className="aspect-square overflow-hidden">
                    <SmartImage
                      src="/assets/aistudio/My_Pic_ebac73b7.jpeg"
                      alt="Syed Irshad Husaain Shah Bukhari - Founder & CEO Cropix International"
                      className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 bg-[#07162C] border-t border-[#C5A04A]/30 text-white">
                    <span className="text-[11px] font-bold text-[#E4CB83] uppercase tracking-wider block">
                      Founder & Chief Executive Officer
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug mt-0.5">
                      Syed Irshad Husaain Shah Bukhari
                    </h3>
                  </div>
                </div>

                {/* Corporate Credentials Box */}
                <div className="space-y-3 pt-2 text-xs">
                  <div className="p-3.5 bg-white/10 rounded-xl border border-white/15 backdrop-blur-xs space-y-2">
                    <div className="text-[11px] font-bold text-[#E4CB83] uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#C5A04A]" />
                      <span>Corporate Entity Verification</span>
                    </div>
                    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Entity:</span>
                        <strong className="text-white">Cropix International (SMC Pvt.) Ltd.</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Registration:</span>
                        <strong className="text-white">SECP Registered</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Commercial Desk:</span>
                        <strong className="text-white">FBR NTN Verified</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Headquarters:</span>
                        <strong className="text-white">Lahore / Karachi, Pakistan</strong>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-slate-300 text-[11px] px-1">
                    <Globe2 className="w-3.5 h-3.5 text-[#C5A04A] shrink-0 mt-0.5" />
                    <span>Global Corridors: Middle East, EU, North America, Central Asia</span>
                  </div>
                </div>

              </div>

              {/* Direct Leadership CTA */}
              <div className="pt-6 mt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Executive Office Dialogue: Syed Irshad Husaain Shah Bukhari')}
                  className="w-full py-3 px-4 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Connect with the Founder & CEO Office</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

            {/* Right Column: Full Executive Message (7 cols) */}
            <div className="lg:col-span-7 min-w-0 p-5 sm:p-8 lg:p-12 space-y-6 sm:space-y-8 flex flex-col justify-between">
              
              <div className="space-y-6">
                
                {/* Pull Quote */}
                <div className="relative pl-4 sm:pl-6 border-l-4 border-[#C5A04A] italic text-base sm:text-xl font-medium text-[#102B52] leading-relaxed">
                  <Quote className="w-8 h-8 text-[#C5A04A]/30 absolute -top-4 -left-2 -z-10" />
                  "Our mission is to translate the fertile heritage of the Indus Basin into globally verified bio-products, zero-waste circular manufacturing, and economic intelligence that creates measurable prosperity for growers and trade partners alike."
                </div>

                {/* Pillar 1: Cropix International */}
                <div className="space-y-2 pt-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#102B52] uppercase tracking-wide">
                    <div className="w-7 h-7 rounded-lg bg-[#102B52]/10 text-[#102B52] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <span>1. Cropix International (SMC PVT.) Ltd — Strategy. Growth. Success.</span>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed pl-0 sm:pl-9">
                    Cropix International was conceived to bridge Pakistan’s indigenous agricultural bounty with discerning international markets. By enforcing rigorous quality protocols—including ISO 22716 cosmetic GMPs, comprehensive lab assays, and export traceability—we have built an enterprise that stands for uncompromised purity. From our premium <strong>Divine</strong> personal care lines and bulk botanical extracts to our turn-key commercial hygiene programs, every solution embodies our corporate motto: <em>Strategy. Growth. Success.</em> We are not merely trading commodities; we are cultivating sustainable industrial value from the ground up.
                  </p>
                </div>

                {/* Pillar 2: Cropix Bio-Refinery */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#43845B] uppercase tracking-wide">
                    <div className="w-7 h-7 rounded-lg bg-[#43845B]/10 text-[#43845B] flex items-center justify-center shrink-0">
                      <Recycle className="w-4 h-4" />
                    </div>
                    <span>2. Cropix Bio-Refinery — Circular Economy & Zero-Waste Transformation</span>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed pl-0 sm:pl-9">
                    Environmental stewardship is not an afterthought at Cropix; it is the core of our engineering philosophy. Through the <strong>Cropix Bio-Refinery</strong>, we actively intervene against the damaging practice of agricultural residue burning. By converting post-harvest sugarcane bagasse, wheat straw, and aloe processing rinds into high-grade molded fiber crockery, certified biodegradable shopping bags, innovative <strong>Bio-Tablets</strong>, and organic bio-fertilizers, we transform agricultural liabilities into regenerative commercial assets. Our bio-refinery division proves that industrial scale and ecological harmony are mutually reinforcing.
                  </p>
                </div>

                {/* Pillar 3: Cropix News */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#C5A04A] uppercase tracking-wide">
                    <div className="w-7 h-7 rounded-lg bg-[#C5A04A]/10 text-[#C5A04A] flex items-center justify-center shrink-0">
                      <Newspaper className="w-4 h-4" />
                    </div>
                    <span>3. Cropix News — The News That Creates An Opportunity</span>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed pl-0 sm:pl-9">
                    In today's interconnected global commerce, information asymmetry is the greatest impediment to market access. With <strong>Cropix News</strong>, we created a specialized economic and cargo intelligence broadcast platform dedicated to demystifying maritime trade, freight shifts, agritech breakthroughs, and cross-border commercial policies. Every broadcast and editorial brief is designed around a singular premise: delivering actionable intelligence so that farmers, distributors, and global importers can identify and capitalize on commercial opportunities before they become mainstream.
                  </p>
                </div>

              </div>

              {/* Founder Signoff Strip */}
              <div className="pt-6 border-t border-[#E4E7EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold text-[#102B52]">
                    Syed Irshad Husaain Shah Bukhari
                  </div>
                  <div className="text-xs text-[#697586]">
                    Founder & CEO · Cropix International (SMC Pvt.) Ltd.
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href="https://www.cropixnews.cropixintel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#102B52] text-xs font-semibold transition-colors"
                  >
                    <span>Cropix News Portal</span>
                    <ExternalLink className="w-3 h-3 text-[#C5A04A]" />
                  </a>

                  <a
                    href="https://www.aloevera.cropixintel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition-colors"
                  >
                    <span>Aloe Vera Ecosystem</span>
                    <ExternalLink className="w-3 h-3 text-[#43845B]" />
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
