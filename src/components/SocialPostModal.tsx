import React, { useState } from 'react';
import { X, Check, Heart, Repeat2, MessageCircle, ExternalLink, Share2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { SocialPulsePost } from '../data/socialPulseData';
import { SmartImage } from './SmartImage';

interface SocialPostModalProps {
  post: SocialPulsePost | null;
  onClose: () => void;
  onInquire: (topic?: string) => void;
  onLikeToggle?: (postId: string) => void;
  isLiked?: boolean;
  likeCount?: number;
}

export const SocialPostModal: React.FC<SocialPostModalProps> = ({
  post,
  onClose,
  onInquire,
  onLikeToggle,
  isLiked = false,
  likeCount,
}) => {
  const [copied, setCopied] = useState(false);

  if (!post) return null;

  const currentLikes = likeCount !== undefined ? likeCount : post.stats.likes;

  const handleCopyLink = () => {
    const shareUrl = `${window.location.origin}/#social-pulse?post=${post.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      });
    }
  };

  const platformBadgeColor = {
    linkedin: 'bg-[#0A66C2] text-white',
    twitter: 'bg-[#0F1419] text-white',
    youtube: 'bg-[#FF0000] text-white',
    instagram: 'bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white',
  }[post.platform];

  const platformName = {
    linkedin: 'LinkedIn Trade Brief',
    twitter: 'X / Twitter Dispatch',
    youtube: 'YouTube Video Reel',
    instagram: 'Instagram Field Dispatch',
  }[post.platform];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E4E7EC] overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E4E7EC] bg-[#F8F7F2]">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
            <span className={`px-2.5 py-1 text-[11px] font-bold rounded-md ${platformBadgeColor}`}>
              {platformName}
            </span>
            <span className="text-xs text-[#697586]">{post.timestamp}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#697586] hover:text-[#102B52] hover:bg-slate-200 rounded-lg transition-colors cursor-pointer shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Author Block */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#102B52] text-[#E4CB83] font-bold text-sm flex items-center justify-center border-2 border-white shadow-xs">
                {post.authorAvatarText}
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-bold text-[#102B52] text-sm">
                  <span>{post.authorName}</span>
                  {post.verified && (
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#102B52] text-[#E4CB83] text-[9px] font-black" title="Verified Trade Channel">
                      ✓
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#697586]">{post.authorHandle}</div>
              </div>
            </div>

            <span className="text-xs font-semibold text-[#43845B] bg-[#43845B]/10 px-2.5 py-1 rounded-md">
              {post.topicLabel}
            </span>
          </div>

          {/* Post Headline & Body */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#102B52] leading-snug">
              {post.title}
            </h3>

            <p className="text-sm text-[#344054] leading-relaxed whitespace-pre-line">
              {post.content}
            </p>
          </div>

          {/* Hashtags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {post.hashtags.map((tag) => (
              <span key={tag} className="text-xs font-medium text-[#102B52] hover:underline cursor-pointer">
                {tag}
              </span>
            ))}
          </div>

          {/* Media Card */}
          <div className="rounded-xl overflow-hidden border border-[#E4E7EC] bg-slate-50">
            <SmartImage
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-56 sm:h-72 object-cover"
            />
            <div className="p-3 text-xs text-[#697586] bg-white border-t border-[#E4E7EC] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#43845B] shrink-0" />
              <span>{post.imageCaption}</span>
            </div>
          </div>

          {/* Agri Trade Intelligence Takeaway Box */}
          <div className="p-4 rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#102B52] uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Agribusiness & Trade Implication</span>
            </div>
            <p className="text-xs text-[#475467] leading-relaxed">
              {post.tradeImplication}
            </p>
          </div>

          {/* Engagement Metrics */}
          <div className="flex items-center justify-between pt-2 border-t border-[#E4E7EC] text-xs text-[#697586]">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onLikeToggle && onLikeToggle(post.id)}
                className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isLiked ? 'text-rose-600 font-bold' : 'hover:text-rose-600'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                <span>{currentLikes.toLocaleString()}</span>
              </button>

              <div className="flex items-center gap-1.5">
                <Repeat2 className="w-4 h-4 text-[#43845B]" />
                <span>{post.stats.reposts} Reposts</span>
              </div>

              <div className="flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-[#C5A04A]" />
                <span>{post.stats.comments} Replies</span>
              </div>
            </div>

            <div className="text-xs text-[#697586]">
              <span>{post.stats.views} Views</span>
            </div>
          </div>
        </div>

        {/* Modal Footer with Actions */}
        <div className="p-4 bg-[#F8F7F2] border-t border-[#E4E7EC] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#344054] bg-white hover:bg-slate-50 border border-[#E4E7EC] rounded-lg transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#697586]" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <a
              href={post.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#102B52] hover:text-[#43845B] transition-colors"
            >
              <span>View Source</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire(`Trade inquiry regarding: ${post.title}`);
            }}
            className="inline-flex items-center gap-2 px-4.5 py-2 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-lg shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>Inquire With Cropix Desk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
