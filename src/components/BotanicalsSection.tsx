import React, { useState } from 'react';
import { ArrowRight, Leaf, Sparkles, ExternalLink, ShieldCheck, BookOpen } from 'lucide-react';
import { GlossaryInfoButton } from './GlossaryInfoButton';
import { SmartImage } from './SmartImage';
import aloeImg from '../assets/images/botanical_aloe_vera_1792084493460.jpg';
import steviaImg from '../assets/images/botanical_stevia_plant_1792689524514.jpg';
import moringaImg from '../assets/images/botanical_moringa_plant_1792692086135.jpg';
import neemImg from '../assets/images/botanical_neem_plant_1792692087024.jpg';
import lemongrassImg from '../assets/images/botanical_lemongrass_1792689524941.jpg';
import rosemaryImg from '../assets/images/botanical_rosemary_herbs_1792689525449.jpg';
import indigenousFloraImg from '../assets/images/botanical_indigenous_flora_1792689526162.jpg';

export interface PlantDetail {
  id: string;
  name: string;
  botanicalName: string;
  image: string;
  applications: string[];
  summary: string;
  commercialApplications: string[];
  sourcingOpportunities: string;
}

export const plantsData: PlantDetail[] = [
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    botanicalName: 'Aloe barbadensis Miller',
    image: aloeImg,
    applications: ['Personal Care & Skincare', 'Cosmetic Formulations', 'Beverage Base Extracts'],
    summary:
      'Succulent perennial plant renowned for its polysaccharide-rich inner leaf gel, yielding humectant and soothing properties suited for high-grade organic cosmetics.',
    commercialApplications: [
      'Raw freeze-dried powder and pure stabilized liquid gel extracts',
      'Hydrating carrier in natural shampoo, handwash, and facial serums',
      'Protective natural bio-coating formulation candidate for produce shelf-life',
    ],
    sourcingOpportunities: 'Cultivation and contract farming supply chains for export processors.',
  },
  {
    id: 'stevia',
    name: 'Stevia',
    botanicalName: 'Stevia rebaudiana (Bertoni)',
    image: steviaImg,
    applications: ['Zero-Calorie Natural Sweetener', 'Rebaudioside Extraction', 'Functional Food & Beverage'],
    summary:
      'Nutrient-dense natural sweetener rich in steviol glycosides (Reb-A, Reb-M), delivering up to 300 times the sweetness of cane sugar without glycemic impact, calories, or artificial additives.',
    commercialApplications: [
      'High-purity crystalline Reb-A (97%+) and full-spectrum steviol extract powders',
      'Heat-stable liquid sweetener drops for dietary foods, dairy, and RTD beverage formulation',
      'Antioxidant polyphenol fractions evaluated for clean-label food preservation and oral hygiene',
    ],
    sourcingOpportunities: 'Contract farm acreage, mechanical leaf harvesting, and standardized drying facilities.',
  },
  {
    id: 'moringa',
    name: 'Moringa',
    botanicalName: 'Moringa oleifera',
    image: moringaImg,
    applications: ['Nutritional Extracts', 'Skin Conditioning Oils', 'Water Clarification'],
    summary:
      'Fast-growing multi-purpose tree bearing dense micronutrient foliage and seeds with rich cold-pressed behenic oil properties for personal care and agricultural feeds.',
    commercialApplications: [
      'High-purity organic leaf powder for functional foods and nutraceuticals',
      'Cold-pressed moringa seed oil for high-end cosmetic emulsions',
      'Natural coagulant seed cake evaluation for industrial wastewater remediation',
    ],
    sourcingOpportunities: 'Bulk whole leaf, milled powder, and seed procurement for global buyers.',
  },
  {
    id: 'neem',
    name: 'Neem',
    botanicalName: 'Azadirachta indica',
    image: neemImg,
    applications: ['Bio-Pesticides & Crop Protection', 'Medicated Hygiene', 'Soil Conditioning'],
    summary:
      'Hardy evergreen tree producing azadirachtin-rich seed kernels and leaves recognized internationally for biological insect repellence and natural antibacterial hygiene formulations.',
    commercialApplications: [
      'Cold-pressed unrefined neem oil for bio-pesticide and biofertilizer blends',
      'Purified leaf extracts for antiseptic soaps and dermatological care',
      'Neem cake meal as an organic nitrification inhibitor and root stimulant',
    ],
    sourcingOpportunities: 'Seasonal kernel collection and standardized cold-pressed oil supply.',
  },
  {
    id: 'lemongrass',
    name: 'Lemongrass',
    botanicalName: 'Cymbopogon citratus',
    image: lemongrassImg,
    applications: ['Essential Oils', 'Natural Fragrances', 'Household Janitorial Cleaning'],
    summary:
      'Aromatic tropical grass characterized by a crisp citrus scent with concentrated citral content, used extensively in aromatic cleaning formulations and deodorizers.',
    commercialApplications: [
      'Steam-distilled pure essential oil for janitorial cleaning products',
      'Natural insect repellent and room freshening formulations',
      'Herbal infusions and culinary botanical processing streams',
    ],
    sourcingOpportunities: 'Distillation partnerships and large-acreage contract harvesting.',
  },
  {
    id: 'rosemary-herbs',
    name: 'Rosemary & Aromatic Herbs',
    botanicalName: 'Rosmarinus officinalis & allied species',
    image: rosemaryImg,
    applications: ['Natural Antioxidant Extracts', 'Scalp Care', 'Food Preservation'],
    summary:
      'Woody perennial herb containing carnosic and rosmarinic acids prized in modern formulation as natural antioxidant stabilizers for cosmetics and edible oils.',
    commercialApplications: [
      'Standardized antioxidant extracts replacing synthetic BHT/BHA preservatives',
      'Botanical hair tonic and stimulating scalp-care ingredient blends',
      'Specialty culinary seasoning grades and essential oil distillates',
    ],
    sourcingOpportunities: 'Commercial herb drying, leaf extraction, and custom lot distillation.',
  },
  {
    id: 'regional-medicinals',
    name: 'Indigenous Semi-Arid & Riverine Flora',
    botanicalName: 'Indus Basin Resilient Species',
    image: indigenousFloraImg,
    applications: ['Industrial Gum & Mucilage', 'Plant Fibers', 'Tannin Extraction'],
    summary:
      'Exploration of resilient non-conventional plant species across the Indus basin and arid belts capable of thriving in saline soil and yielding fiber or gums.',
    commercialApplications: [
      'Natural plant gums (Guar / Acacia) for industrial rheology modification',
      'Hardy biomass species suitable for non-wood pulp and bio-refinery cellulose',
      'Wild-harvested herbal raw materials for specialized trade intermediaries',
    ],
    sourcingOpportunities: 'Research collaboration, feasibility studies, and direct trade links.',
  },
];

interface BotanicalsSectionProps {
  onOpenInquiry: (topic?: string) => void;
  onSelectPlant: (plant: PlantDetail) => void;
  onOpenGlossary?: (termId: string) => void;
}

const plantGlossaryMap: Record<string, { termId: string; label: string }[]> = {
  'aloe-vera': [
    { termId: 'acemannan', label: 'Acemannan' },
    { termId: 'aloin', label: 'Aloin Purity' },
    { termId: 'cold-process-stabilization', label: 'Cold Stabilization' },
  ],
  'stevia': [
    { termId: 'steviol-glycosides', label: 'Reb-A Glycosides' },
  ],
  'moringa': [
    { termId: 'cationic-protein', label: 'Cationic Proteins' },
    { termId: 'cold-process-stabilization', label: 'Low-Temp Dehydration' },
  ],
  'neem': [
    { termId: 'azadirachtin', label: 'Azadirachtin Limonoid' },
  ],
  'lemongrass': [
    { termId: 'citral', label: 'Citral Terpenes' },
  ],
};

export const BotanicalsSection: React.FC<BotanicalsSectionProps> = ({
  onOpenInquiry,
  onSelectPlant,
  onOpenGlossary,
}) => {
  return (
    <section id="botanicals" className="py-24 bg-[#F8F7F2] border-b border-[#E4E7EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase mb-2">
              <Leaf className="w-4 h-4 text-[#43845B]" />
              <span>Pillar 01 · Valuable Botanical Resources</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
              Nature's Potential.{' '}
              <span className="text-[#C5A04A]">Endless Possibilities.</span>
            </h2>

            <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

            <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
              Discover valuable plants and non-conventional botanical resources with potential applications
              across personal care, agriculture, natural extracts, and sustainable industrial development.
            </p>
          </div>

          {onOpenGlossary && (
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onOpenGlossary('acemannan')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-[#E4E7EC] hover:border-[#C5A04A]/60 text-xs font-semibold text-[#102B52] shadow-2xs transition-all cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C5A04A]" />
                <span>Botanical & Extract Glossary</span>
              </button>
            </div>
          )}
        </div>

        {/* Plant Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plantsData.map((plant) => (
            <div
              key={plant.id}
              className="group bg-white rounded-2xl border border-[#E4E7EC] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C5A04A]/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="min-w-0">
                {/* Image Box */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-100">
                  <SmartImage
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity pointer-events-none" />

                  {/* Botanical Name Tag */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-xs italic opacity-90 font-serif tracking-wide">
                      {plant.botanicalName}
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-bold text-[#102B52] group-hover:text-[#C5A04A] transition-colors">
                      {plant.name}
                    </h3>
                  </div>

                  <p className="text-sm text-[#697586] leading-relaxed mb-4 line-clamp-3">
                    {plant.summary}
                  </p>

                  {/* Key Phytochemicals with Glossary Lookup */}
                  {plantGlossaryMap[plant.id] && onOpenGlossary && (
                    <div className="mb-4 p-2.5 bg-[#F8F7F2] rounded-xl border border-[#E4E7EC]/80">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Active Phytochemicals & Standards
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {plantGlossaryMap[plant.id].map((gItem) => (
                          <span
                            key={gItem.termId}
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#102B52] bg-white px-2 py-0.5 rounded-md border border-[#E4E7EC]"
                          >
                            <span>{gItem.label}</span>
                            <GlossaryInfoButton
                              termId={gItem.termId}
                              onOpenGlossary={onOpenGlossary}
                              size="xs"
                            />
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Unboxed Metadata / Application Tags */}
                  <div className="border-t border-[#E4E7EC]/70 pt-3 mb-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#43845B] mb-1.5">
                      Target Applications
                    </div>
                    <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#344054]">
                      {plant.applications.map((app, idx) => (
                        <span key={app} className="inline-flex items-center">
                          {idx > 0 && <span className="text-slate-300 mr-2">·</span>}
                          <span>{app}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-0">
                <button
                  onClick={() => onSelectPlant(plant)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-[#102B52] bg-[#F8F7F2] group-hover:bg-[#102B52] group-hover:text-[#E4CB83] border border-[#E4E7EC] group-hover:border-[#102B52] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Explore Plant Specifications</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Section Bottom Conversion Banner */}
        <div className="mt-12 sm:mt-14 p-5 sm:p-8 rounded-2xl bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg border border-[#C5A04A]/30">
          <div className="space-y-1 text-center sm:text-left min-w-0">
            <div className="text-xs font-bold tracking-wider text-[#E4CB83] uppercase">
              Commercial Raw Material Inquiries
            </div>
            <h4 className="text-xl sm:text-2xl font-bold">
              Looking for bulk botanical ingredients or contract cultivation?
            </h4>
            <p className="text-sm text-slate-300 max-w-xl">
              Cropix works with regional farmers, aggregators, and processing labs to evaluate and fulfill botanical sourcing requirements.
            </p>
          </div>

          <button
            onClick={() => onOpenInquiry('Botanical Sourcing & Ingredients')}
            className="w-full sm:w-auto shrink-0 px-6 py-3.5 text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            Discuss Botanical Sourcing
          </button>
        </div>

      </div>
    </section>
  );
};
