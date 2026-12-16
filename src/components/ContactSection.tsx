import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, MessageSquare, Send, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { CropixLogo } from './CropixLogo';

export const ContactSection: React.FC = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'General Inquiries',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!contactForm.name.trim()) errs.name = 'Name is required.';
    if (!contactForm.email.trim() || !contactForm.email.includes('@')) {
      errs.email = 'Valid corporate email required.';
    }
    if (!contactForm.message.trim()) errs.message = 'Please provide details on your inquiry.';
    return errs;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSent(true);
      console.log('Contact inquiry received:', contactForm);
    }, 700);
  };

  return (
    <section id="contact" className="py-24 bg-[#081A33] text-white relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#102B52] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#43845B]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#E4CB83] uppercase mb-2">
            <Mail className="w-4 h-4 text-[#C5A04A]" />
            <span>Corporate Head Office & Global Desk</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Let's Create the <span className="text-[#C5A04A]">Next Opportunity.</span>
          </h2>

          <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Contact Cropix International to discuss product requirements, distribution rights, business partnerships,
            agricultural solutions, or sustainable manufacturing opportunities.
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Official Corporate Details */}
          <div className="lg:col-span-5 space-y-8 min-w-0">
            <div className="p-5 sm:p-8 rounded-2xl bg-[#102B52]/60 border border-[#C5A04A]/30 backdrop-blur-md space-y-6">
              
              <CropixLogo variant="dark" size="md" />

              <div className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-700">
                Cropix connects botanical biodiversity, responsible FMCG production, circular bio-refinery systems, and next-generation agronomy.
              </div>

              {/* Verified Contact Details with Direct Actions */}
              <div className="space-y-4 pt-2">
                {/* Primary Corporate Inquiries Email */}
                <a
                  href="mailto:info@cropixintel.com"
                  className="flex items-start gap-3 text-slate-200 hover:text-[#E4CB83] transition-colors group min-w-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#081A33] border border-[#C5A04A]/30 flex items-center justify-center shrink-0 group-hover:border-[#C5A04A]">
                    <Mail className="w-4 h-4 text-[#C5A04A]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E4CB83]">Primary Corporate Email</div>
                    <div className="text-sm font-medium font-mono text-white break-all sm:break-normal">info@cropixintel.com</div>
                  </div>
                </a>

                {/* Secondary Desk Email */}
                <a
                  href="mailto:cropixinternational@gmail.com"
                  className="flex items-start gap-3 text-slate-200 hover:text-[#E4CB83] transition-colors group min-w-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#081A33] border border-[#C5A04A]/30 flex items-center justify-center shrink-0 group-hover:border-[#C5A04A]">
                    <Mail className="w-4 h-4 text-[#C5A04A]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Direct Desk Email</div>
                    <div className="text-sm font-medium font-mono break-all sm:break-normal">cropixinternational@gmail.com</div>
                  </div>
                </a>

                <a
                  href="https://wa.me/923008359672"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-slate-200 hover:text-emerald-300 transition-colors group min-w-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#081A33] border border-[#C5A04A]/30 flex items-center justify-center shrink-0 group-hover:border-emerald-400">
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">WhatsApp & Direct Phone</div>
                    <div className="text-sm font-medium">+92 300 8359672</div>
                  </div>
                </a>

                <a
                  href="https://cropixintel.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 text-slate-200 hover:text-[#E4CB83] transition-colors group min-w-0"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#081A33] border border-[#C5A04A]/30 flex items-center justify-center shrink-0 group-hover:border-[#C5A04A]">
                    <Globe className="w-4 h-4 text-[#C5A04A]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Web Portal</div>
                    <div className="text-sm font-medium break-all sm:break-normal">https://cropixintel.com</div>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-slate-200 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#081A33] border border-[#C5A04A]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#C5A04A]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Corporate Address</div>
                    <div className="text-sm font-medium leading-relaxed">
                      12 A Noon Avenue, New Muslim Town, Canal Road, Lahore, Pakistan.
                    </div>
                  </div>
                </div>
              </div>

              {/* Working Hours & SLA */}
              <div className="pt-4 border-t border-slate-700/60 flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-[#E4CB83] shrink-0" />
                <span>Office Hours: Mon–Sat, 09:00–18:00 PKT (UTC+5)</span>
              </div>

            </div>
          </div>

          {/* Right Column: Direct Inquiries Form */}
          <div className="lg:col-span-7 min-w-0">
            <div className="p-5 sm:p-10 rounded-2xl bg-[#102B52]/50 border border-slate-700/80 backdrop-blur-md shadow-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Send a Message to Cropix
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-6">
                Fill out the form below and our international relations team will connect with you promptly.
              </p>

              {sent ? (
                <div className="p-6 rounded-xl bg-[#081A33] border border-emerald-400/60 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-bold text-white">Inquiry Received</h4>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Thank you. We have registered your message and will respond to <span className="text-[#E4CB83]">{contactForm.email}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false);
                      setContactForm({ name: '', email: '', phone: '', inquiryType: 'General Inquiries', message: '' });
                    }}
                    className="text-xs font-bold text-[#C5A04A] hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSend} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name *</label>
                      <input
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="John Doe"
                        className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-[#081A33] border ${
                          errors.name ? 'border-red-400' : 'border-slate-700'
                        } text-white placeholder-slate-500 focus:outline-none focus:border-[#C5A04A]`}
                      />
                      {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Business Email *</label>
                      <input
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="john@organization.com"
                        className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-[#081A33] border ${
                          errors.email ? 'border-red-400' : 'border-slate-700'
                        } text-white placeholder-slate-500 focus:outline-none focus:border-[#C5A04A]`}
                      />
                      {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Phone or WhatsApp</label>
                      <input
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+92 300 0000000"
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-[#081A33] border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-[#C5A04A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Inquiry Topic</label>
                      <select
                        value={contactForm.inquiryType}
                        onChange={(e) => setContactForm({ ...contactForm, inquiryType: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-[#081A33] border border-slate-700 text-white focus:outline-none focus:border-[#C5A04A]"
                      >
                        <option value="General Inquiries">General Corporate Information</option>
                        <option value="Botanical Raw Materials">Botanical Raw Materials & Aloe Vera</option>
                        <option value="Product Sourcing & OEM">Consumer Products & OEM Inquiries</option>
                        <option value="Bio-Refinery & Packaging">Bio-Refinery & Molded Fiber</option>
                        <option value="Agricultural Biofertilizers">Agronomy & Biofertilizers</option>
                        <option value="Cropix News & Trade Intelligence">Trade Intelligence & Media</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Inquiry Details *</label>
                    <textarea
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Please describe your specific inquiry, product interest, or partnership proposal..."
                      className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl bg-[#081A33] border ${
                        errors.message ? 'border-red-400' : 'border-slate-700'
                      } text-white placeholder-slate-500 focus:outline-none focus:border-[#C5A04A]`}
                    />
                    {errors.message && <p className="text-[11px] text-red-400 mt-1">{errors.message}</p>}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] disabled:opacity-50 rounded-xl transition-all shadow-md active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>{loading ? 'Submitting...' : 'Send Corporate Inquiry'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
