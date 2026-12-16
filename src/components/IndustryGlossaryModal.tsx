import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  BookOpen,
  Search,
  ArrowRight,
  Sparkles,
  Check,
  Share2,
  Copy,
  ExternalLink,
  Layers,
  FlaskConical,
  Sprout,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import {
  INDUSTRY_GLOSSARY_TERMS,
  GLOSSARY_CATEGORIES,
  GlossaryTerm,
  GlossaryCategory,
} from '../data/industryGlossaryData';

interface IndustryGlossaryModalProps {
  isOpen: boolean;
  initialTermId?: string | null;
  onClose: () => void;
  onInquire: (topic?: string) => void;
}

export const IndustryGlossaryModal: React.FC<IndustryGlossaryModalProps> = ({
  isOpen,
  initialTermId,
  onClose,
  onInquire,
}) => {
  const [selectedTermId, setSelectedTermId] = useState<string>(
    initialTermId || INDUSTRY_GLOSSARY_TERMS[0].id
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Sync initialTermId when modal opens
  useEffect(() => {
    if (initialTermId) {
      setSelectedTermId(initialTermId);
      // find term category
      const term = INDUSTRY_GLOSSARY_TERMS.find((t) => t.id === initialTermId);
      if (term) {
        setSelectedCategory('all');
      }
    }
  }, [initialTermId, isOpen]);

  // Filtered list of terms for the directory
  const filteredTerms = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return INDUSTRY_GLOSSARY_TERMS.filter((term) => {
      const matchesCategory =
        selectedCategory === 'all' || term.category === selectedCategory;
      const matchesQuery =
        !q ||
        term.term.toLowerCase().includes(q) ||
        (term.scientificOrTradeName && term.scientificOrTradeName.toLowerCase().includes(q)) ||
        term.shortDefinition.toLowerCase().includes(q) ||
        term.associatedCropsOrMaterials.some((m) => m.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const activeTerm = useMemo(() => {
    return (
      INDUSTRY_GLOSSARY_TERMS.find((t) => t.id === selectedTermId) ||
      filteredTerms[0] ||
      INDUSTRY_GLOSSARY_TERMS[0]
    );
  }, [selectedTermId, filteredTerms]);

  if (!isOpen) return null;

  const handleCopyDefinition = () => {
    const text = `CROPIX INDUSTRY GLOSSARY: ${activeTerm.term} (${activeTerm.scientificOrTradeName || ''})\n${activeTerm.shortDefinition}\n\nTechnical Mechanism:\n${activeTerm.detailedExplanation}\n\nCommercial Significance:\n${activeTerm.commercialSignificance}\n\nSource: Cropix International (SMC Pvt.) Ltd. | www.cropixintel.com`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      });
    }
  };

  const getCategoryIcon = (category: GlossaryCategory) => {
    switch (category) {
      case 'botanicals':
        return <FlaskConical className="w-3.5 h-3.5 text-[#C5A04A]" />;
      case 'biorefinery':
        return <Layers className="w-3.5 h-3.5 text-[#102B52]" />;
      case 'agronomy':
        return <Sprout className="w-3.5 h-3.5 text-[#43845B]" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Industry Glossary"
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#E4E7EC] overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-[#E4E7EC] bg-[#102B52] text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 text-[#E4CB83] flex items-center justify-center shrink-0 border border-white/10">
              <BookOpen className="w-5 h-5 text-[#C5A04A]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Industry & Botanical Glossary
                </h2>
                <span className="hidden sm:inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-[#C5A04A] text-[#081A33] uppercase">
                  Technical Reference
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Authoritative chemical, agronomic, and bio-refinery definitions for commercial procurement.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Close glossary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Main Content: Split Sidebar & Detail View */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#E4E7EC]">
          
          {/* Left Column: Search & Term Directory (5 cols) */}
          <div className="md:col-span-5 p-4 sm:p-5 flex flex-col bg-[#F8F7F2]/60 overflow-hidden">
            
            {/* Search Input */}
            <div className="relative mb-3 shrink-0">
              <Search className="w-3.5 h-3.5 text-[#697586] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search technical terms..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E4E7EC] rounded-xl focus:outline-none focus:border-[#C5A04A] text-[#102B52] shadow-2xs"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-2 shrink-0 no-scrollbar">
              {GLOSSARY_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                      : 'bg-white text-slate-600 border border-[#E4E7EC] hover:bg-slate-100'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Terms List Scrollable Area */}
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 pt-1 mt-1 max-h-[220px] md:max-h-[500px]">
              {filteredTerms.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#697586]">
                  No matching terms found.
                </div>
              ) : (
                filteredTerms.map((term) => {
                  const isSelected = activeTerm.id === term.id;
                  return (
                    <button
                      key={term.id}
                      type="button"
                      onClick={() => setSelectedTermId(term.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer flex flex-col gap-1 border ${
                        isSelected
                          ? 'bg-white border-[#C5A04A] shadow-xs'
                          : 'bg-white/80 hover:bg-white border-[#E4E7EC] hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold truncate ${isSelected ? 'text-[#102B52]' : 'text-slate-800'}`}>
                          {term.term}
                        </span>
                        <div className="shrink-0">{getCategoryIcon(term.category)}</div>
                      </div>
                      <span className="text-[11px] text-slate-500 line-clamp-1">
                        {term.shortDefinition}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Active Term Deep Monograph (7 cols) */}
          <div className="md:col-span-7 p-6 sm:p-7 overflow-y-auto space-y-6 bg-white max-h-[460px] md:max-h-[580px]">
            
            {/* Header: Title & Scientific Name */}
            <div className="space-y-1.5 pb-4 border-b border-[#E4E7EC]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#43845B]">
                {getCategoryIcon(activeTerm.category)}
                <span>{activeTerm.categoryLabel}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#102B52] tracking-tight">
                {activeTerm.term}
              </h3>
              {activeTerm.scientificOrTradeName && (
                <div className="text-xs font-mono text-[#697586]">
                  {activeTerm.scientificOrTradeName}
                </div>
              )}
            </div>

            {/* Quick Definition Callout */}
            <div className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E4E7EC] text-xs sm:text-sm text-[#102B52] font-medium leading-relaxed">
              {activeTerm.shortDefinition}
            </div>

            {/* Technical Mechanism */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#102B52] uppercase tracking-wider flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5 text-[#C5A04A]" />
                <span>Chemical & Industrial Mechanism</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {activeTerm.detailedExplanation}
              </p>
            </div>

            {/* Commercial & Regulatory Significance */}
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/60 space-y-1.5">
              <div className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>Commercial & Regulatory Significance</span>
              </div>
              <p className="text-xs text-amber-950/80 leading-relaxed">
                {activeTerm.commercialSignificance}
              </p>
            </div>

            {/* Associated Crops & Materials */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                Associated Botanical Crops & Materials
              </div>
              <div className="flex flex-wrap gap-2">
                {activeTerm.associatedCropsOrMaterials.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-[#102B52] bg-[#F8F7F2] border border-[#E4E7EC]"
                  >
                    <Tag className="w-3 h-3 text-[#C5A04A]" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Related Terms Cross-Linking */}
            {activeTerm.relatedTerms && activeTerm.relatedTerms.length > 0 && (
              <div className="pt-2 border-t border-[#E4E7EC] space-y-2">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Related Technical Terms
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeTerm.relatedTerms.map((rId) => {
                    const rTerm = INDUSTRY_GLOSSARY_TERMS.find((t) => t.id === rId);
                    if (!rTerm) return null;
                    return (
                      <button
                        key={rId}
                        type="button"
                        onClick={() => setSelectedTermId(rId)}
                        className="inline-flex items-center gap-1 px-3 py-1 text-xs font-bold text-[#102B52] bg-slate-100 hover:bg-[#C5A04A]/20 hover:text-[#081A33] rounded-lg transition-colors cursor-pointer"
                      >
                        <span>{rTerm.term}</span>
                        <ArrowRight className="w-3 h-3 text-[#C5A04A]" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Modal Bottom Action Bar */}
        <div className="p-4 bg-[#F8F7F2] border-t border-[#E4E7EC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyDefinition}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#344054] bg-white hover:bg-slate-50 border border-[#E4E7EC] rounded-xl transition-colors cursor-pointer shadow-2xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Definition Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Technical Summary</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(`Technical specification inquiry regarding: ${activeTerm.term}`);
              }}
              className="inline-flex items-center gap-2 px-4.5 py-2 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] active:scale-[0.98] rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <span>Consult with Agronomy Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
