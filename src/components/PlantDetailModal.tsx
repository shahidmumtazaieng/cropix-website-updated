import React from 'react';
import { PlantDetail } from './BotanicalsSection';
import { X, Check, Leaf, Shield, ArrowRight, BookOpen } from 'lucide-react';
import { GlossaryInfoButton } from './GlossaryInfoButton';
import { SmartImage } from './SmartImage';

interface PlantDetailModalProps {
  plant: PlantDetail | null;
  onClose: () => void;
  onInquire: (topic: string) => void;
  onOpenGlossary?: (termId: string) => void;
}

export const PlantDetailModal: React.FC<PlantDetailModalProps> = ({
  plant,
  onClose,
  onInquire,
  onOpenGlossary,
}) => {
  if (!plant) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] flex flex-col relative">
        
        {/* Header Visual */}
        <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-slate-100 shrink-0">
          <SmartImage
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
          
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full backdrop-blur-xs transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-6 text-white">
            <div className="text-xs font-semibold text-[#E4CB83] uppercase tracking-wider">
              Botanical Monograph
            </div>
            <h3 className="text-xl sm:text-3xl font-bold">{plant.name}</h3>
            <div className="text-xs sm:text-sm font-serif italic opacity-90 mt-0.5">
              {plant.botanicalName}
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-8 space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#43845B] mb-1.5">
              Overview & Characteristics
            </h4>
            <p className="text-sm text-[#344054] leading-relaxed">
              {plant.summary}
            </p>
          </div>

          {/* Phytochemical Glossary Terms */}
          {plant.id && onOpenGlossary && (
            <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-[#E4E7EC]">
              <div className="text-[11px] font-bold text-[#102B52] uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span>Active Phytochemical Standards</span>
                <span className="text-[10px] text-slate-400">Click info icon for technical definitions</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {plant.id === 'aloe-vera' && (
                  <>
                    <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                      <span>Acemannan</span>
                      <GlossaryInfoButton termId="acemannan" onOpenGlossary={onOpenGlossary} size="xs" />
                    </span>
                    <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                      <span>Aloin Standards</span>
                      <GlossaryInfoButton termId="aloin" onOpenGlossary={onOpenGlossary} size="xs" />
                    </span>
                    <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                      <span>Cold Stabilization</span>
                      <GlossaryInfoButton termId="cold-process-stabilization" onOpenGlossary={onOpenGlossary} size="xs" />
                    </span>
                    <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                      <span>Lyophilization</span>
                      <GlossaryInfoButton termId="lyophilization" onOpenGlossary={onOpenGlossary} size="xs" />
                    </span>
                  </>
                )}
                {plant.id === 'stevia' && (
                  <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                    <span>Steviol Glycosides (Reb-A)</span>
                    <GlossaryInfoButton termId="steviol-glycosides" onOpenGlossary={onOpenGlossary} size="xs" />
                  </span>
                )}
                {plant.id === 'moringa' && (
                  <>
                    <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                      <span>Cationic Coagulant Proteins</span>
                      <GlossaryInfoButton termId="cationic-protein" onOpenGlossary={onOpenGlossary} size="xs" />
                    </span>
                    <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                      <span>Solar Dehydration</span>
                      <GlossaryInfoButton termId="cold-process-stabilization" onOpenGlossary={onOpenGlossary} size="xs" />
                    </span>
                  </>
                )}
                {plant.id === 'neem' && (
                  <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                    <span>Azadirachtin Limonoid</span>
                    <GlossaryInfoButton termId="azadirachtin" onOpenGlossary={onOpenGlossary} size="xs" />
                  </span>
                )}
                {plant.id === 'lemongrass' && (
                  <span className="inline-flex items-center text-xs font-semibold text-[#102B52] bg-white px-2.5 py-1 rounded-lg border border-[#E4E7EC]">
                    <span>Citral Monoterpenes</span>
                    <GlossaryInfoButton termId="citral" onOpenGlossary={onOpenGlossary} size="xs" />
                  </span>
                )}
              </div>
            </div>
          )}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#102B52] mb-2">
              Commercial Applications & Extraction Profiles
            </h4>
            <ul className="space-y-2">
              {plant.commercialApplications.map((app, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#344054]">
                  <Check className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#F8F7F2] border border-[#E4E7EC]">
            <div className="text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
              Procurement & Sourcing Potential
            </div>
            <p className="text-xs text-[#697586] leading-relaxed">
              {plant.sourcingOpportunities}
            </p>
          </div>

          {plant.id === 'aloe-vera' && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#102B52] to-[#081A33] text-white border border-[#C5A04A]/40 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#E4CB83] flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#C5A04A]" />
                  Grow With Cropix: Dedicated Aloe Vera Project
                </div>
                <div className="text-[11px] text-slate-300">
                  Access 200:1 freeze-dried crystals, pure gel specs, and harvest data on our portal.
                </div>
              </div>
              <a
                href="https://www.aloevera.cropixintel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs font-bold transition-all shadow-sm shrink-0"
              >
                <span>www.aloevera.cropixintel.com</span>
                <span className="text-[11px]">↗</span>
              </a>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#E4E7EC]">
            <div className="text-xs text-[#697586]">
              Quality-tested lots & export phytosanitary documentation.
            </div>

            <button
              onClick={() => {
                const topic = `Botanical Sourcing for ${plant.name} (${plant.botanicalName})`;
                onClose();
                onInquire(topic);
              }}
              className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>Discuss Sourcing for {plant.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
