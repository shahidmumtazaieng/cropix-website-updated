import React from 'react';
import { NewsArticle } from './CropixNews';
import { X, TrendingUp, Calendar, Globe, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface NewsArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

export const NewsArticleModal: React.FC<NewsArticleModalProps> = ({
  article,
  onClose,
  onInquire,
}) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] p-4 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 rounded-lg transition-colors cursor-pointer"
          aria-label="Close article modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Clean unboxed metadata with bullet separators */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#697586] mb-3">
          <span className="font-bold text-[#C5A04A] uppercase tracking-wider">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#697586]" />
            {article.date}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#697586]" />
            {article.readTime}
          </span>
        </div>

        <h3 id="article-modal-title" className="text-2xl sm:text-3xl font-extrabold text-[#102B52] mb-3 leading-snug">
          {article.title}
        </h3>

        <div className="text-xs text-[#697586] mb-5 pb-3 border-b border-[#E4E7EC] flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-[#C5A04A]" />
          <span>Source & Intelligence Reference:</span>
          <span className="font-semibold text-[#344054]">{article.source}</span>
        </div>

        {article.image && (
          <div className="h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 bg-slate-100 border border-[#E4E7EC]">
            <SmartImage
              src={article.image}
              alt={article.title}
              studioFraming={true}
              className="w-full h-full object-cover object-center"
            />
          </div>
        )}

        <div className="space-y-4 text-sm text-[#344054] leading-relaxed mb-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
              Market Intelligence Summary
            </h4>
            <p className="text-[#344054] leading-relaxed">{article.summary}</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F7F2] border border-[#C5A04A]/40 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C5A04A] uppercase tracking-wider">
              <TrendingUp className="w-4 h-4 text-[#C5A04A]" />
              <span>Cropix Strategic Commercial Assessment</span>
            </div>
            <p className="text-xs sm:text-sm text-[#102B52] font-medium leading-relaxed">
              {article.commercialOpportunity}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#697586] flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#C5A04A]" />
              Dedicated Intelligence Desk:
            </span>
            <a
              href="https://www.cropixnews.cropixintel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#102B52] hover:text-[#C5A04A] font-bold inline-flex items-center gap-1 transition-colors"
            >
              <span>www.cropixnews.cropixintel.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-xs text-[#697586] italic">
            * Cropix Intelligence monitors global trade flows and regulatory shifts to structure contract agricultural and bio-refinery export partnerships.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#E4E7EC]">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold text-[#697586] hover:text-[#102B52] transition-colors cursor-pointer"
          >
            Close Article
          </button>
          <button
            onClick={() => {
              const topic = `Trade Inquiry regarding: ${article.title}`;
              onClose();
              onInquire(topic);
            }}
            className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <span>Discuss Related Business Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
