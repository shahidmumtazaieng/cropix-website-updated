import React, { useState } from 'react';
import { Handshake, Globe2, Truck, CheckCircle2, AlertCircle, Send, Sparkles, Building, Layers } from 'lucide-react';
import { AloeVeraProjectSection } from './AloeVeraProjectSection';
import { BackedByPartnersSection } from './BackedByPartnersSection';

interface PartnershipSectionProps {
  initialTopic?: string;
  onOpenInquiry?: (topic?: string) => void;
}

export const PartnershipSection: React.FC<PartnershipSectionProps> = ({ initialTopic, onOpenInquiry }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    country: '',
    phoneWhatsApp: '',
    partnershipType: initialTopic || 'Distribution & Import',
    interests: ['Botanicals & Plant Extracts'] as string[],
    investmentCapacity: 'Under $50,000 USD / Initial Trial',
    message: '',
    privacyConsent: false,
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const partnershipCards = [
    {
      title: 'Distribution & Import',
      desc: 'Exclusive and territory-based distribution rights for Cropix packaged consumer cosmetics, institutional hygiene liquids, and molded fiber tableware.',
      badge: 'Territory Tiers',
    },
    {
      title: 'OEM & Private Label',
      desc: 'Custom formulation and turnkey packaging under your private brand for hotel chains, cleaning service conglomerates, and retail stores.',
      badge: 'Turnkey Contract',
    },
    {
      title: 'Institutional Supply',
      desc: 'Direct institutional accounts for healthcare centers, educational campuses, corporate towers, and multi-property hospitality operators.',
      badge: 'B2B Procurement',
    },
    {
      title: 'Manufacturing & Technology',
      desc: 'Joint development agreements, pilot plant co-investment, and equipment licensing for molded fiber and biomass valorization.',
      badge: 'Tech Co-Dev',
    },
    {
      title: 'Agriculture & Bio-Refinery',
      desc: 'Contract cultivation of Aloe Vera, Moringa, and industrial botanical crops alongside agricultural residue off-take agreements.',
      badge: 'Grower Networks',
    },
  ];

  const interestOptions = [
    'Botanicals & Plant Extracts',
    'Organic-Inspired Cosmetics',
    'Liquid Janitorial Hygiene',
    'Refillable Stainless Dispensers',
    'Biodegradable Crockery & Bio-Refinery',
    'Biofertilizers & Crop Supplements',
    'Cargo & Logistics Opportunities',
  ];

  const handleInterestToggle = (item: string) => {
    setFormData((prev) => {
      const exists = prev.interests.includes(item);
      if (exists) {
        return { ...prev, interests: prev.interests.filter((i) => i !== item) };
      } else {
        return { ...prev, interests: [...prev.interests, item] };
      }
    });
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!formData.companyName.trim()) errors.companyName = 'Company name is required.';
    if (!formData.businessEmail.trim() || !formData.businessEmail.includes('@')) {
      errors.businessEmail = 'Please provide a valid business email address.';
    }
    if (!formData.country.trim()) errors.country = 'Country is required.';
    if (!formData.phoneWhatsApp.trim()) errors.phoneWhatsApp = 'Phone or WhatsApp number is required.';
    if (!formData.privacyConsent) {
      errors.privacyConsent = 'You must confirm consent to process this business inquiry.';
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    // Simulate reliable dispatch & log inquiry
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      console.log('Commercial proposal submitted:', formData);
    }, 800);
  };

  return (
    <section id="partnership" className="py-24 bg-white border-b border-[#E4E7EC]">
      <div id="partnerships" className="scroll-mt-24" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#C5A04A] uppercase mb-2">
            <Handshake className="w-4 h-4 text-[#C5A04A]" />
            <span>Commercial Alliances & Global Growth</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
            Grow With Cropix.{' '}
            <span className="text-[#C5A04A]">Build Across Markets.</span>
          </h2>

          <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

          <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
            We welcome conversations with distributors, importers, manufacturers, institutional suppliers,
            agricultural partners, and investors interested in building long-term commercial opportunities.
          </p>
        </div>

        {/* Dedicated Section Under Grow With Cropix: Aloe Vera Project Spotlight */}
        <AloeVeraProjectSection onOpenInquiry={onOpenInquiry} />

        {/* Partners & Backed By: NICF & UAF Institutional Alliances */}
        <BackedByPartnersSection onOpenInquiry={onOpenInquiry} />

        {/* 5 Partnership Pathways Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-16">
          {partnershipCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#F8F7F2] p-5 rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A] transition-all hover:-translate-y-1 shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#43845B]">
                  {card.badge}
                </span>
                <h3 className="text-base font-bold text-[#102B52] mt-1 mb-2">{card.title}</h3>
                <p className="text-xs text-[#697586] leading-relaxed">{card.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E4E7EC]/60">
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, partnershipType: card.title }));
                    const el = document.getElementById('partnership-form');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-[#102B52] hover:text-[#C5A04A] transition-colors cursor-pointer"
                >
                  Apply for this track →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Global Network Overview Map Graphic */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white shadow-xl mb-16 border border-[#C5A04A]/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider">
                <Globe2 className="w-4 h-4 text-[#C5A04A]" />
                <span>Strategic Trade Axis</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                Connecting South Asian Botanical Origins to Global Distribution Nodes
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Operating from Lahore, Pakistan, Cropix establishes direct linkages through Karachi and Gwadar maritime ports to the GCC, Central Asia, Europe, and the Americas for sustainable exports.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-base font-bold text-[#E4CB83]">Direct Ports</div>
                  <div className="text-xs text-slate-300">Karachi (KICT/PICT/QICT)</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-base font-bold text-[#E4CB83]">Target Corridors</div>
                  <div className="text-xs text-slate-300">GCC, EU, Central Asia & UK</div>
                </div>
              </div>
            </div>

            {/* Network Vector Diagram */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="w-full max-w-lg p-6 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md">
                <svg viewBox="0 0 500 240" fill="none" className="w-full h-auto">
                  {/* Subtle Grid Latitudes */}
                  <line x1="20" y1="60" x2="480" y2="60" stroke="#FFFFFF" strokeOpacity="0.08" strokeDasharray="3 3" />
                  <line x1="20" y1="120" x2="480" y2="120" stroke="#FFFFFF" strokeOpacity="0.08" strokeDasharray="3 3" />
                  <line x1="20" y1="180" x2="480" y2="180" stroke="#FFFFFF" strokeOpacity="0.08" strokeDasharray="3 3" />

                  {/* Arcs from Hub (Lahore / PK) to Global Regions */}
                  {/* Hub is around x=280, y=110 */}
                  {/* To Europe (x=160, y=60) */}
                  <path d="M 280 110 Q 210 50 160 60" stroke="#C5A04A" strokeWidth="2" strokeDasharray="4 4" />
                  {/* To GCC / Middle East (x=220, y=130) */}
                  <path d="M 280 110 Q 250 120 220 130" stroke="#E4CB83" strokeWidth="2.5" />
                  {/* To Southeast Asia (x=380, y=140) */}
                  <path d="M 280 110 Q 330 110 380 140" stroke="#43845B" strokeWidth="2" strokeDasharray="4 4" />
                  {/* To Central Asia (x=270, y=50) */}
                  <path d="M 280 110 Q 275 80 270 50" stroke="#C5A04A" strokeWidth="2" />
                  {/* To North America (x=70, y=80) */}
                  <path d="M 160 60 Q 110 50 70 80" stroke="#C5A04A" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />

                  {/* Nodes */}
                  {/* Hub: Lahore, PK */}
                  <circle cx="280" cy="110" r="7" fill="#C5A04A" />
                  <circle cx="280" cy="110" r="14" stroke="#C5A04A" strokeWidth="1.5" strokeOpacity="0.4" />
                  <text x="280" y="132" fill="#FFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                    CROPIX HQ (Lahore, PK)
                  </text>

                  {/* GCC */}
                  <circle cx="220" cy="130" r="5" fill="#E4CB83" />
                  <text x="210" y="148" fill="#E4CB83" fontSize="9" fontWeight="bold" textAnchor="middle">
                    GCC & Gulf Ports
                  </text>

                  {/* Europe */}
                  <circle cx="160" cy="60" r="5" fill="#FFF" />
                  <text x="160" y="48" fill="#CBD5E1" fontSize="9" textAnchor="middle">
                    European Union
                  </text>

                  {/* Central Asia */}
                  <circle cx="270" cy="50" r="4.5" fill="#43845B" />
                  <text x="270" y="38" fill="#CBD5E1" fontSize="9" textAnchor="middle">
                    Central Asia
                  </text>

                  {/* Southeast Asia */}
                  <circle cx="380" cy="140" r="5" fill="#43845B" />
                  <text x="390" y="158" fill="#CBD5E1" fontSize="9" textAnchor="middle">
                    Far East & ASEAN
                  </text>
                </svg>
                <div className="text-center text-[11px] text-slate-300 mt-2 font-mono">
                  Verified Maritime & Multimodal Logistics Corridors
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Lead Generation Proposal Form */}
        <div id="partnership-form" className="max-w-4xl mx-auto bg-[#F8F7F2] rounded-3xl border border-[#E4E7EC] p-8 sm:p-12 shadow-sm">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102B52]">
              Submit a Business Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-[#697586] mt-2">
              Our trade and technical directors review all inbound proposals within 2 business days.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-white border border-emerald-300 text-center space-y-4 shadow-sm animate-in fade-in duration-300">
              <div className="w-14 h-14 bg-emerald-50 text-[#43845B] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-[#102B52]">Proposal Successfully Submitted</h4>
              <p className="text-sm text-[#697586] max-w-lg mx-auto">
                Thank you, <span className="font-semibold text-[#102B52]">{formData.fullName}</span>. Your commercial dossier has been recorded and will be addressed by our international desk via <span className="font-semibold text-[#102B52]">{formData.businessEmail}</span> or WhatsApp.
              </p>
              <div className="text-xs text-[#697586] bg-[#F8F7F2] p-3 rounded-xl max-w-md mx-auto">
                Direct inquiry routed to: <span className="font-mono font-semibold text-[#102B52]">info@cropixintel.com</span> &middot; <span className="font-mono text-[#697586]">cropixinternational@gmail.com</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData((prev) => ({ ...prev, message: '' }));
                }}
                className="mt-4 px-6 py-2.5 text-xs font-bold text-[#102B52] bg-[#E4E7EC] hover:bg-slate-300 rounded-xl transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Tariq Mehmood"
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:border-[#C5A04A] ${
                      formErrors.fullName ? 'border-red-400' : 'border-[#E4E7EC]'
                    }`}
                  />
                  {formErrors.fullName && <p className="text-[11px] text-red-500 mt-1">{formErrors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Al-Futtaim Trading Co."
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:border-[#C5A04A] ${
                      formErrors.companyName ? 'border-red-400' : 'border-[#E4E7EC]'
                    }`}
                  />
                  {formErrors.companyName && <p className="text-[11px] text-red-500 mt-1">{formErrors.companyName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    value={formData.businessEmail}
                    onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                    placeholder="tariq@company.com"
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:border-[#C5A04A] ${
                      formErrors.businessEmail ? 'border-red-400' : 'border-[#E4E7EC]'
                    }`}
                  />
                  {formErrors.businessEmail && <p className="text-[11px] text-red-500 mt-1">{formErrors.businessEmail}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                    Country / Territory *
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="e.g. United Arab Emirates"
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:border-[#C5A04A] ${
                      formErrors.country ? 'border-red-400' : 'border-[#E4E7EC]'
                    }`}
                  />
                  {formErrors.country && <p className="text-[11px] text-red-500 mt-1">{formErrors.country}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={formData.phoneWhatsApp}
                    onChange={(e) => setFormData({ ...formData, phoneWhatsApp: e.target.value })}
                    placeholder="+971 50 123 4567"
                    className={`w-full px-4 py-2.5 text-sm bg-white border rounded-xl focus:outline-none focus:border-[#C5A04A] ${
                      formErrors.phoneWhatsApp ? 'border-red-400' : 'border-[#E4E7EC]'
                    }`}
                  />
                  {formErrors.phoneWhatsApp && <p className="text-[11px] text-red-500 mt-1">{formErrors.phoneWhatsApp}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                    Partnership Track
                  </label>
                  <select
                    value={formData.partnershipType}
                    onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-[#E4E7EC] rounded-xl focus:outline-none focus:border-[#C5A04A] text-[#102B52]"
                  >
                    <option value="Distribution & Import">Distribution & Import Rights</option>
                    <option value="OEM & Private Label">OEM & Private Label Manufacturing</option>
                    <option value="Institutional Supply">Institutional & Hospitality Supply</option>
                    <option value="Manufacturing & Technology">Manufacturing & Bio-Refinery Co-dev</option>
                    <option value="Agriculture & Bio-Refinery">Agronomy & Contract Farming</option>
                    <option value="General Partnership">General Commercial Discussion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                    Estimated Procurement / Investment (Optional)
                  </label>
                  <select
                    value={formData.investmentCapacity}
                    onChange={(e) => setFormData({ ...formData, investmentCapacity: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-[#E4E7EC] rounded-xl focus:outline-none focus:border-[#C5A04A] text-[#102B52]"
                  >
                    <option value="Under $50,000 USD / Initial Trial">Under $50,000 USD (Sample / Initial Trial)</option>
                    <option value="$50,000 - $250,000 USD">$50,000 – $250,000 USD (Container Orders)</option>
                    <option value="$250,000 - $1,000,000 USD">$250,000 – $1,000,000 USD (Territory Master)</option>
                    <option value="$1,000,000+ USD / Strategic Plant">$1,000,000+ USD (Industrial Plant Joint-Venture)</option>
                  </select>
                </div>
              </div>

              {/* Areas of Interest Checkboxes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-2">
                  Areas of Interest (Select All That Apply)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {interestOptions.map((opt) => (
                    <label
                      key={opt}
                      className="flex items-center gap-2 p-2.5 bg-white rounded-xl border border-[#E4E7EC] hover:border-[#C5A04A] cursor-pointer text-xs text-[#344054]"
                    >
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(opt)}
                        onChange={() => handleInterestToggle(opt)}
                        className="rounded text-[#C5A04A] focus:ring-[#C5A04A]"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                  Commercial Objective / Proposal Details
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your target volume, target market regions, timeline, and any specific technical requirements..."
                  className="w-full px-4 py-3 text-sm bg-white border border-[#E4E7EC] rounded-xl focus:outline-none focus:border-[#C5A04A]"
                />
              </div>

              {/* Privacy Consent */}
              <div>
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.privacyConsent}
                    onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                    className="mt-0.5 rounded text-[#C5A04A] focus:ring-[#C5A04A]"
                  />
                  <span className="text-xs text-[#697586]">
                    I consent to Cropix International (SMC Pvt.) Ltd. processing these company details strictly for direct business communication and commercial proposal follow-up.
                  </span>
                </label>
                {formErrors.privacyConsent && (
                  <p className="text-[11px] text-red-500 mt-1">{formErrors.privacyConsent}</p>
                )}
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-10 py-4 text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] disabled:opacity-50 rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Transmitting Proposal...' : 'Submit Commercial Proposal'}</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  );
};
