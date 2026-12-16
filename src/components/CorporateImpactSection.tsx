import React, { useState, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import {
  TrendingUp,
  Globe2,
  Users,
  Leaf,
  BarChart3,
  PieChart as PieIcon,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Layers,
  Calendar,
  CheckCircle2,
  Activity,
} from 'lucide-react';

interface MetricPoint {
  period: string;
  year: number;
  marketsReached: number;
  farmersSupported: number;
  botanicalVolumeMT: number;
  residueDivertedMT: number;
}

const historicalData: MetricPoint[] = [
  { period: '2022 Q2', year: 2022, marketsReached: 2, farmersSupported: 120, botanicalVolumeMT: 45, residueDivertedMT: 30 },
  { period: '2023 Q1', year: 2023, marketsReached: 4, farmersSupported: 280, botanicalVolumeMT: 110, residueDivertedMT: 95 },
  { period: '2023 Q4', year: 2023.75, marketsReached: 6, farmersSupported: 460, botanicalVolumeMT: 220, residueDivertedMT: 210 },
  { period: '2024 Q2', year: 2024.25, marketsReached: 9, farmersSupported: 720, botanicalVolumeMT: 390, residueDivertedMT: 430 },
  { period: '2025 Q1', year: 2025, marketsReached: 12, farmersSupported: 1050, botanicalVolumeMT: 580, residueDivertedMT: 760 },
  { period: '2025 Q4', year: 2025.75, marketsReached: 16, farmersSupported: 1420, botanicalVolumeMT: 840, residueDivertedMT: 1150 },
  { period: '2026 Target', year: 2026.5, marketsReached: 22, farmersSupported: 1950, botanicalVolumeMT: 1200, residueDivertedMT: 1680 },
];

const botanicalDistribution = [
  { name: 'Aloe Vera Gel & Extracts', value: 42, color: '#43845B' },
  { name: 'Moringa Leaf & Seeds', value: 24, color: '#C5A04A' },
  { name: 'Neem Kernel & Oil', value: 18, color: '#234D39' },
  { name: 'Lemongrass & Aromatics', value: 16, color: '#E4CB83' },
];

interface TrajectoryPoint {
  period: string;
  yearNum: number;
  bioRefineryMT: number;
  botanicalMT: number;
  bioRefineryRevUSD: number; // In Millions USD
  botanicalRevUSD: number;   // In Millions USD
  milestone?: string;
}

const projectedGrowthData: TrajectoryPoint[] = [
  {
    period: '2026 H1',
    yearNum: 2026.0,
    bioRefineryMT: 750,
    botanicalMT: 620,
    bioRefineryRevUSD: 1.15,
    botanicalRevUSD: 1.60,
    milestone: 'Phase I Automated Bagasse Molding Lines',
  },
  {
    period: '2026 H2',
    yearNum: 2026.5,
    bioRefineryMT: 1550,
    botanicalMT: 980,
    bioRefineryRevUSD: 2.30,
    botanicalRevUSD: 2.50,
    milestone: 'EU Food Contact & Halal Certification',
  },
  {
    period: '2027 H1',
    yearNum: 2027.0,
    bioRefineryMT: 2900,
    botanicalMT: 1450,
    bioRefineryRevUSD: 4.40,
    botanicalRevUSD: 3.80,
    milestone: 'Contract Farming Network: 2,500+ Acres',
  },
  {
    period: '2027 H2',
    yearNum: 2027.5,
    bioRefineryMT: 4800,
    botanicalMT: 2100,
    bioRefineryRevUSD: 7.20,
    botanicalRevUSD: 5.40,
    milestone: 'North America Direct Distribution Hub',
  },
  {
    period: '2028 H1',
    yearNum: 2028.0,
    bioRefineryMT: 7400,
    botanicalMT: 2950,
    bioRefineryRevUSD: 11.20,
    botanicalRevUSD: 7.60,
    milestone: 'High-Purity Bioactive Extraction Expansion',
  },
  {
    period: '2028 H2',
    yearNum: 2028.5,
    bioRefineryMT: 10500,
    botanicalMT: 3900,
    bioRefineryRevUSD: 16.00,
    botanicalRevUSD: 10.20,
    milestone: '14,400 MT Cumulative Zero-Waste Run-Rate',
  },
];

interface CorporateImpactProps {
  onOpenInquiry: (topic?: string) => void;
}

type SelectedMetric = 'botanicalVolumeMT' | 'farmersSupported' | 'marketsReached' | 'residueDivertedMT';

export const CorporateImpactSection: React.FC<CorporateImpactProps> = ({ onOpenInquiry }) => {
  const [selectedMetric, setSelectedMetric] = useState<SelectedMetric>('botanicalVolumeMT');
  const [hoveredPoint, setHoveredPoint] = useState<MetricPoint | null>(null);
  const [hoveredSlice, setHoveredSlice] = useState<typeof botanicalDistribution[0] | null>(null);

  // 3-Year Multi-line projection chart state
  const [trajectoryMetric, setTrajectoryMetric] = useState<'volume' | 'revenue'>('volume');
  const [hoveredTrajectoryPoint, setHoveredTrajectoryPoint] = useState<TrajectoryPoint | null>(null);

  const chartRef = useRef<SVGSVGElement | null>(null);
  const donutRef = useRef<SVGSVGElement | null>(null);
  const multiLineRef = useRef<SVGSVGElement | null>(null);

  const metricMeta: Record<SelectedMetric, { label: string; unit: string; color: string; desc: string }> = {
    botanicalVolumeMT: {
      label: 'Botanical Resource Volume',
      unit: 'Metric Tons (MT)',
      color: '#43845B',
      desc: 'Annualized volume of harvested, stabilized, and processed botanical raw materials (Aloe Vera, Moringa, Neem).',
    },
    farmersSupported: {
      label: 'Farmers Supported',
      unit: 'Growers & Smallholders',
      color: '#C5A04A',
      desc: 'Agricultural households engaged in sustainable contract cultivation and certified organic harvesting practices.',
    },
    marketsReached: {
      label: 'Markets Reached',
      unit: 'Trade Corridors & Jurisdictions',
      color: '#102B52',
      desc: 'Active commercial export conduits and domestic wholesale distribution territories serviced.',
    },
    residueDivertedMT: {
      label: 'Agro-Residue Diverted',
      unit: 'Tons Upcycled',
      color: '#234D39',
      desc: 'Agricultural crop waste (bagasse, wheat straw) diverted from field burning into bio-refinery molded fiber tableware.',
    },
  };

  // D3 Area/Line Chart Render (Historical)
  useEffect(() => {
    if (!chartRef.current) return;

    const svg = d3.select(chartRef.current);
    svg.selectAll('*').remove();

    const width = 640;
    const height = 300;
    const margin = { top: 25, right: 30, bottom: 40, left: 55 };

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X Scale
    const xScale = d3
      .scalePoint()
      .domain(historicalData.map((d) => d.period))
      .range([0, innerWidth])
      .padding(0.1);

    // Y Scale
    const maxVal = d3.max(historicalData, (d) => d[selectedMetric]) || 100;
    const yScale = d3
      .scaleLinear()
      .domain([0, maxVal * 1.15])
      .range([innerHeight, 0])
      .nice();

    // Gradients
    const defs = svg.append('defs');
    const areaGradId = `areaGrad-${selectedMetric}`;
    const grad = defs
      .append('linearGradient')
      .attr('id', areaGradId)
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    const currentColor = metricMeta[selectedMetric].color;

    grad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', currentColor)
      .attr('stop-opacity', 0.4);

    grad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', currentColor)
      .attr('stop-opacity', 0.0);

    // Grid lines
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
      .attr('stroke-dasharray', '3 3')
      .attr('stroke-opacity', 0.8);

    g.select('.grid .domain').remove();

    // Area
    const area = d3
      .area<MetricPoint>()
      .x((d) => xScale(d.period) || 0)
      .y0(innerHeight)
      .y1((d) => yScale(d[selectedMetric]))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(historicalData)
      .attr('fill', `url(#${areaGradId})`)
      .attr('d', area);

    // Line
    const line = d3
      .line<MetricPoint>()
      .x((d) => xScale(d.period) || 0)
      .y((d) => yScale(d[selectedMetric]))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(historicalData)
      .attr('fill', 'none')
      .attr('stroke', currentColor)
      .attr('stroke-width', 3)
      .attr('stroke-linecap', 'round')
      .attr('d', line);

    // Axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat(d3.format('~s'));

    const xAxisGroup = g
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    xAxisGroup.select('.domain').attr('stroke', '#CBD5E1');
    xAxisGroup.selectAll('.tick line').attr('stroke', '#CBD5E1');
    xAxisGroup
      .selectAll('.tick text')
      .attr('font-size', '11px')
      .attr('fill', '#64748B')
      .attr('dy', '10px');

    const yAxisGroup = g.append('g').call(yAxis);
    yAxisGroup.select('.domain').attr('stroke', '#CBD5E1');
    yAxisGroup.selectAll('.tick line').remove();
    yAxisGroup
      .selectAll('.tick text')
      .attr('font-size', '11px')
      .attr('fill', '#64748B')
      .attr('dx', '-6px');

    // Data points & Interactions
    historicalData.forEach((d) => {
      const cx = xScale(d.period) || 0;
      const cy = yScale(d[selectedMetric]);
      const isHovered = hoveredPoint?.period === d.period;

      const circle = g
        .append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', isHovered ? 7 : 4.5)
        .attr('fill', isHovered ? '#102B52' : '#FFFFFF')
        .attr('stroke', currentColor)
        .attr('stroke-width', isHovered ? 3 : 2)
        .attr('class', 'cursor-pointer transition-all duration-200');

      // Invisible larger target for smooth hover
      g.append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', 18)
        .attr('fill', 'transparent')
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => setHoveredPoint(d))
        .on('mouseleave', () => setHoveredPoint(null));
    });
  }, [selectedMetric, hoveredPoint]);

  // D3 Donut Chart Render (Botanical Mix)
  useEffect(() => {
    if (!donutRef.current) return;

    const svg = d3.select(donutRef.current);
    svg.selectAll('*').remove();

    const width = 240;
    const height = 240;
    const radius = Math.min(width, height) / 2;

    const g = svg
      .append('g')
      .attr('transform', `translate(${width / 2},${height / 2})`);

    const pie = d3
      .pie<typeof botanicalDistribution[0]>()
      .value((d) => d.value)
      .sort(null);

    const arc = d3
      .arc<d3.PieArcDatum<typeof botanicalDistribution[0]>>()
      .innerRadius(radius * 0.62)
      .outerRadius(radius * 0.92)
      .cornerRadius(4);

    const hoverArc = d3
      .arc<d3.PieArcDatum<typeof botanicalDistribution[0]>>()
      .innerRadius(radius * 0.60)
      .outerRadius(radius * 0.98)
      .cornerRadius(5);

    const arcs = g
      .selectAll('.arc')
      .data(pie(botanicalDistribution))
      .enter()
      .append('g')
      .attr('class', 'arc cursor-pointer');

    arcs
      .append('path')
      .attr('d', (d) =>
        hoveredSlice?.name === d.data.name ? hoverArc(d) : arc(d)
      )
      .attr('fill', (d) => d.data.color)
      .attr('stroke', '#FFFFFF')
      .attr('stroke-width', 2.5)
      .on('mouseenter', (_, d) => setHoveredSlice(d.data))
      .on('mouseleave', () => setHoveredSlice(null));
  }, [hoveredSlice]);

  // D3 Multi-Line Chart Render (3-Year Projected Growth: Bio-Refinery vs. Botanical Export)
  useEffect(() => {
    if (!multiLineRef.current) return;

    const svg = d3.select(multiLineRef.current);
    svg.selectAll('*').remove();

    const width = 760;
    const height = 320;
    const margin = { top: 30, right: 40, bottom: 45, left: 65 };

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X Scale (Periods)
    const xScale = d3
      .scalePoint()
      .domain(projectedGrowthData.map((d) => d.period))
      .range([0, innerWidth])
      .padding(0.15);

    // Determine max for Y Scale
    const isVolume = trajectoryMetric === 'volume';
    const maxBio = d3.max(projectedGrowthData, (d) => (isVolume ? d.bioRefineryMT : d.bioRefineryRevUSD)) || 10;
    const maxBotanical = d3.max(projectedGrowthData, (d) => (isVolume ? d.botanicalMT : d.botanicalRevUSD)) || 10;
    const maxY = Math.max(maxBio, maxBotanical) * 1.15;

    const yScale = d3
      .scaleLinear()
      .domain([0, maxY])
      .range([innerHeight, 0])
      .nice();

    // Defs & Gradients
    const defs = svg.append('defs');

    // Bio-refinery area gradient (Emerald)
    const bioGrad = defs
      .append('linearGradient')
      .attr('id', 'bio-refinery-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    bioGrad.append('stop').attr('offset', '0%').attr('stop-color', '#43845B').attr('stop-opacity', 0.25);
    bioGrad.append('stop').attr('offset', '100%').attr('stop-color', '#43845B').attr('stop-opacity', 0.0);

    // Botanical area gradient (Gold)
    const botGrad = defs
      .append('linearGradient')
      .attr('id', 'botanical-export-grad')
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');
    botGrad.append('stop').attr('offset', '0%').attr('stop-color', '#C5A04A').attr('stop-opacity', 0.22);
    botGrad.append('stop').attr('offset', '100%').attr('stop-color', '#C5A04A').attr('stop-opacity', 0.0);

    // Subtle horizontal gridlines
    const yGrid = d3
      .axisLeft(yScale)
      .tickSize(-innerWidth)
      .tickFormat(() => '')
      .ticks(6);

    g.append('g')
      .attr('class', 'grid')
      .call(yGrid)
      .selectAll('line')
      .attr('stroke', '#E2E8F0')
      .attr('stroke-dasharray', '3 3')
      .attr('stroke-opacity', 0.7);

    g.select('.grid .domain').remove();

    // Area Generators
    const bioArea = d3
      .area<TrajectoryPoint>()
      .x((d) => xScale(d.period) || 0)
      .y0(innerHeight)
      .y1((d) => yScale(isVolume ? d.bioRefineryMT : d.bioRefineryRevUSD))
      .curve(d3.curveMonotoneX);

    const botArea = d3
      .area<TrajectoryPoint>()
      .x((d) => xScale(d.period) || 0)
      .y0(innerHeight)
      .y1((d) => yScale(isVolume ? d.botanicalMT : d.botanicalRevUSD))
      .curve(d3.curveMonotoneX);

    // Append Area Fills
    g.append('path')
      .datum(projectedGrowthData)
      .attr('fill', 'url(#bio-refinery-grad)')
      .attr('d', bioArea);

    g.append('path')
      .datum(projectedGrowthData)
      .attr('fill', 'url(#botanical-export-grad)')
      .attr('d', botArea);

    // Line Generators
    const bioLine = d3
      .line<TrajectoryPoint>()
      .x((d) => xScale(d.period) || 0)
      .y((d) => yScale(isVolume ? d.bioRefineryMT : d.bioRefineryRevUSD))
      .curve(d3.curveMonotoneX);

    const botLine = d3
      .line<TrajectoryPoint>()
      .x((d) => xScale(d.period) || 0)
      .y((d) => yScale(isVolume ? d.botanicalMT : d.botanicalRevUSD))
      .curve(d3.curveMonotoneX);

    // Append Lines
    // Line 1: Bio-Refinery (Emerald)
    g.append('path')
      .datum(projectedGrowthData)
      .attr('fill', 'none')
      .attr('stroke', '#43845B')
      .attr('stroke-width', 3)
      .attr('stroke-linecap', 'round')
      .attr('d', bioLine);

    // Line 2: Botanical Export (Gold)
    g.append('path')
      .datum(projectedGrowthData)
      .attr('fill', 'none')
      .attr('stroke', '#C5A04A')
      .attr('stroke-width', 3)
      .attr('stroke-linecap', 'round')
      .attr('d', botLine);

    // X Axis
    const xAxis = d3.axisBottom(xScale);
    const xAxisGroup = g
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    xAxisGroup.select('.domain').attr('stroke', '#CBD5E1');
    xAxisGroup.selectAll('.tick line').attr('stroke', '#CBD5E1');
    xAxisGroup
      .selectAll('.tick text')
      .attr('font-size', '11px')
      .attr('font-weight', '600')
      .attr('fill', '#475569')
      .attr('dy', '10px');

    // Y Axis
    const yAxis = d3
      .axisLeft(yScale)
      .ticks(5)
      .tickFormat((d) => (isVolume ? `${d3.format('~s')(+d)} MT` : `$${d3.format('.1f')(+d)}M`));

    const yAxisGroup = g.append('g').call(yAxis);
    yAxisGroup.select('.domain').attr('stroke', '#CBD5E1');
    yAxisGroup.selectAll('.tick line').remove();
    yAxisGroup
      .selectAll('.tick text')
      .attr('font-size', '11px')
      .attr('fill', '#64748B')
      .attr('dx', '-6px');

    // Vertical Guideline for hovered point
    if (hoveredTrajectoryPoint) {
      const hx = xScale(hoveredTrajectoryPoint.period) || 0;
      g.append('line')
        .attr('x1', hx)
        .attr('x2', hx)
        .attr('y1', 0)
        .attr('y2', innerHeight)
        .attr('stroke', '#102B52')
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '4 4')
        .attr('opacity', 0.5);
    }

    // Nodes for Bio-Refinery
    projectedGrowthData.forEach((d) => {
      const cx = xScale(d.period) || 0;
      const cy = yScale(isVolume ? d.bioRefineryMT : d.bioRefineryRevUSD);
      const isHovered = hoveredTrajectoryPoint?.period === d.period;

      g.append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', isHovered ? 6.5 : 4.5)
        .attr('fill', '#FFFFFF')
        .attr('stroke', '#43845B')
        .attr('stroke-width', isHovered ? 3 : 2)
        .attr('class', 'transition-all duration-150');
    });

    // Nodes for Botanical Export
    projectedGrowthData.forEach((d) => {
      const cx = xScale(d.period) || 0;
      const cy = yScale(isVolume ? d.botanicalMT : d.botanicalRevUSD);
      const isHovered = hoveredTrajectoryPoint?.period === d.period;

      g.append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', isHovered ? 6.5 : 4.5)
        .attr('fill', '#FFFFFF')
        .attr('stroke', '#C5A04A')
        .attr('stroke-width', isHovered ? 3 : 2)
        .attr('class', 'transition-all duration-150');
    });

    // Invisible Overlay Bars for Easy Hover Snapping
    projectedGrowthData.forEach((d) => {
      const cx = xScale(d.period) || 0;

      g.append('rect')
        .attr('x', cx - 35)
        .attr('y', 0)
        .attr('width', 70)
        .attr('height', innerHeight)
        .attr('fill', 'transparent')
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => setHoveredTrajectoryPoint(d))
        .on('mouseleave', () => setHoveredTrajectoryPoint(null));
    });

  }, [trajectoryMetric, hoveredTrajectoryPoint]);

  return (
    <section id="impact" className="py-24 bg-[#F8F7F2] border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#43845B] uppercase mb-2">
            <TrendingUp className="w-4 h-4 text-[#43845B]" />
            <span>Corporate Impact, Metrics & Projections</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
            Measured Scale.{' '}
            <span className="text-[#C5A04A]">Responsible Stewardship.</span>
          </h2>

          <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

          <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
            Cropix International operates across Pakistan's agricultural corridors with auditable supply chains.
            Our industrial bio-refinery and botanical export networks demonstrate quantifiable volume expansion
            paired with verifiable ESG farmer stewardship.
          </p>
        </div>

        {/* Impact Highlights Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          <div className="bg-white p-6 rounded-2xl border border-[#E4E7EC] hover:border-[#43845B] transition-all shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#43845B]/10 text-[#43845B] flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#43845B] uppercase tracking-wider">Botanicals</span>
            </div>
            <div className="text-3xl font-extrabold text-[#102B52] font-mono tabular-nums">1,200 MT</div>
            <div className="text-xs font-semibold text-[#102B52] mt-1">Processed Harvest Capacity</div>
            <div className="text-[11px] text-[#697586] mt-0.5">Cold-stabilized Aloe Vera, Moringa & Neem</div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E4E7EC] hover:border-[#C5A04A] transition-all shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#C5A04A]/10 text-[#C5A04A] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#C5A04A] uppercase tracking-wider">Agronomy</span>
            </div>
            <div className="text-3xl font-extrabold text-[#102B52] font-mono tabular-nums">1,950+</div>
            <div className="text-xs font-semibold text-[#102B52] mt-1">Farmers Supported</div>
            <div className="text-[11px] text-[#697586] mt-0.5">Growers engaged across Indus Basin networks</div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E4E7EC] hover:border-[#102B52] transition-all shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#102B52]/10 text-[#102B52] flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#102B52] uppercase tracking-wider">Trade</span>
            </div>
            <div className="text-3xl font-extrabold text-[#102B52] font-mono tabular-nums">22</div>
            <div className="text-xs font-semibold text-[#102B52] mt-1">Markets & Corridors Reached</div>
            <div className="text-[11px] text-[#697586] mt-0.5">Maritime corridors & distribution hubs</div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E4E7EC] hover:border-[#234D39] transition-all shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#234D39]/10 text-[#234D39] flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-[#234D39] uppercase tracking-wider">Bio-Refinery</span>
            </div>
            <div className="text-3xl font-extrabold text-[#102B52] font-mono tabular-nums">1,680 MT</div>
            <div className="text-xs font-semibold text-[#102B52] mt-1">Residue Diverted</div>
            <div className="text-[11px] text-[#697586] mt-0.5">Wheat straw & bagasse upcycled into tableware</div>
          </div>

        </div>

        {/* 3-YEAR STRATEGIC GROWTH TRAJECTORY (BIO-REFINERY VS. BOTANICAL EXPORT) - D3 MULTI-LINE */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E4E7EC] shadow-sm mb-12">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E4E7EC]">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C5A04A] uppercase tracking-wider">
                <Activity className="w-4 h-4 text-[#43845B]" />
                <span>Strategic Horizon · 3-Year Comparative Projection (2026 – 2028)</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#102B52] mt-1">
                Projected Growth Trajectory: Bio-Refinery vs. Botanical Export
              </h3>
              <p className="text-xs sm:text-sm text-[#697586] mt-0.5 max-w-2xl">
                D3 multi-line visualization modeling operational capacity expansion, export container throughput, and division revenues across the Indus Basin ecosystem.
              </p>
            </div>

            {/* Trajectory Metric Toggle */}
            <div className="flex items-center gap-1.5 p-1 bg-[#F8F7F2] rounded-xl border border-[#E4E7EC] shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setTrajectoryMetric('volume')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  trajectoryMetric === 'volume'
                    ? 'bg-white text-[#102B52] shadow-xs border border-[#E4E7EC]'
                    : 'text-[#697586] hover:text-[#102B52]'
                }`}
              >
                Volume Trajectory (MT)
              </button>
              <button
                type="button"
                onClick={() => setTrajectoryMetric('revenue')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  trajectoryMetric === 'revenue'
                    ? 'bg-white text-[#102B52] shadow-xs border border-[#E4E7EC]'
                    : 'text-[#697586] hover:text-[#102B52]'
                }`}
              >
                Projected Revenue ($M USD)
              </button>
            </div>
          </div>

          {/* Interactive D3 Multi-Line SVG Canvas */}
          <div className="relative w-full overflow-x-auto">
            <svg
              ref={multiLineRef}
              viewBox="0 0 760 320"
              className="w-full h-auto min-w-[620px] select-none"
            />
          </div>

          {/* Division Legend & Hover Readout Strip */}
          <div className="mt-4 p-4 rounded-2xl bg-[#F8F7F2] border border-[#E4E7EC] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            
            {/* Division Legend */}
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-[#43845B] border-2 border-white shadow-2xs" />
                <span className="font-bold text-[#102B52]">Bio-Refinery Division</span>
                <span className="text-[#697586] text-[11px]">(Molded fiber tableware, bagasse, circular polymers)</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-full bg-[#C5A04A] border-2 border-white shadow-2xs" />
                <span className="font-bold text-[#102B52]">Botanical Export Division</span>
                <span className="text-[#697586] text-[11px]">(Aloe Vera 1X/10X, Moringa, Neem extracts)</span>
              </div>
            </div>

            {/* Hover Snapping Callout */}
            {hoveredTrajectoryPoint ? (
              <div className="flex flex-wrap items-center gap-3 bg-white px-3 py-1.5 rounded-xl border border-[#E4E7EC] shadow-2xs">
                <span className="font-bold text-[#102B52]">{hoveredTrajectoryPoint.period}:</span>
                <span className="text-[#43845B] font-semibold">
                  Bio-Refinery:{' '}
                  <strong>
                    {trajectoryMetric === 'volume'
                      ? `${hoveredTrajectoryPoint.bioRefineryMT.toLocaleString()} MT`
                      : `$${hoveredTrajectoryPoint.bioRefineryRevUSD.toFixed(2)}M`}
                  </strong>
                </span>
                <span className="text-[#C5A04A] font-semibold">
                  Botanicals:{' '}
                  <strong>
                    {trajectoryMetric === 'volume'
                      ? `${hoveredTrajectoryPoint.botanicalMT.toLocaleString()} MT`
                      : `$${hoveredTrajectoryPoint.botanicalRevUSD.toFixed(2)}M`}
                  </strong>
                </span>
                {hoveredTrajectoryPoint.milestone && (
                  <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    ★ {hoveredTrajectoryPoint.milestone}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-[#697586] italic text-[11px]">
                Hover across the timeline nodes to inspect divisional projections and industrial milestones.
              </span>
            )}
          </div>

          {/* Forward Projection KPI Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[#E4E7EC]">
            
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50/60 to-white border border-emerald-100">
              <div className="flex items-center justify-between text-xs font-bold text-[#43845B] uppercase mb-1">
                <span>Bio-Refinery Trajectory</span>
                <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px]">CAGR ~82%</span>
              </div>
              <div className="text-2xl font-extrabold text-[#102B52] font-mono">
                {trajectoryMetric === 'volume' ? '10,500 MT' : '$16.0M USD'}
              </div>
              <div className="text-xs text-[#697586] mt-1">
                2028 Target driven by bagasse molding automation, zero-waste pulping, and European eco-tableware supply contracts.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-amber-50/60 to-white border border-amber-100">
              <div className="flex items-center justify-between text-xs font-bold text-[#C5A04A] uppercase mb-1">
                <span>Botanical Export Trajectory</span>
                <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px]">CAGR ~58%</span>
              </div>
              <div className="text-2xl font-extrabold text-[#102B52] font-mono">
                {trajectoryMetric === 'volume' ? '3,900 MT' : '$10.2M USD'}
              </div>
              <div className="text-xs text-[#697586] mt-1">
                2028 Target propelled by high-acemannan spray-dried Aloe powder (200:1) and cold-pressed certified moringa seed oils.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200">
              <div className="flex items-center justify-between text-xs font-bold text-[#102B52] uppercase mb-1">
                <span>Combined Enterprise Output</span>
                <span className="bg-[#102B52] text-[#E4CB83] px-2 py-0.5 rounded text-[10px]">2028 Vision</span>
              </div>
              <div className="text-2xl font-extrabold text-[#102B52] font-mono">
                {trajectoryMetric === 'volume' ? '14,400 MT' : '$26.2M USD'}
              </div>
              <div className="text-xs text-[#697586] mt-1">
                Unified throughput bridging regenerative Indus agronomy, circular bio-packaging, and global commodity exports.
              </div>
            </div>

          </div>

        </div>

        {/* Visualizations Grid: Historical Trajectory (Left) + Donut Composition (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left Column: Interactive D3 Area Chart (Historical 2022-2026) */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-[#E4E7EC] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E4E7EC]">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#102B52]">
                    Operational History (2022–2026)
                  </h3>
                  <p className="text-xs text-[#697586] mt-0.5">
                    {metricMeta[selectedMetric].desc}
                  </p>
                </div>

                {/* Metric Selector Buttons */}
                <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8F7F2] rounded-xl border border-[#E4E7EC] shrink-0">
                  {(['botanicalVolumeMT', 'farmersSupported', 'marketsReached', 'residueDivertedMT'] as SelectedMetric[]).map(
                    (key) => (
                      <button
                        key={key}
                        onClick={() => setSelectedMetric(key)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                          selectedMetric === key
                            ? 'bg-white text-[#102B52] shadow-xs border border-[#E4E7EC]'
                            : 'text-[#697586] hover:text-[#102B52]'
                        }`}
                      >
                        {key === 'botanicalVolumeMT' && 'Botanicals (MT)'}
                        {key === 'farmersSupported' && 'Farmers'}
                        {key === 'marketsReached' && 'Markets'}
                        {key === 'residueDivertedMT' && 'Residue'}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* D3 Chart Container */}
              <div className="relative w-full overflow-x-auto">
                <svg
                  ref={chartRef}
                  viewBox="0 0 640 300"
                  className="w-full h-auto min-w-[500px]"
                />
              </div>

              {/* Data Point Hover Callout */}
              <div className="mt-4 p-3 rounded-xl bg-[#F8F7F2] border border-[#E4E7EC] flex items-center justify-between text-xs">
                {hoveredPoint ? (
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-[#102B52]">{hoveredPoint.period}:</span>
                    <span className="text-[#344054]">
                      {metricMeta[selectedMetric].label}:{' '}
                      <strong className="text-[#102B52] font-mono">
                        {hoveredPoint[selectedMetric].toLocaleString()}
                      </strong>{' '}
                      {metricMeta[selectedMetric].unit}
                    </span>
                  </div>
                ) : (
                  <span className="text-[#697586]">
                    Hover over chart data nodes to examine specific quarterly progression.
                  </span>
                )}
                <span className="text-[#C5A04A] font-semibold text-[11px]">
                  D3 Operational Engine
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: D3 Donut Chart Composition */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-[#E4E7EC] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E4E7EC]">
                <h3 className="text-lg font-bold text-[#102B52]">Botanical Mix</h3>
                <span className="text-[11px] font-semibold text-[#43845B] uppercase">Volume Ratio</span>
              </div>

              {/* Donut Chart with Center Label */}
              <div className="relative flex justify-center items-center my-4">
                <svg
                  ref={donutRef}
                  viewBox="0 0 240 240"
                  className="w-52 h-52 select-none"
                />
                <div className="absolute text-center pointer-events-none">
                  <div className="text-xl font-extrabold text-[#102B52] font-mono">
                    {hoveredSlice ? `${hoveredSlice.value}%` : '100%'}
                  </div>
                  <div className="text-[10px] text-[#697586] font-medium max-w-[80px] leading-tight">
                    {hoveredSlice ? hoveredSlice.name.split(' ')[0] : 'Total Harvest'}
                  </div>
                </div>
              </div>

              {/* Legend with Interactive Hover */}
              <div className="space-y-2 mt-4">
                {botanicalDistribution.map((item) => (
                  <div
                    key={item.name}
                    onMouseEnter={() => setHoveredSlice(item)}
                    onMouseLeave={() => setHoveredSlice(null)}
                    className={`p-2 rounded-lg flex items-center justify-between text-xs transition-colors cursor-pointer ${
                      hoveredSlice?.name === item.name
                        ? 'bg-[#F8F7F2] font-bold'
                        : 'text-[#344054]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.name}</span>
                    </div>
                    <span className="font-mono text-[#102B52] font-semibold">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E7EC] mt-4">
              <button
                onClick={() => onOpenInquiry('Botanical Supply & Impact Allocation')}
                className="w-full py-2.5 text-xs font-bold text-[#102B52] bg-[#F8F7F2] hover:bg-[#102B52] hover:text-[#E4CB83] border border-[#E4E7EC] rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Request Impact Breakdown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Corporate ESG & Verification Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C5A04A]/30 shadow-lg">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#C5A04A]" />
              <span>Traceability & ESG Compliance</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold">
              Auditable Farm-to-Port Supply Chains
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Every metric reflects genuine ground operations—from GPS-verified cultivation plots in Punjab and Sindh
              to sealed container manifests exiting Karachi ports.
            </p>
          </div>

          <button
            onClick={() => onOpenInquiry('Corporate Impact & Sustainability Dossier')}
            className="shrink-0 px-6 py-3.5 text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            Request Full ESG Dossier
          </button>
        </div>

      </div>
    </section>
  );
};
