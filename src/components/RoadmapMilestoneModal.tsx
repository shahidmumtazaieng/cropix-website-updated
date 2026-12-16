import React from 'react';
import { X, CheckCircle2, ArrowRight, Target, Sparkles, Building2, FlaskConical, Globe2, ShieldCheck, DollarSign, Users } from 'lucide-react';
import { RoadmapMilestone } from '../data/strategicRoadmapData';

interface RoadmapMilestoneModalProps {
  milestone: RoadmapMilestone | null;
  onClose: () => void;
  onInquire: (topic?: string) => void;
}

export const RoadmapMilestoneModal: React.FC<RoadmapMilestoneModalProps> = ({
  milestone,
  onClose,
  onInquire,
}) => {
  if (!milestone) return null;

  const pillarIcon = {
    expansion: Globe2,
    rd: FlaskConical,
    infrastructure: Building2,
  }[milestone.pillar];

  const IconComponent = pillarIcon;

  const statusDisplay = {
    'in-progress': { label: 'Active Execution', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    'active-prep': { label: 'Active Preparation', color: 'text-amber-700 bg-amber-50 border-amber-200' },
    'scheduled': { label: 'Scheduled Horizon', color: 'text-sky-700 bg-sky-50 border-sky-200' },
    'vision': { label: 'Strategic Target', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  }[milestone.status];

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
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-[#E4E7EC] bg-[#F8F7F2]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#102B52] text-[#E4CB83] flex items-center justify-center shrink-0">
              <IconComponent className="w-5 h-5 text-[#C5A04A]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs text-[#697586]">
                <span className="font-bold text-[#102B52]">{milestone.quarter}</span>
                <span>·</span>
                <span>{milestone.pillarLabel}</span>
              </div>
              <div className="text-xs font-semibold text-[#43845B]">
                {statusDisplay.label}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#697586] hover:text-[#102B52] hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            aria-label="Close milestone details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div>
            <h3 className="text-xl font-bold text-[#102B52] leading-snug">
              {milestone.title}
            </h3>
            <p className="text-xs sm:text-sm font-medium text-[#43845B] mt-1">
              {milestone.tagline}
            </p>
          </div>

          {/* Overview */}
          <div className="text-xs sm:text-sm text-[#344054] leading-relaxed bg-[#F8F7F2] p-4 rounded-xl border border-[#E4E7EC]">
            {milestone.overview}
          </div>

          {/* KPI Target Grid */}
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#102B52] uppercase tracking-wider mb-3">
              <Target className="w-4 h-4 text-[#C5A04A]" />
              <span>Key Performance Indicators (KPI Targets)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {milestone.kpis.map((kpi, idx) => (
                <div key={idx} className="p-3 bg-white border border-[#E4E7EC] rounded-xl text-center shadow-2xs">
                  <div className="text-base font-extrabold text-[#102B52]">{kpi.value}</div>
                  <div className="text-[11px] text-[#697586] font-medium mt-0.5">{kpi.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Deliverables */}
          <div>
            <div className="text-xs font-bold text-[#102B52] uppercase tracking-wider mb-2.5">
              Engineering & Commercial Deliverables
            </div>
            <ul className="space-y-2">
              {milestone.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-[#344054]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategic Impact & Partner Role */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-3.5 bg-slate-50 border border-[#E4E7EC] rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#102B52]">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
                <span>Macro Strategic Impact</span>
              </div>
              <p className="text-xs text-[#475467] leading-relaxed">
                {milestone.strategicImpact}
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 border border-[#E4E7EC] rounded-xl space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#102B52]">
                <Users className="w-3.5 h-3.5 text-[#43845B]" />
                <span>Alliance & Partner Role</span>
              </div>
              <p className="text-xs text-[#475467] leading-relaxed">
                {milestone.partnerRole}
              </p>
            </div>
          </div>

          {/* Budget & Target Horizon */}
          <div className="flex items-center justify-between text-xs text-[#697586] pt-2 border-t border-[#E4E7EC]">
            <div className="flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-[#C5A04A]" />
              <span className="font-semibold text-[#102B52]">{milestone.budgetAllocation}</span>
            </div>
            <div>
              <span>Year {milestone.year} Roadmap Milestone</span>
            </div>
          </div>
        </div>

        {/* Modal Action Bar */}
        <div className="p-4 bg-[#F8F7F2] border-t border-[#E4E7EC] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#344054] hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire(`Roadmap Collaboration Inquiry: ${milestone.title} (${milestone.quarter})`);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-lg shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>Partner on this Milestone</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
