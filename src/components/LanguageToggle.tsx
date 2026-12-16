import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useLanguage, LANGUAGES, SupportedLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  variant?: 'navbar' | 'footer' | 'mobile';
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  variant = 'navbar',
  className = '',
}) => {
  const { currentLanguage, currentLanguageInfo, setLanguage, t, isRtl } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside or Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Mobile Drawer Grid Variant
  if (variant === 'mobile') {
    return (
      <div className={`space-y-2.5 ${className}`}>
        <div className="flex items-center justify-between text-xs font-bold text-[#102B52] uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#C5A04A]" />
            <span>{t('lang.header', 'Global Trade Language')}</span>
          </span>
          <span className="text-[10px] text-[#43845B] font-mono lowercase">
            {currentLanguageInfo.code.toUpperCase()} · {currentLanguageInfo.dir.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
          {LANGUAGES.map((lang) => {
            const isSelected = currentLanguage === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#102B52] text-[#E4CB83] shadow-xs ring-1 ring-[#C5A04A]'
                    : 'bg-[#F8F7F2] text-[#344054] hover:bg-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className="text-base leading-none">{lang.flag}</span>
                  <div className="text-left rtl:text-right truncate">
                    <div className="font-bold truncate">{lang.nativeName}</div>
                    {lang.region && (
                      <div className="text-[10px] text-slate-400 font-normal truncate">
                        {lang.region}
                      </div>
                    )}
                  </div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#C5A04A] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Footer Variant (Dark Background)
  if (variant === 'footer') {
    return (
      <div ref={dropdownRef} className={`relative inline-block text-left ${className}`}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 hover:text-white border border-white/15 text-xs font-semibold transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span className="text-sm leading-none">{currentLanguageInfo.flag}</span>
          <span>{currentLanguageInfo.nativeName}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute bottom-full mb-2 left-0 sm:right-0 sm:left-auto w-64 rounded-2xl bg-[#081A33] border border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
            <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 flex items-center justify-between">
              <span>{t('lang.header', 'Global Trade Language')}</span>
              <span className="text-[#E4CB83] font-semibold">{LANGUAGES.length} Languages</span>
            </div>
            <div className="py-1 space-y-1">
              {LANGUAGES.map((lang) => {
                const isSelected = currentLanguage === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors text-left rtl:text-right cursor-pointer ${
                      isSelected
                        ? 'bg-white/15 text-[#E4CB83] font-bold'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="text-base leading-none">{lang.flag}</span>
                      <div className="truncate">
                        <span className="block truncate font-bold">{lang.nativeName}</span>
                        {lang.region && (
                          <span className="block text-[10px] text-slate-400 font-normal truncate">
                            {lang.region}
                          </span>
                        )}
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#C5A04A] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Navbar Default Variant (Light/Glass Header)
  return (
    <div ref={dropdownRef} className={`relative inline-block text-left ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white border border-[#E4E7EC] hover:border-[#C5A04A] text-xs font-semibold text-[#102B52] shadow-2xs hover:shadow-xs transition-all cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
        aria-label="Select Trade Language"
        aria-expanded={isOpen}
        aria-haspopup="true"
        title="Change language / Select regional trade partner language"
      >
        <Globe className="w-3.5 h-3.5 text-[#C5A04A] group-hover:scale-110 group-hover:rotate-12 transition-transform duration-200" />
        <span className="text-base leading-none">{currentLanguageInfo.flag}</span>
        <span className="hidden sm:inline font-bold tracking-tight">
          {currentLanguageInfo.nativeName}
        </span>
        <span className="sm:hidden font-mono text-[11px] font-bold">
          {currentLanguageInfo.code.toUpperCase()}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-[#697586] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute ${
            isRtl ? 'left-0 right-auto' : 'right-0 left-auto'
          } top-full mt-2 w-64 sm:w-72 rounded-2xl bg-white border border-[#E4E7EC] shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150`}
        >
          {/* Dropdown Header */}
          <div className="px-3 py-2 text-[10px] font-bold text-[#697586] uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[#102B52]">
              <Globe className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>{t('lang.header', 'Global Trade Language')}</span>
            </span>
            <span className="text-[#43845B] font-semibold text-[10px]">
              {t('lang.available', '7 Available')}
            </span>
          </div>

          {/* Languages List */}
          <div className="py-1 space-y-1 max-h-80 overflow-y-auto">
            {LANGUAGES.map((lang) => {
              const isSelected = currentLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setLanguage(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all text-left rtl:text-right cursor-pointer group ${
                    isSelected
                      ? 'bg-[#102B52] text-[#E4CB83] font-bold shadow-xs'
                      : 'text-[#344054] hover:bg-[#F8F7F2] hover:text-[#102B52]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-lg leading-none shrink-0 group-hover:scale-110 transition-transform">
                      {lang.flag}
                    </span>
                    <div className="truncate">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate font-bold">{lang.nativeName}</span>
                        {lang.dir === 'rtl' && (
                          <span
                            className={`text-[9px] px-1 py-0.2 rounded font-mono ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            RTL
                          </span>
                        )}
                      </div>
                      {lang.region && (
                        <div
                          className={`text-[10px] truncate ${
                            isSelected ? 'text-[#E4CB83]/80' : 'text-slate-400'
                          }`}
                        >
                          {lang.name} · {lang.region}
                        </div>
                      )}
                    </div>
                  </div>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-[#C5A04A]/20 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#C5A04A]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer note on auto RTL adjustment */}
          <div className="pt-2 mt-1 border-t border-slate-100 px-2.5 pb-1 flex items-center justify-between text-[10px] text-slate-400">
            <span>Instant layout & typography adaptation</span>
            <span className="text-[#C5A04A] font-mono">ISO 639-1</span>
          </div>
        </div>
      )}
    </div>
  );
};
