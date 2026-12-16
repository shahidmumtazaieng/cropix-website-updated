import React from 'react';
import {
  X,
  FileText,
  Download,
  Calendar,
  Building,
  User,
  CheckCircle2,
  Share2,
  Bookmark,
  Sparkles,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

export interface BlogPost {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  categoryLabel: string;
  author: string;
  authorTitle: string;
  institution: string;
  authorEmail?: string;
  date: string;
  readTime: string;
  doi?: string;
  status: 'approved' | 'pending' | 'rejected';
  submittedAt: string;
  abstract: string;
  content: string;
  pdfFileName?: string;
  pdfFileSize?: string;
  pdfDownloadUrl?: string;
  tags: string[];
  keyFindings?: string[];
}

interface BlogArticleModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onDownloadPdf: (post: BlogPost) => void;
}

export const BlogArticleModal: React.FC<BlogArticleModalProps> = ({
  post,
  onClose,
  onDownloadPdf,
}) => {
  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
    >
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] flex flex-col relative">
        
        {/* Sticky Modal Top Bar */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#E4E7EC] flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#C5A04A]/15 text-[#916E1D] border border-[#C5A04A]/30">
              {post.categoryLabel}
            </span>
            {post.status === 'approved' ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#43845B]/15 text-[#43845B]">
                <CheckCircle2 className="w-3 h-3" />
                Peer-Reviewed & Admin Approved
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                Pending Editorial Review
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close paper"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Paper Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Metadata Header */}
          <div className="space-y-3">
            <h2 id="blog-modal-title" className="text-2xl sm:text-3xl font-extrabold text-[#102B52] leading-tight">
              {post.title}
            </h2>

            {post.subtitle && (
              <p className="text-sm sm:text-base text-[#697586] font-medium leading-relaxed">
                {post.subtitle}
              </p>
            )}

            {/* Author Attribution Card */}
            <div className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E4E7EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#102B52] text-[#E4CB83] font-bold text-sm flex items-center justify-center shrink-0">
                  {post.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#102B52]">{post.author}</div>
                  <div className="text-xs text-[#697586] flex items-center gap-1">
                    <Building className="w-3 h-3 text-[#C5A04A]" />
                    <span>{post.institution}</span>
                  </div>
                  <div className="text-[11px] text-slate-400">{post.authorTitle}</div>
                </div>
              </div>

              <div className="text-left sm:text-right text-xs text-[#697586] sm:border-l sm:border-slate-200 sm:pl-4">
                <div className="flex items-center sm:justify-end gap-1 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#C5A04A]" />
                  <span>Published {post.date}</span>
                </div>
                {post.doi && (
                  <div className="text-[10px] text-[#C5A04A] font-mono mt-0.5">
                    {post.doi}
                  </div>
                )}
                <div className="text-[11px] text-slate-400 mt-0.5">{post.readTime}</div>
              </div>
            </div>
          </div>

          {/* Attached Research PDF Download Ribbon */}
          {post.pdfFileName && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#102B52] to-[#081A33] text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md border border-[#C5A04A]/40">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white/10 text-[#E4CB83]">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>Full Academic Manuscript Attached (PDF)</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#43845B] text-white">
                      Verified Document
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-300 font-mono mt-0.5">
                    {post.pdfFileName} {post.pdfFileSize && `(${post.pdfFileSize})`}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onDownloadPdf(post)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs font-bold transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Download Research PDF</span>
              </button>
            </div>
          )}

          {/* Abstract Block */}
          <div className="p-5 rounded-2xl bg-slate-50 border-l-4 border-[#C5A04A] space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#102B52] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#C5A04A]" />
              <span>Abstract & Executive Summary</span>
            </div>
            <p className="text-xs sm:text-sm text-[#344054] leading-relaxed italic">
              {post.abstract}
            </p>
          </div>

          {/* Key Findings if present */}
          {post.keyFindings && post.keyFindings.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B52]">
                Key Research Findings & Quantitative Outcomes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {post.keyFindings.map((finding, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] flex items-start gap-2 text-xs text-[#344054]">
                    <CheckCircle2 className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                    <span>{finding}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Article Text */}
          <div className="space-y-4 text-sm text-[#344054] leading-relaxed border-t border-slate-100 pt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#102B52]">
              Methodology, Field Data & Discussion
            </h3>
            <div className="whitespace-pre-line text-xs sm:text-sm text-[#475467] leading-relaxed">
              {post.content}
            </div>
          </div>

          {/* Keywords / Tags */}
          <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-slate-100">
            <span className="text-xs font-bold text-[#102B52] mr-2">Index Keywords:</span>
            {post.tags.map((tag, idx) => (
              <span key={idx} className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600">
                #{tag}
              </span>
            ))}
          </div>

          {/* Citation & Open Access Statement */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 space-y-1">
            <div className="font-bold text-[#102B52]">Academic Citation Reference:</div>
            <div className="font-mono text-[11px] text-slate-600">
              {post.author} ({post.date.split(' ')[1] || '2026'}). "{post.title}". Cropix Open Botanical Research Hub, {post.doi || 'CRPX-2026-VOL4'}.
            </div>
            <div className="text-[10px] text-slate-400 pt-1">
              Published under Creative Commons Attribution 4.0 International (CC BY 4.0). Researchers retain copyright.
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="sticky bottom-0 bg-white/95 backdrop-blur-md px-6 py-4 border-t border-[#E4E7EC] flex items-center justify-between z-10">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#697586] hover:text-[#102B52] transition-colors cursor-pointer"
          >
            Close Monograph
          </button>

          {post.pdfFileName && (
            <button
              type="button"
              onClick={() => onDownloadPdf(post)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#102B52] hover:bg-[#081A33] text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Download Paper PDF</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
