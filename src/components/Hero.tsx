import React from 'react';
import { ArrowRight, ChevronDown, Compass, Globe, Sparkles } from 'lucide-react';
import heroImg from '../assets/images/hero_botanical_industrial_1792084493228.jpg';
import { CropixLogo } from './CropixLogo';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onOpenInquiry: (topic?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center pt-24 pb-16 bg-[#F8F7F2] overflow-hidden"
    >
      {/* Background ambient lighting accents */}
      <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-bl from-[#102B52]/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#43845B]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Brand Copy & Actions */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 lg:pr-4 min-w-0">
            
            {/* Subtle Eyebrow */}
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-widest text-[#43845B] uppercase">
              <span className="w-5 sm:w-6 h-[1.5px] bg-[#C5A04A] shrink-0" />
              <span className="leading-snug">{t('hero.eyebrow', 'BOTANICAL INNOVATION · SUSTAINABLE INDUSTRY · GLOBAL GROWTH')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#102B52] leading-[1.14] tracking-tight text-balance">
              {t('hero.headlinePrefix', "From Nature's Potential to")}{' '}
              <span className="relative sm:whitespace-nowrap inline-block">
                <span className="relative z-10 text-[#C5A04A] text-[27px] sm:text-[43px] lg:text-[55px] inline-block align-baseline font-extrabold tracking-tight">
                  {t('hero.globalPossibilities', 'Global Possibilities.')}
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-2 bg-[#E4CB83]/30 -rotate-1 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-lg text-[#697586] leading-relaxed max-w-xl">
              {t(
                'hero.description',
                'Cropix International connects valuable botanical resources, sustainable consumer products, bio-refinery innovation, and next-generation agricultural solutions to create scalable commercial opportunities across international markets.'
              )}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#products"
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>{t('hero.exploreSolutions', 'Explore Our Solutions')}</span>
                <ArrowRight className="w-4 h-4 text-[#081A33]" />
              </a>

              <button
                onClick={() => onOpenInquiry('Global Distribution & Partnerships')}
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#102B52] bg-white border border-[#E4E7EC] hover:border-[#C5A04A] hover:bg-slate-50 rounded-xl shadow-xs transition-all cursor-pointer"
              >
                <span>{t('nav.partnerWithUs', 'Become a Partner')}</span>
              </button>
            </div>

            {/* Official Cropix Identity & Tagline Motif */}
            <div className="pt-5 sm:pt-6 border-t border-[#E4E7EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-lg">
              <div className="flex items-center gap-3 min-w-0">
                <CropixLogo layout="horizontal" size="sm" showTagline={false} />
              </div>

              <div className="text-left sm:text-right text-xs text-[#697586] pl-2 border-l sm:border-l-0 sm:pl-0 border-[#E4E7EC]">
                <div className="font-semibold text-[#102B52]">5 Operating Pillars</div>
                <div>Agriculture · Biotech · Trade</div>
              </div>
            </div>

          </div>

          {/* Right Column: High-Fidelity Visual Composition with Gold Trim & 3D Layering */}
          <div className="lg:col-span-6 relative min-w-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Gold Framing Aura */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#C5A04A]/30 via-transparent to-[#43845B]/20 blur-md -z-10" />

              {/* Main Visual Box */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-white group">
                <img
                  src={heroImg}
                  alt="Cropix International botanical cultivation and sustainable bio-refinery facility"
                  className="w-full h-[290px] sm:h-[420px] lg:h-[500px] object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Gradient Scrim at Bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#081A33]/85 via-[#081A33]/20 to-transparent pointer-events-none" />

                {/* Floating Bottom Card Over Image */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-4 rounded-xl bg-white/95 backdrop-blur-md border border-white/80 shadow-lg flex items-center justify-between gap-2.5 sm:gap-3">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#102B52] text-[#C5A04A] flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#102B52] truncate">Global Export & Sourcing Platform</div>
                      <div className="text-[11px] text-[#697586] truncate">Botanical ingredients, hygiene solutions & bio-refinery</div>
                    </div>
                  </div>
                  <a
                    href="#botanicals"
                    className="shrink-0 text-xs font-bold text-[#C5A04A] hover:text-[#102B52] transition-colors inline-flex items-center gap-1"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>

              {/* Decorative Floating Golden Coordinates Accent */}
              <div className="hidden sm:flex absolute -top-4 -right-4 bg-[#102B52] text-[#E4CB83] border border-[#C5A04A]/50 px-3.5 py-1.5 rounded-full text-[11px] font-semibold shadow-md items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#C5A04A]" />
                <span>Cropix International (SMC Pvt.) Ltd.</span>
              </div>

            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="pt-12 flex justify-center">
          <a
            href="#botanicals"
            className="flex flex-col items-center gap-1 text-xs text-[#697586] hover:text-[#102B52] transition-colors focus:outline-none"
            aria-label="Scroll to discover botanicals section"
          >
            <span className="font-medium tracking-wide">Explore Our Pillars</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#C5A04A]" />
          </a>
        </div>

      </div>
    </section>
  );
};
