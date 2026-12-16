import React, { useState, useEffect } from 'react';
import { CropixLogo } from './CropixLogo';
import { Menu, X, ChevronDown, Phone, Mail, MessageSquare, Search } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenInquiry: (initialTopic?: string) => void;
  onOpenSearch: (initialQuery?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry, onOpenSearch }) => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav.home', 'Home'), href: '#hero' },
    {
      label: t('nav.botanicals', 'Botanicals'),
      href: '#botanicals',
      submenu: [
        { label: 'Aloe Vera & Extracts', href: '#botanicals' },
        { label: 'Moringa & Neem Leaves', href: '#botanicals' },
        { label: 'Lemongrass & Aromatic Herbs', href: '#botanicals' },
        { label: t('nav.blog', 'Botanical Research Blog'), href: '#blog' },
        { label: 'Sourcing Inquiries', href: '#botanicals' },
      ],
    },
    {
      label: t('nav.products', 'Products'),
      href: '#products',
      submenu: [
        { label: 'Aloe Vera Value Chain (aloevera.cropixintel.com)', href: '#products' },
        { label: 'Cropix Bio-Bags & Packaging', href: '#products' },
        { label: 'Bio-Crockery (Sugarcane Bagasse)', href: '#products' },
        { label: 'Bio-Tablet & Bio-Fertilizers', href: '#products' },
        { label: 'Stainless Steel Soap Dispensers', href: '#stainless-steel-dispensers' },
        { label: 'Facility Hygiene & Divine Hand Wash', href: '#products' },
        { label: 'Personal Care & Cosmetics', href: '#products' },
      ],
    },
    {
      label: t('nav.biorefinery', 'Bio-Refinery'),
      href: '#biorefinery',
      submenu: [
        { label: 'Biodegradable Crockery & Trays', href: '#biorefinery' },
        { label: 'Organic Dehydrated Fruits & Vegetables', href: '#bioref-dehydrated-produce' },
        { label: 'Sustainable Dispensing Equipment', href: '#biorefinery' },
        { label: 'Agronomy & Biofertilizers', href: '#agriculture' },
        { label: 'Trade & Export Freight Calculator', href: '#trade-calculator' },
        { label: t('nav.sustainability', 'Sustainability Impact Dashboard (D3)'), href: '#sustainability-dashboard' },
        { label: 'Water Conservation Telemetry (Recharts)', href: '#water-conservation' },
      ],
    },
    {
      label: t('nav.news', 'Cropix News'),
      href: '#news',
      submenu: [
        { label: 'Trade & Cargo Headlines', href: '#news' },
        { label: 'Cargo Cost Calculator (D3)', href: '#cargo-cost-calculator' },
        { label: t('nav.socialPulse', 'Agri-Social Pulse Live Feed'), href: '#social-pulse' },
        { label: 'Live News Portal (cropixnews.cropixintel.com)', href: 'https://www.cropixnews.cropixintel.com', external: true },
      ],
    },
    {
      label: t('nav.about', 'About'),
      href: '#about',
      submenu: [
        { label: t('nav.ceoMessage', 'Founder & CEO Message'), href: '#ceo-message' },
        { label: 'Company Story & Vision', href: '#about' },
        { label: 'Our Aloe Vera Project', href: '#aloe-project' },
        { label: t('nav.impact', 'Corporate Impact & Analytics'), href: '#impact' },
        { label: t('nav.testimonials', 'Partner Testimonials'), href: '#testimonials' },
        { label: t('nav.faqs', 'Trade & Logistics FAQs'), href: '#faq' },
        { label: 'Growth Milestones', href: '#timeline' },
        { label: t('nav.roadmap', '3-Year Strategic Roadmap'), href: '#roadmap' },
        { label: 'Partners & Backed By (NICF & UAF)', href: '#partners-backed-by' },
        { label: 'Global Partnerships', href: '#partnerships' },
      ],
    },
    { label: t('nav.contact', 'Contact'), href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E4E7EC] py-2.5 sm:py-3'
            : 'bg-[#F8F7F2]/92 backdrop-blur-sm border-b border-[#E4E7EC]/60 py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
            {/* Zone 1: Official Brand Wordmark */}
            <a href="#hero" className="shrink-0 min-w-0 flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A04A] rounded-lg">
              <CropixLogo variant="light" size="sm" />
            </a>

            {/* Zone 2: Desktop Navigation Links (Clean single row on 1024px+ laptops & desktops) */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-5 min-w-0" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.submenu && setActiveDropdown(link.label)}
                  onMouseLeave={() => link.submenu && setActiveDropdown(null)}
                >
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#344054] hover:text-[#102B52] transition-colors whitespace-nowrap py-1 focus:outline-none focus-visible:text-[#C5A04A]"
                  >
                    {link.label}
                    {link.submenu && <ChevronDown className="w-3.5 h-3.5 text-[#697586] transition-transform duration-200" />}
                  </a>

                  {/* Dropdown Menu */}
                  {link.submenu && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-[#E4E7EC] py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                      {link.submenu.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          target={(sub as { external?: boolean }).external ? '_blank' : undefined}
                          rel={(sub as { external?: boolean }).external ? 'noopener noreferrer' : undefined}
                          onClick={() => setActiveDropdown(null)}
                          className="block px-4 py-2 text-xs font-medium text-[#344054] hover:bg-[#F8F7F2] hover:text-[#102B52] transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Zone 3: Primary Action, Search Bar, Language Toggle & Quick Contact */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Interactive Top Search Bar (Desktop & Tablet) */}
              <button
                type="button"
                onClick={() => onOpenSearch()}
                className="hidden md:flex items-center justify-between gap-2 px-2.5 lg:px-3 py-1.5 text-xs text-[#697586] bg-white hover:bg-[#F8F7F2] border border-[#E4E7EC] hover:border-[#C5A04A]/70 rounded-xl shadow-2xs transition-all cursor-pointer group text-left w-40 lg:w-44 xl:w-48"
                title="Search botanicals, products, agricultural solutions, news (⌘K)"
              >
                <div className="flex items-center gap-2 truncate">
                  <Search className="w-3.5 h-3.5 text-[#C5A04A] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="truncate text-xs font-medium text-[#697586] group-hover:text-[#102B52]">
                    {t('nav.searchPlaceholder', 'Search catalog & news...')}
                  </span>
                </div>
                <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold text-[#697586] bg-[#F8F7F2] border border-[#E4E7EC] rounded font-mono shrink-0">
                  ⌘K
                </kbd>
              </button>

              {/* Mobile Quick Search Button */}
              <button
                type="button"
                onClick={() => onOpenSearch()}
                className="md:hidden p-1.5 sm:p-2 text-[#344054] hover:text-[#102B52] hover:bg-[#E4E7EC]/60 rounded-lg transition-colors cursor-pointer"
                aria-label="Open search catalog"
                title="Search catalog"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#102B52]" />
              </button>

              {/* Language Selector Dropdown (Desktop & Tablet) */}
              <LanguageToggle variant="navbar" />

              <a
                href="https://wa.me/923008359672"
                target="_blank"
                rel="noreferrer"
                className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#102B52] hover:text-[#43845B] transition-colors whitespace-nowrap"
                title="Direct WhatsApp Inquiry"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#43845B]" />
                <span>+92 300 8359672</span>
              </a>

              <button
                onClick={() => onOpenInquiry('General Partnership')}
                className="hidden sm:inline-flex px-3 lg:px-3.5 py-1.5 sm:py-2 text-xs sm:text-[13px] font-semibold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] active:scale-[0.98] transition-all rounded-lg shadow-sm hover:shadow-md cursor-pointer whitespace-nowrap"
              >
                {t('nav.partnerWithUs', 'Partner With Us')}
              </button>

              {/* Mobile & Tablet Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 sm:p-2 text-[#344054] hover:text-[#102B52] hover:bg-[#E4E7EC]/60 rounded-lg transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl flex flex-col justify-between p-5 sm:p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E4E7EC]">
                <CropixLogo variant="light" size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-gray-500 hover:text-gray-900 rounded-lg"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Drawer Search Bar */}
              <div className="pt-3 pb-3 border-b border-[#E4E7EC]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs bg-[#F8F7F2] hover:bg-slate-100 border border-[#E4E7EC] rounded-xl cursor-pointer text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Search className="w-4 h-4 text-[#C5A04A] shrink-0" />
                    <span className="font-semibold text-[#102B52] truncate">
                      {t('nav.searchPlaceholder', 'Search catalog & news...')}
                    </span>
                  </div>
                  <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white border border-[#E4E7EC] rounded text-[#697586] shrink-0">
                    ⌘K
                  </kbd>
                </button>
              </div>

              {/* Mobile Language Selector Grid */}
              <div className="py-3 border-b border-[#E4E7EC]">
                <LanguageToggle variant="mobile" />
              </div>

              <div className="py-4 space-y-1.5">
                {navLinks.map((link) => (
                  <div key={link.label} className="space-y-0.5">
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 text-sm font-bold text-[#102B52] hover:bg-[#F8F7F2] rounded-lg transition-colors"
                    >
                      {link.label}
                    </a>
                    {link.submenu && (
                      <div className="pl-4 border-l border-[#E4E7EC] ml-3 space-y-0.5">
                        {link.submenu.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target={(sub as { external?: boolean }).external ? '_blank' : undefined}
                            rel={(sub as { external?: boolean }).external ? 'noopener noreferrer' : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-2.5 py-1.5 text-xs font-medium text-[#697586] hover:text-[#102B52] hover:bg-[#F8F7F2] rounded-md transition-colors"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Quick Contact in Mobile Drawer */}
            <div className="pt-4 border-t border-[#E4E7EC] space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry('General Partnership');
                }}
                className="w-full py-2.5 text-center text-sm font-semibold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-lg transition-colors shadow-sm"
              >
                Partner With Cropix
              </button>

              <div className="text-xs text-[#697586] space-y-1.5 pt-2">
                <a
                  href="tel:+923008359672"
                  className="flex items-center gap-2 text-[#344054] hover:text-[#102B52]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A04A]" />
                  <span>+92 300 8359672</span>
                </a>
                <a
                  href="mailto:info@cropixintel.com"
                  className="flex items-center gap-2 text-[#344054] hover:text-[#102B52]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A04A]" />
                  <span className="font-medium text-[#102B52]">info@cropixintel.com</span>
                </a>
                <a
                  href="mailto:cropixinternational@gmail.com"
                  className="flex items-center gap-2 text-[#697586] hover:text-[#102B52]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#697586]" />
                  <span>cropixinternational@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
