import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, MessageSquare } from 'lucide-react';
import { CropixLogo } from './CropixLogo';

interface InquiryModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  initialTopic = 'General Partnership',
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !email.includes('@')) {
      setError('Please provide your name and a valid business email.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      console.log('Inquiry submitted:', { fullName, company, email, phone, topic, message });
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6">
          <CropixLogo size="sm" />
          <h3 className="text-xl sm:text-2xl font-bold text-[#102B52] mt-3">
            Commercial Partnership Proposal
          </h3>
          <p className="text-xs sm:text-sm text-[#697586] mt-1">
            Connect directly with Cropix International business development directors.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-[#F8F7F2] border border-emerald-300 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#43845B] mx-auto" />
            <h4 className="text-lg font-bold text-[#102B52]">Proposal Dispatched</h4>
            <p className="text-xs sm:text-sm text-[#697586]">
              Your proposal regarding <span className="font-semibold text-[#102B52]">{topic}</span> has been logged. Our international desk will follow up at <span className="font-semibold text-[#102B52]">{email}</span>.
            </p>
            <div className="pt-3">
              <button
                onClick={onClose}
                className="px-6 py-2 text-xs font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-600 text-xs font-medium">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#102B52] mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] focus:outline-none focus:border-[#C5A04A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#102B52] mb-1">Company / Entity</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Acme Global Trading"
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] focus:outline-none focus:border-[#C5A04A]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#102B52] mb-1">Corporate Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] focus:outline-none focus:border-[#C5A04A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#102B52] mb-1">Phone or WhatsApp</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 8359672"
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] focus:outline-none focus:border-[#C5A04A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#102B52] mb-1">Inquiry Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] focus:outline-none focus:border-[#C5A04A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#102B52] mb-1">Message / Requirements</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mention desired volumes, target countries, or technical questions..."
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] focus:outline-none focus:border-[#C5A04A]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Submitting Proposal...' : 'Transmit Proposal to Cropix'}</span>
              </button>
            </div>

            <div className="text-[11px] text-[#697586] text-center pt-2">
              All communications handled in strict confidence according to international trade conventions.
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
