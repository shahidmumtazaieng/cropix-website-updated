import React, { useState } from 'react';
import {
  SOCIAL_PULSE_POSTS,
  SocialPulsePost,
  SocialPlatform,
  SocialTopic,
} from '../data/socialPulseData';
import { SocialPostModal } from './SocialPostModal';
import {
  Globe,
  RefreshCw,
  Search,
  Heart,
  Repeat2,
  MessageCircle,
  ExternalLink,
  Share2,
  Check,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Radio,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';

interface SocialPulseSectionProps {
  onOpenInquiry: (topic?: string) => void;
}

export const SocialPulseSection: React.FC<SocialPulseSectionProps> = ({ onOpenInquiry }) => {
  const { t } = useLanguage();
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform | 'all'>('all');
  const [selectedTopic, setSelectedTopic] = useState<SocialTopic>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState('Just now');
  const [activeModalPost, setActiveModalPost] = useState<SocialPulsePost | null>(null);
  
  // Likes state keyed by post ID
  const [likesState, setLikesState] = useState<Record<string, { count: number; userLiked: boolean }>>(() => {
    const initial: Record<string, { count: number; userLiked: boolean }> = {};
    SOCIAL_PULSE_POSTS.forEach((p) => {
      initial[p.id] = { count: p.stats.likes, userLiked: false };
    });
    return initial;
  });

  // Copied link toast notification state
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Field submission form state
  const [showTipForm, setShowTipForm] = useState(false);
  const [tipUrl, setTipUrl] = useState('');
  const [tipDescription, setTipDescription] = useState('');
  const [tipSubmitted, setTipSubmitted] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastRefreshed('Updated just now');
    }, 650);
  };

  const handleLikeToggle = (postId: string) => {
    setLikesState((prev) => {
      const current = prev[postId] || { count: 0, userLiked: false };
      const nextUserLiked = !current.userLiked;
      return {
        ...prev,
        [postId]: {
          count: nextUserLiked ? current.count + 1 : current.count - 1,
          userLiked: nextUserLiked,
        },
      };
    });
  };

  const handleShareClick = (e: React.MouseEvent, post: SocialPulsePost) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/#social-pulse?post=${post.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        setCopiedId(post.id);
        setTimeout(() => setCopiedId(null), 2200);
      });
    }
  };

  const handleTipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipUrl && !tipDescription) return;
    setTipSubmitted(true);
    setTimeout(() => {
      setTipUrl('');
      setTipDescription('');
      setTimeout(() => {
        setTipSubmitted(false);
        setShowTipForm(false);
      }, 2500);
    }, 1200);
  };

  // Filter posts
  const filteredPosts = SOCIAL_PULSE_POSTS.filter((post) => {
    const matchesPlatform = selectedPlatform === 'all' || post.platform === selectedPlatform;
    const matchesTopic = selectedTopic === 'all' || post.topic === selectedTopic;
    const matchesSearch =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.hashtags.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesPlatform && matchesTopic && matchesSearch;
  });

  const getPlatformIcon = (platform: SocialPlatform) => {
    switch (platform) {
      case 'linkedin':
        return (
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#0A66C2] text-white text-[10px] font-bold">
            in
          </span>
        );
      case 'twitter':
        return (
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#0F1419] text-white text-[10px] font-bold">
            𝕏
          </span>
        );
      case 'youtube':
        return (
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#FF0000] text-white text-[10px] font-bold">
            ▶
          </span>
        );
      case 'instagram':
        return (
          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-gradient-to-tr from-[#FFDC80] via-[#FD1D1D] to-[#833AB4] text-white text-[9px] font-black">
            IG
          </span>
        );
    }
  };

  const platformsList: { id: SocialPlatform | 'all'; label: string }[] = [
    { id: 'all', label: 'All Feeds' },
    { id: 'linkedin', label: 'LinkedIn' },
    { id: 'twitter', label: 'X (Twitter)' },
    { id: 'youtube', label: 'YouTube' },
    { id: 'instagram', label: 'Instagram' },
  ];

  const topicsList: { id: SocialTopic; label: string }[] = [
    { id: 'all', label: 'All Sectors' },
    { id: 'botanicals', label: 'Aloe & Botanicals' },
    { id: 'biofertilizers', label: 'Biofertilizers & Soil' },
    { id: 'biorefinery', label: 'Bio-Refinery & Fiber' },
    { id: 'logistics', label: 'Cargo & Ocean Freight' },
  ];

  return (
    <section id="social-pulse" className="py-20 bg-[#F4F2EB] border-t border-[#E4E7EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#E4E7EC]">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase">
              <span className="w-6 h-[1.5px] bg-[#C5A04A]" />
              <span>LIVE INDUSTRY RADAR · SOCIAL PULSE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#102B52] tracking-tight">
              Agri-Social Pulse & Trade Dispatches
            </h2>

            <p className="text-sm sm:text-base text-[#697586] leading-relaxed">
              Real-time harvest findings, bio-refinery pilot tests, soil microbiome data, and container freight trends curated directly from global agronomy networks, official Cropix field desks, and academic partners.
            </p>
          </div>

          {/* Live Indicator & Controls */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E4E7EC] shadow-2xs text-xs text-[#344054]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-semibold text-[#102B52]">LIVE STREAM</span>
              <span className="text-slate-300">·</span>
              <span className="text-[#697586] text-[11px]">{lastRefreshed}</span>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-[#E4E7EC] hover:border-[#C5A04A]/60 text-xs font-semibold text-[#102B52] shadow-2xs transition-all cursor-pointer disabled:opacity-50"
              title="Refresh social media feed cards"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#C5A04A] ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sync Feed</span>
            </button>

            <button
              type="button"
              onClick={() => setShowTipForm(!showTipForm)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#102B52] hover:bg-[#081A33] text-white text-xs font-semibold shadow-2xs transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 text-[#E4CB83]" />
              <span>Submit Tip</span>
            </button>
          </div>
        </div>

        {/* Optional Tip Submission Drawer */}
        {showTipForm && (
          <div className="mb-8 p-5 bg-white rounded-2xl border border-[#C5A04A]/40 shadow-sm animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E7EC]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A04A]" />
                <h3 className="text-sm font-bold text-[#102B52]">
                  Submit Field Update or Agricultural Social Link
                </h3>
              </div>
              <span className="text-xs text-[#697586]">Reviewed by Cropix Agronomy Desk</span>
            </div>

            {tipSubmitted ? (
              <div className="py-6 flex flex-col items-center justify-center text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 animate-in zoom-in-50" />
                <p className="text-sm font-bold text-[#102B52]">Update Received</p>
                <p className="text-xs text-[#697586] max-w-md">
                  Thank you. Our agronomy team has queued this post for verification and inclusion in the live industry radar.
                </p>
              </div>
            ) : (
              <form onSubmit={handleTipSubmit} className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-5">
                  <label className="block text-xs font-bold text-[#344054] mb-1">
                    Post or Video URL (LinkedIn, X, YouTube, Instagram)
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://..."
                    value={tipUrl}
                    onChange={(e) => setTipUrl(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#F8F7F2] border border-[#E4E7EC] rounded-lg focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>

                <div className="md:col-span-5">
                  <label className="block text-xs font-bold text-[#344054] mb-1">
                    Context or Field Note
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Verified organic harvest trial data in Sindh..."
                    value={tipDescription}
                    onChange={(e) => setTipDescription(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#F8F7F2] border border-[#E4E7EC] rounded-lg focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>

                <div className="md:col-span-2 flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 px-4 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-lg shadow-sm transition-all cursor-pointer"
                  >
                    Send to Desk
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Filter Controls Bar (Zero-pill compliant tabs & search) */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 min-w-0">
          
          {/* Platform Segmented Tabs */}
          <div className="flex items-center gap-1 p-1 bg-white border border-[#E4E7EC] rounded-xl overflow-x-auto max-w-full min-w-0 shrink-0 shadow-2xs">
            {platformsList.map((platform) => (
              <button
                key={platform.id}
                type="button"
                onClick={() => setSelectedPlatform(platform.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedPlatform === platform.id
                    ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                    : 'text-[#475467] hover:text-[#102B52] hover:bg-[#F8F7F2]'
                }`}
              >
                {platform.label}
              </button>
            ))}
          </div>

          {/* Sector Topics & In-Feed Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-0">
            {/* Sector Selector */}
            <div className="flex items-center gap-1 p-1 bg-white border border-[#E4E7EC] rounded-xl overflow-x-auto max-w-full min-w-0 shadow-2xs">
              {topicsList.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedTopic === topic.id
                      ? 'bg-[#43845B] text-white shadow-xs font-semibold'
                      : 'text-[#475467] hover:text-[#102B52] hover:bg-[#F8F7F2]'
                  }`}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            {/* Keyword Search */}
            <div className="relative w-full sm:w-56 shrink-0">
              <Search className="w-3.5 h-3.5 text-[#697586] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search live feed..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-[#E4E7EC] rounded-xl focus:outline-none focus:border-[#C5A04A] text-[#102B52] placeholder:text-[#98A2B3] shadow-2xs"
              />
            </div>
          </div>
        </div>

        {/* Feed Cards Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#E4E7EC] p-8 space-y-3">
            <Radio className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-[#102B52]">No Social Dispatches Found</h3>
            <p className="text-xs text-[#697586] max-w-sm mx-auto">
              No matching live posts for the selected filters. Try clearing your search or switching platforms.
            </p>
            <button
              onClick={() => {
                setSelectedPlatform('all');
                setSelectedTopic('all');
                setSearchQuery('');
              }}
              className="mt-2 px-4 py-2 text-xs font-bold text-[#102B52] bg-[#F8F7F2] hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => {
              const postLike = likesState[post.id] || { count: post.stats.likes, userLiked: false };

              return (
                <article
                  key={post.id}
                  onClick={() => setActiveModalPost(post)}
                  className="min-w-0 bg-white rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A]/60 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group"
                >
                  {/* Card Header */}
                  <div className="p-4 sm:p-5 pb-3 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-[#102B52] text-[#E4CB83] font-extrabold text-xs flex items-center justify-center shrink-0 border border-slate-100 shadow-2xs group-hover:scale-105 transition-transform">
                          {post.authorAvatarText}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 font-bold text-[#102B52] text-xs leading-snug truncate">
                            <span className="truncate">{post.authorName}</span>
                            {post.verified && (
                              <span className="shrink-0 inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#102B52] text-[#E4CB83] text-[8px] font-black" title="Verified Trade Channel">
                                ✓
                              </span>
                            )}
                          </div>
                          {/* Zero-Pill Typography Metadata: author handle, separator, timestamp */}
                          <div className="flex items-center gap-1.5 text-[11px] text-[#697586]">
                            <span className="truncate">{post.authorHandle}</span>
                            <span aria-hidden="true">·</span>
                            <span className="shrink-0">{post.timestamp}</span>
                          </div>
                        </div>
                      </div>

                      {/* Social Platform Icon */}
                      <div className="shrink-0" title={`Published on ${post.platform}`}>
                        {getPlatformIcon(post.platform)}
                      </div>
                    </div>

                    {/* Post Title & Text */}
                    <h3 className="text-sm font-bold text-[#102B52] group-hover:text-[#C5A04A] transition-colors leading-snug line-clamp-2 mb-2">
                      {post.title}
                    </h3>

                    <p className="text-xs text-[#475467] leading-relaxed line-clamp-3 mb-3">
                      {post.content}
                    </p>

                    {/* Zero-Pill Topic & Hashtags */}
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#102B52]">
                      <span className="text-[#43845B] font-bold">{post.topicLabel}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-[#697586] font-mono">{post.hashtags[0]}</span>
                    </div>
                  </div>

                  {/* Card Media Preview */}
                  <div className="relative px-4 sm:px-5 pb-3">
                    <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100 border border-[#E4E7EC]">
                      <SmartImage
                        src={post.imageUrl}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none" />
                      <div className="absolute bottom-2 left-2 right-2 text-[10px] text-white font-medium truncate">
                        {post.imageCaption}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Metrics & Actions */}
                  <div className="px-5 py-3 bg-[#F8F7F2]/60 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#697586]">
                    <div className="flex items-center gap-4">
                      {/* Interactive Heart */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLikeToggle(post.id);
                        }}
                        className={`flex items-center gap-1 transition-colors cursor-pointer ${
                          postLike.userLiked ? 'text-rose-600 font-bold' : 'hover:text-rose-600'
                        }`}
                        title="Approve / Like update"
                      >
                        <Heart className={`w-3.5 h-3.5 ${postLike.userLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                        <span>{postLike.count}</span>
                      </button>

                      {/* Reposts */}
                      <div className="flex items-center gap-1" title="Industry reposts">
                        <Repeat2 className="w-3.5 h-3.5 text-[#43845B]" />
                        <span>{post.stats.reposts}</span>
                      </div>

                      {/* Comments */}
                      <div className="flex items-center gap-1" title="Comments and discussions">
                        <MessageCircle className="w-3.5 h-3.5 text-[#C5A04A]" />
                        <span>{post.stats.comments}</span>
                      </div>
                    </div>

                    {/* Share / Copy Link Button */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => handleShareClick(e, post)}
                        className="p-1 text-[#697586] hover:text-[#102B52] transition-colors cursor-pointer"
                        title="Copy direct post link"
                      >
                        {copiedId === post.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Share2 className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <span className="text-[11px] font-bold text-[#C5A04A] group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Commercial Alliances Banner */}
        <div className="mt-12 p-6 sm:p-8 bg-[#102B52] text-white rounded-2xl shadow-lg border border-[#C5A04A]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider">
              <TrendingUp className="w-4 h-4 text-[#C5A04A]" />
              <span>Direct Commercial Agricultural Offtake</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Need Verified Harvest Lots or High-Purity Botanical Extracts?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Connect directly with our export intelligence team in Lahore for container scheduling, COA batch analysis, and customized OEM bio-refinery supply agreements.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={() => onOpenInquiry('Social Pulse Trade Offtake')}
              className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] cursor-pointer text-center"
            >
              Inquire on Live Batches
            </button>
            <a
              href="https://www.cropixnews.cropixintel.com"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-5 py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-colors text-center inline-flex items-center justify-center gap-1.5"
            >
              <span>Full News Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>

      {/* Social Post Detail Modal */}
      <SocialPostModal
        post={activeModalPost}
        onClose={() => setActiveModalPost(null)}
        onInquire={onOpenInquiry}
        onLikeToggle={handleLikeToggle}
        isLiked={activeModalPost ? likesState[activeModalPost.id]?.userLiked : false}
        likeCount={activeModalPost ? likesState[activeModalPost.id]?.count : undefined}
      />
    </section>
  );
};
