import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { CropixLogo } from './CropixLogo';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] p-6 sm:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1 rounded-lg cursor-pointer"
          aria-label="Close legal modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 pb-4 border-b border-[#E4E7EC]">
          <CropixLogo size="sm" />
          <h3 className="text-xl sm:text-2xl font-bold text-[#102B52] mt-3">
            {type === 'privacy' ? 'Privacy Policy' : 'Terms of Corporate Use'}
          </h3>
          <div className="text-xs text-[#697586] mt-1">
            Cropix International (SMC Pvt.) Ltd. · Effective 2026
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#344054] leading-relaxed">
          {type === 'privacy' ? (
            <>
              <p>
                <strong>1. Information Collection:</strong> Cropix International (SMC Pvt.) Ltd. collects corporate contact information, including full name, business email, company registration, and telephone details submitted through our commercial inquiry forms.
              </p>
              <p>
                <strong>2. Purpose of Processing:</strong> Data submitted is utilized strictly for evaluating business proposals, distributor agreements, supply procurement, and executing trade contracts. We do not sell or lease corporate data to third parties.
              </p>
              <p>
                <strong>3. Communications:</strong> Contact submissions may receive official correspondence from <span className="font-mono text-[#102B52]">info@cropixintel.com</span>, <span className="font-mono text-[#102B52]">cropixinternational@gmail.com</span>, or authorized Cropix representatives.
              </p>
              <p>
                <strong>4. Security:</strong> We implement administrative and technical safeguards consistent with commercial best practices to protect inbound commercial dossiers from unauthorized access.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>1. Corporate Entity:</strong> Cropix International (SMC Pvt.) Ltd. is an incorporated Single Member Company under the laws of Pakistan with its registered office in Lahore.
              </p>
              <p>
                <strong>2. Commercial Proposals:</strong> Information presented regarding agricultural concepts, bio-refinery developments, and botanical specifications is provided for exploratory B2B dialogue. Formal pricing, quality tolerances, and delivery terms are established via binding commercial pro-forma invoices and sales contracts.
              </p>
              <p>
                <strong>3. Intellectual Property:</strong> The Cropix emblem, brand names, visual marks, and proprietary formulation concepts are protected under applicable trade and intellectual property conventions.
              </p>
              <p>
                <strong>4. Governing Law:</strong> Inquiries and commercial agreements shall be governed and interpreted in accordance with applicable commercial laws.
              </p>
            </>
          )}
        </div>

        <div className="pt-6 border-t border-[#E4E7EC] mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-[#102B52] bg-[#F8F7F2] hover:bg-[#E4E7EC] rounded-xl transition-colors cursor-pointer"
          >
            Acknowledge & Close
          </button>
        </div>

      </div>
    </div>
  );
};
