import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, Leaf, Package, Sprout, Recycle, Newspaper, ArrowRight, CornerDownLeft, Sparkles, Filter, Award, HelpCircle, BookOpen, Radio, Compass } from 'lucide-react';
import { getSearchIndex, SearchIndexItem, SearchResultType } from '../data/searchIndex';
import { SmartImage } from './SmartImage';

interface SearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
  onSelectResult: (item: SearchIndexItem) => void;
}

type FilterCategory = 'all' | 'botanical' | 'solutions' | 'news';

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  initialQuery = '',
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Load search index
  const allItems = useMemo(() => getSearchIndex(), []);

  // Update query when initialQuery changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
      setSelectedIndex(0);
      // Autofocus input
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 50);
    }
  }, [isOpen, initialQuery]);

  // Filter items based on query and activeCategory
  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    return allItems.filter((item) => {
      // Category filter
      if (activeCategory === 'botanical' && item.type !== 'botanical') return false;
      if (activeCategory === 'news' && item.type !== 'news') return false;
      if (
        activeCategory === 'solutions' &&
        item.type !== 'product' &&
        item.type !== 'agriculture' &&
        item.type !== 'biorefinery'
      ) {
        return false;
      }

      if (!trimmed) return true;

      // Text search matching
      const inTitle = item.title.toLowerCase().includes(trimmed);
      const inSubtitle = item.subtitle.toLowerCase().includes(trimmed);
      const inCategory = item.category.toLowerCase().includes(trimmed);
      const inDescription = item.description.toLowerCase().includes(trimmed);
      const inTags = item.tags.some((t) => t.toLowerCase().includes(trimmed));

      return inTitle || inSubtitle || inCategory || inDescription || inTags;
    });
  }, [allItems, query, activeCategory]);

  // Keep selected index within bounds
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredItems.length, activeCategory]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filteredItems.length > 0 ? (prev + 1) % filteredItems.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length > 0 ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
        );
      } else if (e.key === 'Enter') {
        if (filteredItems.length > 0 && filteredItems[selectedIndex]) {
          e.preventDefault();
          onSelectResult(filteredItems[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose, onSelectResult]);

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector(`[data-index="${selectedIndex}"]`);
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  const quickPillSearches = [
    { label: 'Aloe Vera', category: 'botanical' },
    { label: 'Stevia', category: 'botanical' },
    { label: 'Biofertilizers', category: 'solutions' },
    { label: 'Stainless Dispensers', category: 'solutions' },
    { label: 'Neem Oil', category: 'botanical' },
    { label: 'Molded Fiber Crockery', category: 'solutions' },
    { label: 'Ocean Freight Corridors', category: 'news' },
    { label: 'EU Green Claims', category: 'news' },
  ];

  const getTypeBadge = (type: SearchResultType) => {
    switch (type) {
      case 'botanical':
        return {
          icon: Leaf,
          label: 'Botanical Resource',
          color: 'text-[#43845B] bg-[#43845B]/10 border-[#43845B]/20',
        };
      case 'product':
        return {
          icon: Package,
          label: 'Finished Product',
          color: 'text-[#102B52] bg-[#102B52]/10 border-[#102B52]/20',
        };
      case 'agriculture':
        return {
          icon: Sprout,
          label: 'Agricultural Solution',
          color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        };
      case 'biorefinery':
        return {
          icon: Recycle,
          label: 'Bio-Refinery & Circular',
          color: 'text-amber-700 bg-amber-50 border-amber-200',
        };
      case 'news':
        return {
          icon: Newspaper,
          label: 'News & Intelligence',
          color: 'text-[#C5A04A] bg-[#C5A04A]/15 border-[#C5A04A]/30',
        };
      case 'testimonial':
        return {
          icon: Award,
          label: 'Partner Review',
          color: 'text-indigo-700 bg-indigo-50 border-indigo-200',
        };
      case 'faq':
        return {
          icon: HelpCircle,
          label: 'FAQ Answer',
          color: 'text-teal-800 bg-teal-50 border-teal-200',
        };
      case 'blog':
        return {
          icon: BookOpen,
          label: 'Research Monograph',
          color: 'text-emerald-800 bg-emerald-50 border-emerald-200',
        };
      case 'social':
        return {
          icon: Radio,
          label: 'Agri-Social Radar',
          color: 'text-sky-800 bg-sky-50 border-sky-200',
        };
      case 'roadmap':
        return {
          icon: Compass,
          label: 'Strategic Roadmap',
          color: 'text-amber-800 bg-amber-50 border-amber-200',
        };
    }
  };

  const highlightMatches = (text: string, queryStr: string) => {
    if (!queryStr.trim()) return text;
    const regex = new RegExp(`(${queryStr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      part.toLowerCase() === queryStr.toLowerCase() ? (
        <span key={i} className="bg-[#C5A04A]/30 text-[#102B52] font-semibold rounded-xs px-0.5">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 md:p-10 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Search Cropix Catalog"
    >
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Main Palette Window */}
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#E4E7EC] overflow-hidden flex flex-col max-h-[85vh] mt-4 sm:mt-8 z-10">
        
        {/* Search Header Bar */}
        <div className="p-3.5 sm:p-4.5 border-b border-[#E4E7EC] flex items-center gap-3 bg-[#F8F7F2]/60">
          <Search className="w-5 h-5 text-[#C5A04A] shrink-0 ml-1" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search botanicals, finished products, agricultural solutions, or company news..."
            className="w-full bg-transparent text-sm sm:text-base font-medium text-[#102B52] placeholder-[#697586] focus:outline-none"
            aria-label="Search query"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1 text-[#697586] hover:text-[#102B52] rounded-md transition-colors cursor-pointer"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 text-[11px] font-semibold text-[#697586] bg-white border border-[#E4E7EC] rounded-md shadow-2xs">
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="sm:hidden p-1.5 text-[#697586] hover:text-[#102B52] rounded-lg"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Categories Bar */}
        <div className="px-4 py-2.5 bg-white border-b border-[#E4E7EC] flex items-center gap-2 overflow-x-auto scrollbar-none text-xs">
          <div className="flex items-center gap-1 text-[#697586] font-semibold uppercase tracking-wider text-[10px] mr-1 shrink-0">
            <Filter className="w-3 h-3" />
            <span>Category:</span>
          </div>

          <button
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                : 'bg-[#F8F7F2] text-[#697586] hover:text-[#102B52]'
            }`}
          >
            All Results ({allItems.length})
          </button>

          <button
            onClick={() => setActiveCategory('botanical')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
              activeCategory === 'botanical'
                ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                : 'bg-[#F8F7F2] text-[#697586] hover:text-[#102B52]'
            }`}
          >
            Botanicals (7)
          </button>

          <button
            onClick={() => setActiveCategory('solutions')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
              activeCategory === 'solutions'
                ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                : 'bg-[#F8F7F2] text-[#697586] hover:text-[#102B52]'
            }`}
          >
            Products & Solutions (15)
          </button>

          <button
            onClick={() => setActiveCategory('news')}
            className={`px-3 py-1 rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
              activeCategory === 'news'
                ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                : 'bg-[#F8F7F2] text-[#697586] hover:text-[#102B52]'
            }`}
          >
            Company News & Trade (6)
          </button>
        </div>

        {/* Quick suggestions when query is empty */}
        {!query.trim() && (
          <div className="px-4 sm:px-6 py-3 bg-[#F8F7F2]/40 border-b border-[#E4E7EC] flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-semibold text-[#697586] flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
              Popular Searches:
            </span>
            {quickPillSearches.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setQuery(item.label);
                  inputRef.current?.focus();
                }}
                className="text-xs font-medium text-[#344054] hover:text-[#102B52] bg-white hover:bg-slate-50 border border-[#E4E7EC] px-2.5 py-1 rounded-md transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        {/* Results List */}
        <div ref={listRef} className="flex-1 overflow-y-auto p-2 sm:p-3 divide-y divide-[#E4E7EC]/40 space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, index) => {
              const badge = getTypeBadge(item.type);
              const Icon = badge.icon;
              const isSelected = index === selectedIndex;

              return (
                <div
                  key={item.id}
                  data-index={index}
                  onClick={() => onSelectResult(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`p-3 sm:p-3.5 rounded-xl transition-all cursor-pointer flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-[#F8F7F2] border border-[#C5A04A]/60 shadow-xs'
                      : 'hover:bg-[#F8F7F2]/60 border border-transparent'
                  }`}
                >
                  {/* Thumbnail or Icon */}
                  <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-slate-100 border border-[#E4E7EC] flex items-center justify-center relative">
                    {item.image ? (
                      <SmartImage
                        src={item.image}
                        alt={item.title}
                        studioFraming={true}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <Icon className="w-5 h-5 text-[#102B52]" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10.5px] font-semibold rounded-md border ${badge.color}`}>
                        <Icon className="w-3 h-3" />
                        {badge.label}
                      </span>
                      <span className="text-[11px] text-[#697586] font-medium truncate">
                        {item.subtitle}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-bold text-[#102B52] leading-snug">
                      {highlightMatches(item.title, query)}
                    </h4>

                    <p className="text-xs text-[#697586] line-clamp-2 mt-1 leading-relaxed">
                      {highlightMatches(item.description, query)}
                    </p>
                  </div>

                  {/* Action Indicator */}
                  <div className="shrink-0 hidden sm:flex items-center text-xs font-semibold text-[#C5A04A] gap-1 self-center pl-2">
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#102B52] bg-white border border-[#E4E7EC] px-2 py-0.5 rounded-md shadow-2xs mr-1">
                        Select <CornerDownLeft className="w-3 h-3" />
                      </span>
                    )}
                    <ArrowRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-0.5' : 'opacity-40'}`} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-12 px-4 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F8F7F2] border border-[#E4E7EC] flex items-center justify-center mx-auto text-[#697586]">
                <Search className="w-6 h-6 text-[#697586]" />
              </div>
              <h4 className="text-base font-bold text-[#102B52]">No results found for &ldquo;{query}&rdquo;</h4>
              <p className="text-xs sm:text-sm text-[#697586] max-w-md mx-auto">
                We couldn&apos;t find matching botanical products, agricultural solutions, or news articles. Try a broader search term like &ldquo;Aloe&rdquo;, &ldquo;Stevia&rdquo;, &ldquo;Biofertilizer&rdquo;, or &ldquo;Cargo&rdquo;.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setQuery('');
                    setActiveCategory('all');
                  }}
                  className="px-4 py-2 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-lg transition-colors cursor-pointer"
                >
                  Reset Search Filter
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Bar */}
        <div className="p-3 bg-[#F8F7F2] border-t border-[#E4E7EC] flex items-center justify-between text-[11px] text-[#697586]">
          <div className="hidden sm:flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-[#E4E7EC] rounded text-[10px] font-mono">↑</kbd>
              <kbd className="px-1.5 py-0.5 bg-white border border-[#E4E7EC] rounded text-[10px] font-mono">↓</kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-[#E4E7EC] rounded text-[10px] font-mono">↵</kbd>
              Open
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white border border-[#E4E7EC] rounded text-[10px] font-mono">ESC</kbd>
              Close
            </span>
          </div>

          <div className="text-right ml-auto">
            Showing <span className="font-bold text-[#102B52]">{filteredItems.length}</span> verified catalog entries
          </div>
        </div>

      </div>
    </div>
  );
};
