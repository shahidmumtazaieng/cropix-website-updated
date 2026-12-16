import React from 'react';
import { CropixLogo } from './CropixLogo';
import { NewsletterSignup } from './NewsletterSignup';
import { LanguageToggle } from './LanguageToggle';
import { ArrowUp, Mail, Phone, MapPin, Globe, MessageSquare } from 'lucide-react';

interface FooterProps {
  onOpenInquiry: (topic?: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInquiry, onOpenLegal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#081A33] text-slate-300 border-t border-slate-800 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Newsletter Signup Form for Corporate Updates & Marketing Communication */}
        <NewsletterSignup onOpenLegal={onOpenLegal} />

        {/* Main 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pt-12 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & Identity */}
          <div className="lg:col-span-4 space-y-4 min-w-0">
            <CropixLogo variant="dark" size="md" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm pt-2">
              Transforming nature into sustainable products, smarter agriculture, and scalable industrial solutions. Connecting botanical biodiversity and clean processing to global trade corridors.
            </p>
            <div className="text-xs font-semibold text-[#E4CB83] pt-1">
              Strategy. Growth. Success.
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2 space-y-3 min-w-0">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Explore</div>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#botanicals" className="hover:text-[#E4CB83] transition-colors">
                  Plants & Botanicals
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#E4CB83] transition-colors">
                  Our Products
                </a>
              </li>
              <li>
                <a href="#biorefinery" className="hover:text-[#E4CB83] transition-colors">
                  Bio-Refinery
                </a>
              </li>
              <li>
                <a href="#agriculture" className="hover:text-[#E4CB83] transition-colors">
                  Agronomy & Biofertilizers
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-[#E4CB83] transition-colors">
                  Cropix News & Trade Briefs
                </a>
              </li>
              <li>
                <a href="#ceo-message" className="hover:text-[#E4CB83] transition-colors font-medium text-[#E4CB83]">
                  Founder & CEO Message
                </a>
              </li>
              <li>
                <a
                  href="https://www.cropixnews.cropixintel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4CB83] transition-colors text-[#E4CB83] inline-flex items-center gap-1 break-all"
                >
                  <span>www.cropixnews.cropixintel.com</span>
                  <span className="text-[10px] shrink-0">↗</span>
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-[#E4CB83] transition-colors font-medium text-white">
                  Botanical Research Blog
                </a>
              </li>
              <li>
                <a href="#impact" className="hover:text-[#E4CB83] transition-colors">
                  Corporate Impact Analytics
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#E4CB83] transition-colors">
                  Partner Testimonials
                </a>
              </li>
              <li>
                <a href="#aloe-project" className="hover:text-[#E4CB83] transition-colors font-semibold text-white">
                  Our Aloe Vera Project
                </a>
              </li>
              <li>
                <a
                  href="https://www.aloevera.cropixintel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4CB83] transition-colors text-[#E4CB83] inline-flex items-center gap-1 break-all"
                >
                  <span>www.aloevera.cropixintel.com</span>
                  <span className="text-[10px] shrink-0">↗</span>
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#E4CB83] transition-colors">
                  Commercial FAQs
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E4CB83] transition-colors">
                  About Cropix
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Commercial & Business */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Business</div>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onOpenInquiry('Distribution & Importer Partnerships')}
                  className="hover:text-[#E4CB83] transition-colors text-left cursor-pointer"
                >
                  Become a Distributor
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenInquiry('OEM & Private Label Manufacturing')}
                  className="hover:text-[#E4CB83] transition-colors text-left cursor-pointer"
                >
                  OEM & Private Label
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenInquiry('Institutional & Hospitality Supply')}
                  className="hover:text-[#E4CB83] transition-colors text-left cursor-pointer"
                >
                  Institutional Supply
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenInquiry('Bio-Refinery Technology Partnerships')}
                  className="hover:text-[#E4CB83] transition-colors text-left cursor-pointer"
                >
                  Technology Partnerships
                </button>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#E4CB83] transition-colors">
                  Contact Cropix International
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">Official Contact</div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A04A] shrink-0 mt-0.5" />
                <a href="mailto:info@cropixintel.com" className="hover:text-[#E4CB83] font-medium text-white truncate">
                  info@cropixintel.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A04A] shrink-0 mt-0.5" />
                <a href="mailto:cropixinternational@gmail.com" className="hover:text-[#E4CB83] truncate">
                  cropixinternational@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A04A] shrink-0 mt-0.5" />
                <a href="tel:+923008359672" className="hover:text-[#E4CB83]">
                  +92 300 8359672
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/923008359672"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300"
                >
                  WhatsApp Direct Inquiry
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Globe className="w-3.5 h-3.5 text-[#C5A04A] shrink-0 mt-0.5" />
                <a href="https://cropixintel.com" target="_blank" rel="noreferrer" className="hover:text-[#E4CB83]">
                  cropixintel.com
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-[#C5A04A] shrink-0 mt-0.5" />
                <span>12 A Noon Avenue, New Muslim Town, Canal Road, Lahore, Pakistan.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar with Language Switcher */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <span>© 2026 Cropix International (SMC Pvt.) Ltd. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <LanguageToggle variant="footer" />
          </div>

          <div className="flex items-center gap-5 sm:gap-6">
            <button
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>·</span>
            <button
              onClick={() => onOpenLegal('terms')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              Terms of Use
            </button>
            <span>·</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#E4CB83] hover:text-white transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
