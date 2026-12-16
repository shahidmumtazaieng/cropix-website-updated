import React from 'react';
import { Sprout, Sun, Mountain, Droplet, ArrowRight, Wheat, Check, Shield } from 'lucide-react';
import agricultureImg from '../assets/images/agriculture_biofertilizer_1792084495823.jpg';
import { TradeExportCalculator } from './TradeExportCalculator';
import { SmartImage } from './SmartImage';

interface AgricultureSectionProps {
  onOpenInquiry: (topic?: string) => void;
}

export interface AgriSolutionItem {
  id: string;
  title: string;
  category: string;
  desc: string;
  applications: string;
}

export const agriSolutions: AgriSolutionItem[] = [
    {
      id: 'biofertilizers',
      title: 'Microbial & Organic Biofertilizers',
      category: 'Biological Soil Input',
      desc: 'Formulations incorporating beneficial rhizosphere microorganisms (Azotobacter, Rhizobium, and phosphate-solubilizing strains) designed to optimize natural soil nutrient availability.',
      applications: 'Cereal grains, legumes, orchard groves, and intensive vegetable farming.',
    },
    {
      id: 'crop-supplements',
      title: 'Specialty Crop Supplements',
      category: 'Foliar & Root Vitality',
      desc: 'Biostimulant compounds derived from seaweed, humic substances, and amino acid fractions formulated to assist crops under abiotic environmental stress conditions.',
      applications: 'Foliar spraying during flowering, fruit set, and mid-season moisture stress.',
    },
    {
      id: 'soil-improvement',
      title: 'Soil Conditioning & Organic Carbon',
      category: 'Substrate Health',
      desc: 'High-humic carbon amendments and biological conditioners aimed at reviving depleted microbial ecosystems, enhancing water infiltration, and stabilizing soil structure.',
      applications: 'Degraded semi-arid soils, saline-prone basins, and transition to regenerative acreage.',
    },
    {
      id: 'plant-nutrition',
      title: 'Balanced Micronutrient Complexes',
      category: 'Chelated Nutrition',
      desc: 'Targeted zinc, iron, boron, and manganese mineral formulations complexed with organic lignosulfonate or amino carriers for rapid uptake and minimal environmental runoff.',
      applications: 'Corrective nutrient management in high-value horticulture and grain crops.',
    },
    {
      id: 'biological-crop-support',
      title: 'Biological Crop Protection Support',
      category: 'Integrated Pest Management',
      desc: 'Botanical extracts including neem and aromatic essential oils explored as companion inputs within integrated pest management (IPM) frameworks to reduce synthetic chemical loads.',
      applications: 'Broad-acre pest mitigation programs, organic-certified farms, and green export crops.',
    },
    {
      id: 'residue-utilization',
      title: 'Residue & Biomass In-Field Management',
      category: 'Circular Agriculture',
      desc: 'Rapid bio-decomposer inoculants enabling in-situ breakdown of post-harvest crop stubble (rice straw, wheat chaff, corn stalks), recycling fertility back into the root zone.',
      applications: 'Preventing agricultural field burning and building active soil organic matter.',
    },
  ];

export const AgricultureSection: React.FC<AgricultureSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section id="agriculture" className="py-24 bg-[#F8F7F2] border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-6 min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase">
              <Sprout className="w-4 h-4 text-[#43845B] shrink-0" />
              <span>Pillar 04 · Agronomy & Biological Crop Nutrition</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight leading-tight">
              Building More Resilient{' '}
              <span className="text-[#43845B]">Agricultural Systems.</span>
            </h2>

            <div className="w-20 h-1 bg-[#43845B] rounded-full" />

            <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
              Explore agricultural inputs and biological approaches that support crop development, soil
              microbiome rejuvenation, and resource-efficient farming across changing climates.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onOpenInquiry('Agricultural Biofertilizers & Soil Solutions')}
                className="w-full sm:w-auto px-6 py-3.5 text-sm font-bold text-white bg-[#43845B] hover:bg-[#234D39] rounded-xl shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                Request Agricultural Information
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-w-0">
            <div className="rounded-2xl overflow-hidden border border-[#43845B]/30 shadow-xl group bg-white">
              <SmartImage
                src={agricultureImg}
                alt="Farmer holding fertile dark organic soil and young seedling crop"
                className="w-full h-[260px] sm:h-[380px] lg:h-[420px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="p-4 bg-white border-t border-[#E4E7EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#102B52]">Soil Organic Carbon & Microbial Ecosystems</div>
                  <div className="text-[11px] text-[#697586]">Prioritizing long-term regenerative soil health over transient chemical spikes.</div>
                </div>
                <span className="shrink-0 text-xs font-bold text-[#43845B]">Cropix Agronomy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 bg-white rounded-2xl border border-[#E4E7EC] shadow-xs mb-14">
          {[
            { title: 'Soil-Focused Innovation', subtitle: 'Rebuilding organic carbon & porosity' },
            { title: 'Resource Efficiency', subtitle: 'Targeted nutrient absorption curves' },
            { title: 'Value Addition', subtitle: 'Export-compliant residue management' },
            { title: 'Distributor Networks', subtitle: 'Regional dealer and co-op supply' },
          ].map((item, idx) => (
            <div key={idx} className="border-l-2 border-[#43845B] pl-3 py-1">
              <div className="text-xs sm:text-sm font-bold text-[#102B52]">{item.title}</div>
              <div className="text-[11px] text-[#697586] mt-0.5">{item.subtitle}</div>
            </div>
          ))}
        </div>

        {/* 6 Agriculture Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agriSolutions.map((sol) => (
            <div
              key={sol.id}
              id={`agri-${sol.id}`}
              className="bg-white rounded-2xl border border-[#E4E7EC] hover:border-[#43845B]/60 p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group scroll-mt-24"
            >
              <div>
                <div className="text-[11px] font-bold text-[#43845B] uppercase tracking-wider mb-2">
                  {sol.category}
                </div>
                <h3 className="text-lg font-bold text-[#102B52] group-hover:text-[#43845B] transition-colors mb-2.5">
                  {sol.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#697586] leading-relaxed mb-4">
                  {sol.desc}
                </p>

                <div className="pt-3 border-t border-[#E4E7EC]">
                  <div className="text-[10px] uppercase font-bold text-[#697586] tracking-wider mb-1">
                    Intended Application
                  </div>
                  <div className="text-xs text-[#344054] font-medium">{sol.applications}</div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E4E7EC]">
                <button
                  onClick={() => onOpenInquiry(`Agricultural Inquiry: ${sol.title}`)}
                  className="w-full py-2 px-3 text-xs font-semibold text-[#102B52] group-hover:text-[#43845B] bg-[#F8F7F2] group-hover:bg-[#43845B]/10 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Request Agricultural Information</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Trade Export Calculator: Estimating Shipping Volumes, Packaging & Landed Freight */}
        <TradeExportCalculator onOpenInquiry={onOpenInquiry} />

      </div>
    </section>
  );
};
