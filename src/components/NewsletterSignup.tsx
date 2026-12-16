import React, { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, ArrowRight, Sparkles, ShieldCheck, Bell } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NewsletterSignupProps {
  onOpenLegal?: (type: 'privacy' | 'terms') => void;
}

export const NewsletterSignup: React.FC<NewsletterSignupProps> = ({ onOpenLegal }) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [subscriberCount, setSubscriberCount] = useState<number>(() => {
    try {
      const stored = localStorage.getItem('cropix_subscribers_list');
      const list = stored ? JSON.parse(stored) : [];
      return 1420 + list.length;
    } catch {
      return 1420;
    }
  });

  const topics = [
    { id: 'all', label: 'All Corporate & Trade Updates' },
    { id: 'botanicals', label: 'Botanicals & Aloe Vera' },
    { id: 'biorefinery', label: 'Biorefinery & Molded Fiber' },
    { id: 'logistics', label: 'Cargo & Ocean Freight Trends' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      setStatus('error');
      setErrorMessage('Please enter your business or personal email address.');
      return;
    }

    // Basic email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailTrimmed)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address (e.g. name@company.com).');
      return;
    }

    setStatus('loading');

    setTimeout(() => {
      try {
        const stored = localStorage.getItem('cropix_subscribers_list');
        const list = stored ? JSON.parse(stored) : [];
        
        // Prevent duplicate subscriptions
        const existing = list.find((item: { email: string }) => item.email.toLowerCase() === emailTrimmed.toLowerCase());
        
        if (!existing) {
          const newSubscriber = {
            email: emailTrimmed,
            company: company.trim() || 'Undisclosed Entity',
            topic: selectedTopic,
            subscribedAt: new Date().toISOString(),
          };
          const updatedList = [newSubscriber, ...list];
          localStorage.setItem('cropix_subscribers_list', JSON.stringify(updatedList));
          setSubscriberCount((prev) => prev + 1);
        }

        setStatus('success');
      } catch {
        setStatus('success');
      }
    }, 600);
  };

  const handleReset = () => {
    setEmail('');
    setCompany('');
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <div className="w-full pb-14 border-b border-slate-800/80">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#102B52]/90 via-[#0A2244] to-[#081A33] border border-[#C5A04A]/35 p-6 sm:p-8 lg:p-10 shadow-2xl">
        
        {/* Subtle Decorative Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A04A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#43845B]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#E4CB83] uppercase tracking-wider bg-white/5 border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Corporate Newsletter & Market Intelligence</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              {t('footer.newsletterTitle', 'Stay Ahead in Global Agriculture & Botanical Trade')}
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
              {t(
                'footer.newsletterDesc',
                'Subscribe to the Cropix International dispatch for quarterly harvest updates, high-purity botanical extract pricing, container freight forecasts, and sustainable bio-refinery breakthroughs.'
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#43845B]" />
                Strict Zero-Spam Policy
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 text-slate-300">
                <Bell className="w-4 h-4 text-[#C5A04A]" />
                Quarterly Trade Briefs
              </span>
              <span>•</span>
              <span className="text-[#E4CB83] font-semibold">
                {subscriberCount.toLocaleString()}+ Industry Leaders Subscribed
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Form or Success State */}
          <div className="lg:col-span-6">
            {status === 'success' ? (
              <div className="p-6 rounded-2xl bg-white/5 border border-[#43845B]/60 text-center space-y-3 backdrop-blur-sm animate-in fade-in zoom-in-95 duration-200">
                <div className="w-12 h-12 rounded-full bg-[#43845B]/20 text-[#85E0A3] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                
                <h4 className="text-lg font-bold text-white">
                  Subscription Confirmed!
                </h4>
                
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you for subscribing with <strong className="text-[#E4CB83]">{email}</strong>. You will receive our next quarterly corporate intelligence dispatch and commercial commodity bulletins.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs text-[#E4CB83] hover:text-white underline underline-offset-4 cursor-pointer font-medium"
                  >
                    Subscribe another email address
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                
                {/* Topic selection chips */}
                <div className="flex flex-wrap gap-1.5 pb-1">
                  {topics.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSelectedTopic(t.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                        selectedTopic === t.id
                          ? 'bg-[#C5A04A] text-[#081A33] shadow-xs'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Main Email Input with Subscribe Button */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === 'error') setStatus('idle');
                      }}
                      placeholder="Enter corporate or professional email..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C5A04A] focus:border-[#C5A04A] transition-all backdrop-blur-xs"
                      disabled={status === 'loading'}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] active:scale-[0.98] text-[#081A33] text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer whitespace-nowrap disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <>
                        <span className="w-4 h-4 border-2 border-[#081A33] border-t-transparent rounded-full animate-spin" />
                        <span>Subscribing...</span>
                      </>
                    ) : (
                      <>
                        <span>Join Updates</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

                {/* Optional Company Name Input for B2B Personalization */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or Organization (optional)"
                    className="flex-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#C5A04A]"
                    disabled={status === 'loading'}
                  />
                  <span className="text-[10px] text-slate-400 shrink-0">B2B Priority Delivery</span>
                </div>

                {/* Error message */}
                {status === 'error' && errorMessage && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400 bg-red-950/40 p-2.5 rounded-lg border border-red-800/60 animate-fadeIn">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Fine print & Privacy link */}
                <p className="text-[11px] text-slate-400 leading-normal">
                  By subscribing, you agree to receive Cropix commercial bulletins and insights. We respect your confidentiality.{' '}
                  {onOpenLegal && (
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacy')}
                      className="text-[#E4CB83] hover:underline cursor-pointer"
                    >
                      Read Privacy Policy
                    </button>
                  )}
                </p>

              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
