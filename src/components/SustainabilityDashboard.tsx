import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import {
  Leaf,
  Recycle,
  Factory,
  Sprout,
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  Download,
  ArrowRight,
  Sliders,
  Sparkles,
  BarChart3,
  PieChart as PieIcon,
  Layers,
  Droplets,
} from 'lucide-react';
import { BioRefineryWaterChart } from './BioRefineryWaterChart';

interface SustainabilityDashboardProps {
  onOpenInquiry: (topic?: string) => void;
}

// ---------------------------------------------------------
// DATA DEFINITIONS & TIME SERIES
// ---------------------------------------------------------

interface AnnualImpactRecord {
  year: number;
  period: string;
  // Carbon Footprint Reduction (MT CO2e sequestered or avoided)
  carbonAgriMT: number;        // From organic aloe sequestration, bio-fertilizer replacing N2O, stubble inoculants
  carbonMfgMT: number;         // From bagasse crockery replacing EPS/plastics, bio-bags, closed-loop dispensers
  carbonTotalMT: number;
  // Waste Diverted (Metric Tons)
  wasteAgriDivertedMT: number; // Stubble & crop residues saved from open-field burning
  wasteMfgDivertedMT: number;  // Bagasse, organic aloe pulp, biopolymers diverted from landfill
  wasteTotalDivertedMT: number;
  // Fossil plastics replaced (thousand units)
  plasticUnitsReplacedK: number;
  // Milestone label
  milestone?: string;
}

const impactTimeSeriesData: AnnualImpactRecord[] = [
  {
    year: 2022,
    period: '2022 Baseline',
    carbonAgriMT: 420,
    carbonMfgMT: 310,
    carbonTotalMT: 730,
    wasteAgriDivertedMT: 280,
    wasteMfgDivertedMT: 190,
    wasteTotalDivertedMT: 470,
    plasticUnitsReplacedK: 350,
    milestone: 'Pilot In-Field Stubble Digest Inoculation in Punjab',
  },
  {
    year: 2023,
    period: '2023 Scaled',
    carbonAgriMT: 1150,
    carbonMfgMT: 920,
    carbonTotalMT: 2070,
    wasteAgriDivertedMT: 760,
    wasteMfgDivertedMT: 580,
    wasteTotalDivertedMT: 1340,
    plasticUnitsReplacedK: 890,
    milestone: 'Launch of Aloe Vera Mother Plant Nursery Carbon Sink',
  },
  {
    year: 2024,
    period: '2024 Expansion',
    carbonAgriMT: 2340,
    carbonMfgMT: 2460,
    carbonTotalMT: 4800,
    wasteAgriDivertedMT: 1540,
    wasteMfgDivertedMT: 1720,
    wasteTotalDivertedMT: 3260,
    plasticUnitsReplacedK: 1680,
    milestone: 'Automated Sugarcane Bagasse Thermoforming Line Deployed',
  },
  {
    year: 2025,
    period: '2025 Accelerated',
    carbonAgriMT: 3950,
    carbonMfgMT: 4890,
    carbonTotalMT: 8840,
    wasteAgriDivertedMT: 2680,
    wasteMfgDivertedMT: 3410,
    wasteTotalDivertedMT: 6090,
    plasticUnitsReplacedK: 2540,
    milestone: 'Commercialization of SS 304 Closed-Loop Dispensers & Bio-Tablets',
  },
  {
    year: 2026,
    period: '2026 Target',
    carbonAgriMT: 5900,
    carbonMfgMT: 8950,
    carbonTotalMT: 14850,
    wasteAgriDivertedMT: 3820,
    wasteMfgDivertedMT: 4420,
    wasteTotalDivertedMT: 8240,
    plasticUnitsReplacedK: 3420,
    milestone: 'Indus Basin Green Corridor & EU Bio-Packaging Export Scale',
  },
  {
    year: 2027,
    period: '2027 Proj.',
    carbonAgriMT: 8200,
    carbonMfgMT: 13900,
    carbonTotalMT: 22100,
    wasteAgriDivertedMT: 5200,
    wasteMfgDivertedMT: 7100,
    wasteTotalDivertedMT: 12300,
    plasticUnitsReplacedK: 5100,
    milestone: 'Regional Zero-Waste Bio-Refinery Hub with Regional Carbon Offsets',
  },
];

// Breakdown of Waste Streams Diverted (Pillars 03 & 04)
interface WasteSourceItem {
  id: string;
  name: string;
  pillar: string;
  metricTons: number;
  percentage: number;
  color: string;
  divertedFrom: string;
  beneficialEndUse: string;
  co2eAvoidanceFactor: string;
}

const wasteDiversionSources: WasteSourceItem[] = [
  {
    id: 'bagasse',
    name: 'Sugarcane Bagasse Biomass',
    pillar: 'Pillar 03 · Manufacturing Bio-Refinery',
    metricTons: 3120,
    percentage: 37.9,
    color: '#43845B',
    divertedFrom: 'Open-air burning & sugar mill surplus dumps',
    beneficialEndUse: 'Molded thermoformed compostable tableware, meal trays & packaging',
    co2eAvoidanceFactor: '1.42 MT CO2e avoided per MT virgin EPS styrofoam displaced',
  },
  {
    id: 'stubble',
    name: 'In-Field Paddy & Wheat Stubble',
    pillar: 'Pillar 04 · Agronomy & Soil Conditioning',
    metricTons: 2280,
    percentage: 27.7,
    color: '#C5A04A',
    divertedFrom: 'Hazardous agricultural smog burning in Indus Basin plains',
    beneficialEndUse: 'In-situ bio-decomposer inoculant converts residue into active soil humus',
    co2eAvoidanceFactor: '1.85 MT CO2e saved per hectare by eliminating smog fire combustion',
  },
  {
    id: 'biobags',
    name: 'Starch & Agri-Composite Polymers',
    pillar: 'Pillar 03 · Manufacturing Bio-Refinery',
    metricTons: 1450,
    percentage: 17.6,
    color: '#234D39',
    divertedFrom: 'Municipal landfills and marine watercourses',
    beneficialEndUse: 'Compostable certified shopping bags, mailing satchels & mulch films',
    co2eAvoidanceFactor: '2.10 MT CO2e avoided per MT conventional low-density polyethylene (LDPE)',
  },
  {
    id: 'aloe-pulp',
    name: 'Aloe Processing Residue & Rind',
    pillar: 'Pillar 01 & 04 · Agronomy & Botanicals',
    metricTons: 920,
    percentage: 11.2,
    color: '#8BAE92',
    divertedFrom: 'Factory extraction waste sludge',
    beneficialEndUse: 'Microbial compost activator, organic livestock supplement & Bio-Tablets',
    co2eAvoidanceFactor: '0.94 MT CO2e abated via closed-loop anaerobic circular recovery',
  },
  {
    id: 'closed-loop-dispensers',
    name: 'Closed-Loop 304 Dispenser System',
    pillar: 'Pillar 02 & 03 · Professional Hygiene',
    metricTons: 470,
    percentage: 5.6,
    color: '#102B52',
    divertedFrom: 'Single-use 30ml hotel travel amenities & disposable cartridges',
    beneficialEndUse: 'Permanent Grade 304 stainless wall dispensers with 1L bulk PET refills',
    co2eAvoidanceFactor: 'Eliminates ~42g single-use plastic per guestroom night in hotels',
  },
];

export const SustainabilityDashboard: React.FC<SustainabilityDashboardProps> = ({ onOpenInquiry }) => {
  // Chart toggle states
  const [activeMetric, setActiveMetric] = useState<'carbon' | 'waste' | 'plastic'>('carbon');
  const [activePillarFilter, setActivePillarFilter] = useState<'combined' | 'agri' | 'mfg'>('combined');
  const [selectedYearHover, setSelectedYearHover] = useState<AnnualImpactRecord | null>(null);

  // Donut chart state
  const [selectedWasteSource, setSelectedWasteSource] = useState<WasteSourceItem>(wasteDiversionSources[0]);

  // Scenario Simulator state
  const [simTablewareTons, setSimTablewareTons] = useState<number>(25);       // MT of bagasse crockery
  const [simBioBagsThousand, setSimBioBagsThousand] = useState<number>(100);  // 1,000 bags
  const [simAgriAcres, setSimAgriAcres] = useState<number>(150);              // Acres under biofertilizers/inoculants
  const [simDispenserRooms, setSimDispenserRooms] = useState<number>(200);    // Hospitality guest rooms

  // Calculated simulation metrics
  const calculatedCarbonAbatementMT = (
    simTablewareTons * 1.42 +
    (simBioBagsThousand * 0.018 * 2.1) +
    simAgriAcres * 1.85 * 0.4 +
    (simDispenserRooms * 365 * 0.042 * 0.001 * 1.6)
  ).toFixed(1);

  const calculatedWasteDivertedMT = (
    simTablewareTons * 1.05 +
    (simBioBagsThousand * 0.018) +
    simAgriAcres * 0.95 +
    (simDispenserRooms * 365 * 0.042 * 0.001)
  ).toFixed(1);

  const calculatedTreesEquiv = Math.round(parseFloat(calculatedCarbonAbatementMT) * 45);
  const calculatedPlasticSavedKg = Math.round(
    simTablewareTons * 850 +
    simBioBagsThousand * 18 +
    simDispenserRooms * 365 * 0.042
  );

  // SVG Refs for D3
  const trendSvgRef = useRef<SVGSVGElement | null>(null);
  const donutSvgRef = useRef<SVGSVGElement | null>(null);

  // ---------------------------------------------------------
  // D3 TREND CHART RENDERING
  // ---------------------------------------------------------
  useEffect(() => {
    if (!trendSvgRef.current) return;

    const svg = d3.select(trendSvgRef.current);
    svg.selectAll('*').remove();

    const containerWidth = trendSvgRef.current.parentElement?.clientWidth || 720;
    const width = Math.max(containerWidth, 340);
    const height = 360;
    const margin = { top: 30, right: 30, bottom: 45, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    svg.attr('viewBox', `0 0 ${width} ${height}`);

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X Scale
    const xScale = d3
      .scalePoint<string>()
      .domain(impactTimeSeriesData.map((d) => d.period))
      .range([0, innerWidth])
      .padding(0.15);

    // Value selector based on activeMetric and activePillarFilter
    const getYValue = (d: AnnualImpactRecord) => {
      if (activeMetric === 'carbon') {
        if (activePillarFilter === 'agri') return d.carbonAgriMT;
        if (activePillarFilter === 'mfg') return d.carbonMfgMT;
        return d.carbonTotalMT;
      } else if (activeMetric === 'waste') {
        if (activePillarFilter === 'agri') return d.wasteAgriDivertedMT;
        if (activePillarFilter === 'mfg') return d.wasteMfgDivertedMT;
        return d.wasteTotalDivertedMT;
      } else {
        // Plastic units replaced (in thousands)
        return d.plasticUnitsReplacedK;
      }
    };

    const maxValue = d3.max(impactTimeSeriesData, getYValue) || 1000;
    const yMaxWithPadding = maxValue * 1.15;

    // Y Scale
    const yScale = d3
      .scaleLinear()
      .domain([0, yMaxWithPadding])
      .range([innerHeight, 0])
      .nice();

    // Subtle background grid lines
    const yAxisGrid = d3
      .axisLeft(yScale)
      .tickSize(-innerWidth)
      .tickFormat(() => '')
      .ticks(5);

    g.append('g')
      .attr('class', 'grid')
      .call(yAxisGrid)
      .selectAll('line')
      .attr('stroke', '#E4E7EC')
      .attr('stroke-dasharray', '3,3')
      .attr('stroke-opacity', 0.8);

    g.select('.grid .domain').remove();

    // Gradient definitions
    const defs = svg.append('defs');
    const areaGradient = defs
      .append('linearGradient')
      .attr('id', 'impactAreaGrad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    const primaryColor =
      activeMetric === 'carbon'
        ? '#234D39'
        : activeMetric === 'waste'
        ? '#C5A04A'
        : '#102B52';

    const glowColor =
      activeMetric === 'carbon'
        ? '#43845B'
        : activeMetric === 'waste'
        ? '#D4AF37'
        : '#2563EB';

    areaGradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', primaryColor)
      .attr('stop-opacity', 0.35);

    areaGradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', primaryColor)
      .attr('stop-opacity', 0.02);

    // Area Generator
    const areaGen = d3
      .area<AnnualImpactRecord>()
      .x((d) => xScale(d.period) || 0)
      .y0(innerHeight)
      .y1((d) => yScale(getYValue(d)))
      .curve(d3.curveMonotoneX);

    // Line Generator
    const lineGen = d3
      .line<AnnualImpactRecord>()
      .x((d) => xScale(d.period) || 0)
      .y((d) => yScale(getYValue(d)))
      .curve(d3.curveMonotoneX);

    // Render Area
    g.append('path')
      .datum(impactTimeSeriesData)
      .attr('fill', 'url(#impactAreaGrad)')
      .attr('d', areaGen);

    // Render Main Line
    const path = g
      .append('path')
      .datum(impactTimeSeriesData)
      .attr('fill', 'none')
      .attr('stroke', primaryColor)
      .attr('stroke-width', 3.5)
      .attr('d', lineGen);

    // Animate Line Path
    const totalLength = path.node()?.getTotalLength() || 1000;
    path
      .attr('stroke-dasharray', `${totalLength} ${totalLength}`)
      .attr('stroke-dashoffset', totalLength)
      .transition()
      .duration(1100)
      .ease(d3.easeCubicOut)
      .attr('stroke-dashoffset', 0);

    // If Combined is selected, render a dashed secondary line for Agricultural breakdown
    if (activePillarFilter === 'combined' && activeMetric !== 'plastic') {
      const agriLineGen = d3
        .line<AnnualImpactRecord>()
        .x((d) => xScale(d.period) || 0)
        .y((d) =>
          yScale(
            activeMetric === 'carbon' ? d.carbonAgriMT : d.wasteAgriDivertedMT
          )
        )
        .curve(d3.curveMonotoneX);

      g.append('path')
        .datum(impactTimeSeriesData)
        .attr('fill', 'none')
        .attr('stroke', '#C5A04A')
        .attr('stroke-width', 2)
        .attr('stroke-dasharray', '5,4')
        .attr('d', agriLineGen);
    }

    // Interactive Hover Circles & Points
    impactTimeSeriesData.forEach((d) => {
      const cx = xScale(d.period) || 0;
      const cy = yScale(getYValue(d));

      // Glow halo
      g.append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', 8)
        .attr('fill', glowColor)
        .attr('opacity', 0.18);

      // Solid point
      const point = g
        .append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', 5)
        .attr('fill', '#FFFFFF')
        .attr('stroke', primaryColor)
        .attr('stroke-width', 2.5)
        .attr('cursor', 'pointer')
        .attr('class', 'transition-all duration-200');

      // Value label on target year (2026)
      if (d.year === 2026) {
        g.append('text')
          .attr('x', cx)
          .attr('y', cy - 14)
          .attr('text-anchor', 'middle')
          .attr('font-size', '11px')
          .attr('font-weight', '700')
          .attr('fill', primaryColor)
          .text(
            activeMetric === 'carbon'
              ? `${d.carbonTotalMT.toLocaleString()} MT`
              : activeMetric === 'waste'
              ? `${d.wasteTotalDivertedMT.toLocaleString()} MT`
              : `${(d.plasticUnitsReplacedK / 1000).toFixed(2)}M`
          );
      }

      // Invisible larger target for smooth mouse/touch hover
      g.append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', 24)
        .attr('fill', 'transparent')
        .attr('cursor', 'pointer')
        .on('mouseenter', () => {
          setSelectedYearHover(d);
          point.attr('r', 7).attr('fill', glowColor);
        })
        .on('mouseleave', () => {
          point.attr('r', 5).attr('fill', '#FFFFFF');
        });
    });

    // X Axis
    const xAxis = d3.axisBottom(xScale);
    const xAxisGroup = g
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    xAxisGroup
      .selectAll('text')
      .attr('font-size', '11px')
      .attr('font-weight', '600')
      .attr('fill', '#475467')
      .attr('dy', '1.1em');

    xAxisGroup.selectAll('line').attr('stroke', '#D0D5DD');
    xAxisGroup.select('.domain').attr('stroke', '#D0D5DD');

    // Y Axis
    const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat((val) => {
      const num = Number(val);
      if (activeMetric === 'plastic') {
        return num >= 1000 ? `${(num / 1000).toFixed(1)}M` : `${num}k`;
      }
      return num >= 1000 ? `${(num / 1000).toFixed(1)}k` : `${num}`;
    });

    const yAxisGroup = g.append('g').call(yAxis);
    yAxisGroup
      .selectAll('text')
      .attr('font-size', '11px')
      .attr('font-weight', '500')
      .attr('fill', '#475467');

    yAxisGroup.selectAll('line').attr('stroke', '#D0D5DD');
    yAxisGroup.select('.domain').remove();

    // Axis Units Label
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', -48)
      .attr('x', -innerHeight / 2)
      .attr('text-anchor', 'middle')
      .attr('font-size', '10px')
      .attr('font-weight', '700')
      .attr('letter-spacing', '0.05em')
      .attr('fill', '#667085')
      .text(
        activeMetric === 'carbon'
          ? 'METRIC TONS (MT) CO₂e ABATED'
          : activeMetric === 'waste'
          ? 'METRIC TONS (MT) AGRO-WASTE DIVERTED'
          : 'THOUSAND UNITS OF PLASTIC DISPLACED'
      );
  }, [activeMetric, activePillarFilter]);

  // ---------------------------------------------------------
  // D3 CIRCULAR DONUT CHART RENDERING (WASTE DIVERSION STREAMS)
  // ---------------------------------------------------------
  useEffect(() => {
    if (!donutSvgRef.current) return;

    const svg = d3.select(donutSvgRef.current);
    svg.selectAll('*').remove();

    const width = 280;
    const height = 280;
    const radius = Math.min(width, height) / 2;
    const innerRadius = radius * 0.62;

    svg.attr('viewBox', `0 0 ${width} ${height}`);

    const g = svg
      .append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);

    const pie = d3
      .pie<WasteSourceItem>()
      .value((d) => d.metricTons)
      .sort(null)
      .padAngle(0.035);

    const arc = d3
      .arc<d3.PieArcDatum<WasteSourceItem>>()
      .innerRadius(innerRadius)
      .outerRadius(radius - 10)
      .cornerRadius(4);

    const arcHover = d3
      .arc<d3.PieArcDatum<WasteSourceItem>>()
      .innerRadius(innerRadius - 3)
      .outerRadius(radius - 2)
      .cornerRadius(5);

    const arcs = g
      .selectAll('.arc')
      .data(pie(wasteDiversionSources))
      .enter()
      .append('g')
      .attr('class', 'arc');

    arcs
      .append('path')
      .attr('d', (d) =>
        d.data.id === selectedWasteSource.id ? arcHover(d) : arc(d)
      )
      .attr('fill', (d) => d.data.color)
      .attr('stroke', '#FFFFFF')
      .attr('stroke-width', 2)
      .attr('cursor', 'pointer')
      .attr('class', 'transition-all duration-200')
      .on('mouseenter', (_, d) => {
        setSelectedWasteSource(d.data);
      });

    // Center Summary Labels
    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '-0.3em')
      .attr('font-size', '20px')
      .attr('font-weight', '800')
      .attr('fill', '#081A33')
      .text(`${selectedWasteSource.percentage}%`);

    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.2em')
      .attr('font-size', '10px')
      .attr('font-weight', '700')
      .attr('fill', '#667085')
      .attr('letter-spacing', '0.04em')
      .text(`${selectedWasteSource.metricTons.toLocaleString()} MT`);

    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '2.6em')
      .attr('font-size', '9px')
      .attr('font-weight', '600')
      .attr('fill', selectedWasteSource.color)
      .text('DIVERTED');
  }, [selectedWasteSource]);

  return (
    <section
      id="sustainability-dashboard"
      className="py-24 bg-white border-b border-[#E4E7EC] relative overflow-hidden"
    >
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#43845B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C5A04A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#234D39]/10 text-[#234D39] text-xs font-bold tracking-widest uppercase mb-4">
            <Leaf className="w-3.5 h-3.5 text-[#234D39]" />
            <span>Circular Bio-Economy Metrics · D3 ESG Telemetry</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#081A33] tracking-tight">
            Sustainability Impact Dashboard
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475467] leading-relaxed">
            Quantifying verified carbon footprint abatement, agricultural residue upcycling, and landfill waste diversion. 
            Synthesizing telemetry across <span className="font-semibold text-[#234D39]">Pillar 04 (Agronomy & Indus Basin Cultivation)</span> and{' '}
            <span className="font-semibold text-[#102B52]">Pillars 02 & 03 (Finished Products & Industrial Bio-Refinery)</span>.
          </p>
        </div>

        {/* Executive Metric Cards (4 High-Level Impact Telemetry Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Card 1: Carbon Footprint Abatement */}
          <div className="bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl p-6 relative overflow-hidden hover:border-[#43845B]/60 transition-all shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-wider text-[#234D39] uppercase">
                Carbon Abatement
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#234D39]/10 flex items-center justify-center text-[#234D39]">
                <TrendingDown className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#081A33]">14,850+</span>
              <span className="text-sm font-semibold text-[#475467]">MT CO₂e</span>
            </div>
            <p className="mt-2 text-xs text-[#667085] leading-relaxed">
              Sequestered via Indus Basin aloe cultivation & avoided through bagasse biopolymer substitution.
            </p>
            <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#234D39] font-medium">
              <span>vs 2022 Baseline</span>
              <span className="font-bold flex items-center gap-1">
                +1,934% <TrendingUp className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Card 2: Agro-Residue Diverted */}
          <div className="bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl p-6 relative overflow-hidden hover:border-[#C5A04A]/60 transition-all shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-wider text-[#977322] uppercase">
                Agro-Waste Diverted
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#C5A04A]/15 flex items-center justify-center text-[#977322]">
                <Recycle className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#081A33]">8,240</span>
              <span className="text-sm font-semibold text-[#475467]">Metric Tons</span>
            </div>
            <p className="mt-2 text-xs text-[#667085] leading-relaxed">
              Sugarcane bagasse, wheat straw, and crop stubble rescued from open combustion and diverted to tableware.
            </p>
            <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#977322] font-medium">
              <span>Zero-Burn Efficiency</span>
              <span className="font-bold">94.2% In-Situ</span>
            </div>
          </div>

          {/* Card 3: Fossil Plastics Displaced */}
          <div className="bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl p-6 relative overflow-hidden hover:border-[#102B52]/60 transition-all shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-wider text-[#102B52] uppercase">
                Single-Use Plastics
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#102B52]/10 flex items-center justify-center text-[#102B52]">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#081A33]">3.42M</span>
              <span className="text-sm font-semibold text-[#475467]">Units Displaced</span>
            </div>
            <p className="mt-2 text-xs text-[#667085] leading-relaxed">
              Styrofoam clamshells, PE carry bags, and single-use hotel mini bottles replaced by Grade 304 refill loops.
            </p>
            <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#102B52] font-medium">
              <span>Microplastic Elimination</span>
              <span className="font-bold">100% Certified</span>
            </div>
          </div>

          {/* Card 4: Soil Health & Reclaimed Land */}
          <div className="bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl p-6 relative overflow-hidden hover:border-[#43845B]/60 transition-all shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold tracking-wider text-[#234D39] uppercase">
                Regenerative Acreage
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#43845B]/10 flex items-center justify-center text-[#43845B]">
                <Sprout className="w-5 h-5" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-[#081A33]">4,600+</span>
              <span className="text-sm font-semibold text-[#475467]">Hectares</span>
            </div>
            <p className="mt-2 text-xs text-[#667085] leading-relaxed">
              Cultivated with organic Aloe Vera, treated with Bio-Tablets & rhizosphere biofertilizers across the Indus basin.
            </p>
            <div className="mt-4 pt-3 border-t border-[#E4E7EC] flex items-center justify-between text-xs text-[#43845B] font-medium">
              <span>Runoff Nitrate Cut</span>
              <span className="font-bold">-48% Chemical</span>
            </div>
          </div>

        </div>

        {/* Main D3 Visualizations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-16">
          
          {/* LEFT: Multi-Stream Longitudinal Trajectory (D3 Area/Line Chart) */}
          <div className="lg:col-span-8 min-w-0 bg-[#FAF9F5] border border-[#E4E7EC] rounded-3xl p-4 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              {/* Chart Top Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E7EC]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#234D39] shrink-0" />
                    <h3 className="text-base sm:text-lg font-bold text-[#081A33]">
                      Dynamic Impact Trajectory (2022 – 2027 Projected)
                    </h3>
                  </div>
                  <p className="text-xs text-[#667085] mt-1">
                    Interactive D3 rendering comparing Agricultural Sequestration vs Industrial Bio-Refinery Offsets.
                  </p>
                </div>

                {/* Metric Selector Tabs */}
                <div className="flex flex-wrap items-center bg-white border border-[#D0D5DD] p-1 rounded-xl text-xs font-semibold self-start sm:self-auto max-w-full">
                  <button
                    onClick={() => setActiveMetric('carbon')}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      activeMetric === 'carbon'
                        ? 'bg-[#234D39] text-white shadow-sm'
                        : 'text-[#475467] hover:text-[#081A33]'
                    }`}
                  >
                    Carbon (MT CO₂e)
                  </button>
                  <button
                    onClick={() => setActiveMetric('waste')}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      activeMetric === 'waste'
                        ? 'bg-[#C5A04A] text-white shadow-sm'
                        : 'text-[#475467] hover:text-[#081A33]'
                    }`}
                  >
                    Waste Diverted (MT)
                  </button>
                  <button
                    onClick={() => setActiveMetric('plastic')}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                      activeMetric === 'plastic'
                        ? 'bg-[#102B52] text-white shadow-sm'
                        : 'text-[#475467] hover:text-[#081A33]'
                    }`}
                  >
                    Plastics Displaced
                  </button>
                </div>
              </div>

              {/* Sub-Filter: Pillar Contribution */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 pb-2 text-xs">
                <div className="flex flex-wrap items-center gap-2 max-w-full">
                  <span className="font-bold text-[#344054]">View Pillar:</span>
                  <div className="inline-flex flex-wrap rounded-lg border border-[#D0D5DD] bg-white p-0.5 max-w-full">
                    <button
                      onClick={() => setActivePillarFilter('combined')}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                        activePillarFilter === 'combined'
                          ? 'bg-[#081A33] text-white'
                          : 'text-[#667085] hover:text-[#081A33]'
                      }`}
                    >
                      Combined System
                    </button>
                    <button
                      onClick={() => setActivePillarFilter('agri')}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                        activePillarFilter === 'agri'
                          ? 'bg-[#C5A04A] text-white'
                          : 'text-[#667085] hover:text-[#081A33]'
                      }`}
                    >
                      Agri Pillar (04)
                    </button>
                    <button
                      onClick={() => setActivePillarFilter('mfg')}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                        activePillarFilter === 'mfg'
                          ? 'bg-[#234D39] text-white'
                          : 'text-[#667085] hover:text-[#081A33]'
                      }`}
                    >
                      Bio-Refinery Pillar (03)
                    </button>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex items-center gap-4 text-[11px] text-[#475467]">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor:
                          activeMetric === 'carbon'
                            ? '#234D39'
                            : activeMetric === 'waste'
                            ? '#C5A04A'
                            : '#102B52',
                      }}
                    />
                    <span className="font-medium">Primary Total Trajectory</span>
                  </div>
                  {activePillarFilter === 'combined' && activeMetric !== 'plastic' && (
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-0.5 bg-[#C5A04A] border-t border-dashed border-[#C5A04A]" />
                      <span className="font-medium text-[#977322]">Agri Share (Pillar 04)</span>
                    </div>
                  )}
                </div>
              </div>

              {/* D3 SVG Container */}
              <div className="w-full relative mt-2 overflow-x-auto pb-1">
                <div className="min-w-[500px] sm:min-w-0">
                  <svg
                    ref={trendSvgRef}
                    className="w-full h-auto overflow-visible select-none"
                  />
                </div>
              </div>
            </div>

            {/* Hovered / Focused Milestone Inspection Bar */}
            <div className="mt-4 pt-4 border-t border-[#E4E7EC] bg-white rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                  Active Data Point / Milestone
                </span>
                <div className="font-bold text-[#081A33] text-sm flex flex-wrap items-center gap-2 mt-0.5">
                  <span>{selectedYearHover?.period || '2026 Target Milestones'}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#234D39]/10 text-[#234D39]">
                    Verified Audit Level
                  </span>
                </div>
                <p className="text-[#475467] text-xs mt-0.5">
                  {selectedYearHover?.milestone ||
                    'Indus Basin Green Corridor & EU Bio-Packaging Export Scale'}
                </p>
              </div>

              <div className="flex items-center gap-4 text-left sm:text-right shrink-0">
                <div>
                  <div className="text-[10px] text-[#667085] uppercase">Carbon Avoided</div>
                  <div className="font-bold text-[#234D39] text-sm">
                    {selectedYearHover?.carbonTotalMT.toLocaleString() || '14,850'} MT
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#667085] uppercase">Waste Diverted</div>
                  <div className="font-bold text-[#C5A04A] text-sm">
                    {selectedYearHover?.wasteTotalDivertedMT.toLocaleString() || '8,240'} MT
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Circular Waste Diversion Breakdown (D3 Donut + Interactive Details) */}
          <div className="lg:col-span-4 min-w-0 bg-[#FAF9F5] border border-[#E4E7EC] rounded-3xl p-4 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center gap-2 pb-4 border-b border-[#E4E7EC]">
                <PieIcon className="w-4 h-4 text-[#C5A04A]" />
                <h3 className="text-lg font-bold text-[#081A33]">
                  Waste Stream Diversion Mix
                </h3>
              </div>
              <p className="text-xs text-[#667085] mt-2 mb-4">
                Origin breakdown of 8,240 MT upcycled biomass and prevented municipal solid waste.
              </p>

              {/* D3 Donut Chart */}
              <div className="flex justify-center my-2">
                <svg
                  ref={donutSvgRef}
                  className="w-56 h-56 select-none overflow-visible"
                />
              </div>

              {/* Interactive Slices Selector / Legend */}
              <div className="space-y-1.5 mt-2">
                {wasteDiversionSources.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedWasteSource(item)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between text-xs ${
                      selectedWasteSource.id === item.id
                        ? 'border-[#081A33] bg-white shadow-xs'
                        : 'border-transparent hover:bg-white/60 text-[#475467]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-semibold text-[#081A33] truncate max-w-[150px]">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono">
                      <span className="font-bold text-[#081A33]">{item.percentage}%</span>
                      <span className="text-[#667085] text-[11px]">
                        ({item.metricTons.toLocaleString()} MT)
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Stream Detail Card */}
            <div className="mt-6 p-3.5 bg-white border border-[#E4E7EC] rounded-2xl text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#081A33]">{selectedWasteSource.name}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#234D39]/10 text-[#234D39]">
                  {selectedWasteSource.pillar.split('·')[0]}
                </span>
              </div>
              <div className="text-[#475467]">
                <strong className="text-[#081A33]">Diverted from:</strong> {selectedWasteSource.divertedFrom}
              </div>
              <div className="text-[#475467]">
                <strong className="text-[#081A33]">Beneficial Product:</strong> {selectedWasteSource.beneficialEndUse}
              </div>
              <div className="text-[#234D39] font-medium pt-1 border-t border-[#F2F4F7]">
                {selectedWasteSource.co2eAvoidanceFactor}
              </div>
            </div>
          </div>

        </div>
        
        {/* INTERACTIVE BIO-REFINERY WATER CONSERVATION TELEMETRY (RECHARTS) */}
        <div id="water-conservation" className="mb-16 scroll-mt-24">
          <BioRefineryWaterChart onOpenInquiry={onOpenInquiry} />
        </div>

        {/* ENTERPRISE SCENARIO IMPACT CALCULATOR */}
        <div className="bg-[#102B52] text-white rounded-3xl p-5 sm:p-10 lg:p-12 mb-14 shadow-xl relative overflow-hidden">
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E4CB83] text-xs font-bold tracking-widest uppercase mb-3">
                <Sliders className="w-3.5 h-3.5 text-[#E4CB83]" />
                <span>Enterprise Procurement ESG Simulator</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Simulate Your Organization’s Environmental Return
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#D0D5DD] leading-relaxed">
                Adjust procurement inputs below to project your annual Scope 3 GHG reductions, 
                landfill diversion volume, and fossil plastic replacement across Cropix’s verified circular pathways.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Sliders Input Column */}
              <div className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0">
                
                {/* Input 1: Sugarcane Bagasse Crockery */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#E4CB83] flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5" />
                      Sugarcane Bagasse Crockery & Trays
                    </label>
                    <span className="text-sm font-black text-white font-mono">
                      {simTablewareTons} Metric Tons / year
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    step="5"
                    value={simTablewareTons}
                    onChange={(e) => setSimTablewareTons(Number(e.target.value))}
                    className="w-full accent-[#C5A04A] bg-white/20 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#98A2B3] mt-1">
                    <span>5 MT (SME Cafe / Catering)</span>
                    <span>100 MT (Retail Chain)</span>
                    <span>200 MT (Institutional Foodservice)</span>
                  </div>
                </div>

                {/* Input 2: Compostable Bio-Bags */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#8BAE92] flex items-center gap-2">
                      <Recycle className="w-3.5 h-3.5" />
                      Compostable Bio-Bags & Films
                    </label>
                    <span className="text-sm font-black text-white font-mono">
                      {simBioBagsThousand.toLocaleString()}k Bags / year
                    </span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="1000"
                    step="20"
                    value={simBioBagsThousand}
                    onChange={(e) => setSimBioBagsThousand(Number(e.target.value))}
                    className="w-full accent-[#43845B] bg-white/20 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#98A2B3] mt-1">
                    <span>20k (Boutique)</span>
                    <span>500k (Supermarket Network)</span>
                    <span>1.0M (National Logistics)</span>
                  </div>
                </div>

                {/* Input 3: Farm Acreage using Biofertilizers & Aloe Inoculants */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#98A2B3] flex items-center gap-2">
                      <Sprout className="w-3.5 h-3.5" />
                      Regenerative Bio-Fertilized Farm Acreage
                    </label>
                    <span className="text-sm font-black text-white font-mono">
                      {simAgriAcres} Acres
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    value={simAgriAcres}
                    onChange={(e) => setSimAgriAcres(Number(e.target.value))}
                    className="w-full accent-[#E4CB83] bg-white/20 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#98A2B3] mt-1">
                    <span>10 Acres (Pilot Trial)</span>
                    <span>500 Acres (Commercial Estate)</span>
                    <span>1,000 Acres (Grower Cooperative)</span>
                  </div>
                </div>

                {/* Input 4: Stainless Steel 304 Refill Dispenser Rooms */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#98A2B3] flex items-center gap-2">
                      <Factory className="w-3.5 h-3.5" />
                      Hospitality Grade 304 Refill Dispensers
                    </label>
                    <span className="text-sm font-black text-white font-mono">
                      {simDispenserRooms} Guest Rooms / Facilities
                    </span>
                  </div>
                  <input
                    type="range"
                    min="25"
                    max="1500"
                    step="25"
                    value={simDispenserRooms}
                    onChange={(e) => setSimDispenserRooms(Number(e.target.value))}
                    className="w-full accent-[#60A5FA] bg-white/20 rounded-lg h-2 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-[#98A2B3] mt-1">
                    <span>25 Rooms (Eco Lodge)</span>
                    <span>500 Rooms (Resort Hotel)</span>
                    <span>1,500 Rooms (Hotel Portfolio)</span>
                  </div>
                </div>

              </div>

              {/* Simulation Result Output Box */}
              <div className="lg:col-span-5 bg-white/10 border border-white/20 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
                <span className="text-xs font-bold tracking-widest uppercase text-[#E4CB83]">
                  Projected Environmental Dividends
                </span>
                <div className="mt-4 pb-6 border-b border-white/10">
                  <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    {calculatedCarbonAbatementMT}{' '}
                    <span className="text-xl font-bold text-[#E4CB83]">MT CO₂e</span>
                  </div>
                  <p className="text-xs text-[#D0D5DD] mt-1">
                    Net greenhouse gas emissions abated per year under ISO 14064 methodology.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 py-6 border-b border-white/10 text-xs">
                  <div>
                    <div className="text-[#98A2B3]">Waste Rescued</div>
                    <div className="text-xl font-black text-white mt-1">
                      {calculatedWasteDivertedMT} MT
                    </div>
                    <div className="text-[10px] text-[#D0D5DD]">Agro-residues & plastics</div>
                  </div>
                  <div>
                    <div className="text-[#98A2B3]">Plastic Displaced</div>
                    <div className="text-xl font-black text-[#8BAE92] mt-1">
                      {calculatedPlasticSavedKg.toLocaleString()} kg
                    </div>
                    <div className="text-[10px] text-[#D0D5DD]">Virgin polymers eliminated</div>
                  </div>
                  <div className="col-span-2 pt-2">
                    <div className="text-[#98A2B3]">Sequestration Equivalent</div>
                    <div className="text-sm font-bold text-[#E4CB83] mt-0.5 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#E4CB83]" />
                      Equivalent to {calculatedTreesEquiv.toLocaleString()} mature urban trees planted
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    onClick={() =>
                      onOpenInquiry(
                        `Custom ESG Impact Scope 3 Proposal (Simulation: ${calculatedCarbonAbatementMT} MT CO2e)`
                      )
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C5A04A] hover:bg-[#D4AF37] text-[#081A33] rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    <span>Request Custom ESG Audit & Contract</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[11px] text-center text-[#98A2B3]">
                    Includes certified Life Cycle Assessment (LCA) data report for Corporate CSR & EU CSRD reporting.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Methodology Standards & Audit Protocols */}
        <div className="border border-[#E4E7EC] rounded-2xl bg-[#FAF9F5] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#43845B]">
                <ShieldCheck className="w-4 h-4" />
                <span>Standardized Accounting & Compliance Frameworks</span>
              </div>
              <h4 className="text-base font-bold text-[#081A33]">
                Third-Party Verifiable Scope 1, 2, and 3 Carbon & Biomass Accounting
              </h4>
              <p className="text-xs text-[#667085] leading-relaxed">
                Our calculation models adhere to the <strong className="text-[#344054]">GHG Protocol Corporate Value Chain Standard</strong>, 
                incorporating cradle-to-gate comparative Life Cycle Assessments (LCAs) for molded bagasse fibers versus expanded polystyrene, 
                and IPCC Tier 2 emission factors for agricultural open-burning avoidance in the Indus Basin.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() =>
                  onOpenInquiry('Download Verified ESG Methodology & LCA Whitepaper (PDF)')
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#D0D5DD] hover:border-[#081A33] text-[#344054] hover:text-[#081A33] rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#234D39]" />
                <span>Methodology Whitepaper (PDF)</span>
              </button>

              <button
                onClick={() =>
                  onOpenInquiry('Institutional Carbon Credit & Offsetting Partnership')
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#234D39] hover:bg-[#1a3a2b] text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <span>Institutional Partnership</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Standards Badges Row */}
          <div className="mt-6 pt-6 border-t border-[#E4E7EC] flex flex-wrap items-center gap-6 text-xs text-[#667085]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#43845B]" />
              <span className="font-semibold text-[#344054]">ISO 14064-1:2018</span> Carbon Footprint Quantification
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A04A]" />
              <span className="font-semibold text-[#344054]">EN 13432</span> Industrial & Home Compostability Standard
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#102B52]" />
              <span className="font-semibold text-[#344054]">Ellen MacArthur Foundation</span> Global Commitment Benchmark
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#234D39]" />
              <span className="font-semibold text-[#344054]">USDA BioPreferred®</span> Certified Biobased Content Pathways
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
