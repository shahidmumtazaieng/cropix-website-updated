import React from 'react';
import { Award, Building2, FlaskConical, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface BackedByPartnersSectionProps {
  onOpenInquiry?: (topic?: string) => void;
}

interface InstitutionalPartner {
  id: string;
  acronym: string;
  name: string;
  role: string;
  backingNote: string;
  logo: string;
  logoAlt: string;
  description: string;
  highlights: string[];
  inquiryTopic: string;
  ctaLabel: string;
  accentType: 'emerald' | 'navy';
}

const INSTITUTIONAL_PARTNERS: InstitutionalPartner[] = [
  {
    id: 'nicf',
    acronym: 'NICF',
    name: 'National Incubation Center Faisalabad',
    role: 'Venture Incubation & Commercialization Partner',
    backingNote: 'Funded by Ignite National Technology Fund · MoITT',
    logo: '/assets/aistudio/Niche_Faisalabad_Green_Logo_531e1a6d.png',
    logoAlt: 'NIC Faisalabad — Funded by Ignite, MoITT official logo',
    description:
      'Incubated and backed by National Incubation Center Faisalabad (funded by Ignite under the Ministry of Information Technology & Telecommunication), Cropix scales zero-waste bio-refinery processes, clean-tech governance, and international B2B export readiness.',
    highlights: [
      'Clean-Tech & Circular Bio-Refinery Incubation',
      'Ignite & MoITT National Innovation Ecosystem',
      'Global Trade Mentorship & Investor Readiness',
    ],
    inquiryTopic: 'Manufacturing & Technology',
    ctaLabel: 'Explore Venture & Tech Alliances',
    accentType: 'emerald',
  },
  {
    id: 'uaf',
    acronym: 'UAF',
    name: 'University of Agriculture, Faisalabad',
    role: 'Agronomy, Phytochemistry & Research Partner',
    backingNote: 'Premier Agricultural Research University · Est. 1906',
    logo: '/assets/aistudio/University_of_Agriculture_Faisalabad_Emblem_f5f715ac.png',
    logoAlt: 'University of Agriculture Faisalabad (UAF) official emblem',
    description:
      'Collaborating with South Asia’s flagship agricultural science university to advance arid-zone Aloe Barbadensis Miller agronomy, rhizosphere biofertilizer validation, solar dehydration quality testing, and phytochemical standardization.',
    highlights: [
      'Phytochemical Assays & Analytical Verification',
      'Microbial Biofertilizer & Soil Health Trials',
      'Sustainable Crop-Residue Valorization R&D',
    ],
    inquiryTopic: 'Agriculture & Bio-Refinery',
    ctaLabel: 'Connect on Agronomy & R&D',
    accentType: 'navy',
  },
];

export const BackedByPartnersSection: React.FC<BackedByPartnersSectionProps> = ({ onOpenInquiry }) => {
  return (
    <div
      id="partners-backed-by"
      className="scroll-mt-24 mb-16 rounded-3xl bg-[#F8F7F2] border border-[#E4E7EC] p-5 sm:p-8 lg:p-10 shadow-xs"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 pb-8 mb-8 border-b border-[#E4E7EC]">
        <div className="max-w-2xl min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#43845B] mb-2">
            <ShieldCheck className="w-4 h-4 text-[#C5A04A] shrink-0" />
            <span>Institutional Ecosystem & Credibility</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102B52] tracking-tight">
            Partners &amp; <span className="text-[#C5A04A]">Backed By</span>
          </h3>
          <p className="text-sm sm:text-base text-[#697586] mt-2 leading-relaxed">
            Cropix International bridges academic agriculture research and national clean-tech venture incubation to deliver globally verified botanicals, biofertilizers, and circular industrial outputs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E7EC] text-xs font-semibold text-[#102B52] flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#43845B] shrink-0" />
            <span>National Incubation</span>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white border border-[#E4E7EC] text-xs font-semibold text-[#102B52] flex items-center gap-2">
            <FlaskConical className="w-4 h-4 text-[#C5A04A] shrink-0" />
            <span>Academic R&amp;D</span>
          </div>
        </div>
      </div>

      {/* Partner Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {INSTITUTIONAL_PARTNERS.map((partner) => (
          <article
            key={partner.id}
            className="min-w-0 bg-white rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A] transition-all shadow-xs hover:shadow-md flex flex-col justify-between overflow-hidden"
          >
            <div className="p-5 sm:p-7 flex-1 flex flex-col">
              {/* Logo Showcase Container — crisp white frame for multi-screen clarity */}
              <div className="relative w-full h-40 sm:h-48 rounded-2xl bg-white border border-[#E4E7EC] p-4 sm:p-6 flex items-center justify-center mb-6 overflow-hidden">
                <SmartImage
                  src={partner.logo}
                  alt={partner.logoAlt}
                  studioFraming={true}
                  fallbackLabel={partner.name}
                  className="w-full h-full object-contain"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#102B52] text-white text-[10px] font-bold tracking-wider uppercase">
                  {partner.acronym}
                </span>
              </div>

              {/* Metadata & Title */}
              <div className="space-y-1.5 mb-3 min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#43845B]">
                  {partner.role}
                </div>
                <h4 className="text-xl sm:text-2xl font-extrabold text-[#102B52] leading-snug">
                  {partner.name}
                </h4>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#697586]">
                  <Award className="w-3.5 h-3.5 text-[#C5A04A] shrink-0" />
                  <span>{partner.backingNote}</span>
                </div>
              </div>

              {/* Brief */}
              <p className="text-xs sm:text-sm text-[#475467] leading-relaxed mb-5">
                {partner.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-2 mt-auto pt-4 border-t border-[#E4E7EC]/80">
                {partner.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#344054]">
                    <CheckCircle2 className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Action */}
            <div className="px-5 sm:px-7 py-4 bg-[#F8F7F2]/80 border-t border-[#E4E7EC] flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold text-[#697586] truncate">
                Verified Institutional Alliance
              </span>
              <button
                type="button"
                onClick={() => {
                  if (onOpenInquiry) {
                    onOpenInquiry(partner.inquiryTopic);
                  } else {
                    const formEl = document.getElementById('partnership-form');
                    formEl?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102B52] hover:text-[#C5A04A] transition-colors cursor-pointer shrink-0"
              >
                <span>{partner.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
