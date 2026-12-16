import React, { useState, useMemo, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import {
  BOTANICAL_COMMODITIES,
  DESTINATION_REGIONS,
  calculateTradeExport,
  BotanicalCommodity,
  TradeCalculationResult,
} from '../data/tradeCalculatorData';
import {
  Calculator,
  Ship,
  Anchor,
  Package,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
  Copy,
  Sparkles,
  Clock,
  Compass,
  FileText,
  DollarSign,
  TrendingDown,
  Info,
  BarChart3,
  Scale,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TradeExportCalculatorProps {
  onOpenInquiry: (topic?: string) => void;
}

interface WeightClassDataPoint {
  weight: number;
  label: string;
  costPerKg: number;
  totalFreight: number;
  totalCIF: number;
  container: string;
  freightPerKg: number;
}

export const TradeExportCalculator: React.FC<TradeExportCalculatorProps> = ({
  onOpenInquiry,
}) => {
  const { t } = useLanguage();

  const [selectedCommodityId, setSelectedCommodityId] = useState<string>('aloe-gel-1x');
  const [selectedPortId, setSelectedPortId] = useState<string>('rotterdam');
  const [metricTons, setMetricTons] = useState<number>(18);
  const [containerMode, setContainerMode] = useState<'auto' | '20fcl' | '40fcl' | 'reefer' | 'lcl'>('auto');
  const [incoterm, setIncoterm] = useState<'CIF' | 'FOB' | 'CFR'>('CIF');
  const [copied, setCopied] = useState<boolean>(false);

  // D3 Chart State
  const [chartMetric, setChartMetric] = useState<'costPerKg' | 'totalFreight'>('costPerKg');
  const [hoveredWeightPoint, setHoveredWeightPoint] = useState<WeightClassDataPoint | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Compute calculation result in real-time
  const result: TradeCalculationResult = useMemo(() => {
    return calculateTradeExport(
      selectedCommodityId,
      selectedPortId,
      metricTons,
      containerMode,
      incoterm
    );
  }, [selectedCommodityId, selectedPortId, metricTons, containerMode, incoterm]);

  const selectedCommodity = result.commodity;
  const selectedPort = result.selectedPort;

  // Generate weight classes data for D3 chart
  const weightClassPoints: WeightClassDataPoint[] = useMemo(() => {
    const classes = [1, 2, 5, 10, 18, 24, 36, 50];
    return classes.map((w) => {
      const calc = calculateTradeExport(
        selectedCommodityId,
        selectedPortId,
        w,
        containerMode,
        incoterm
      );
      return {
        weight: w,
        label: `${w} MT`,
        costPerKg: calc.estimatedCostPerKgCIF,
        totalFreight: calc.estimatedFreightUSD,
        totalCIF: calc.totalEstimatedCIFUSD,
        container: calc.containerRecommendation,
        freightPerKg: Number((calc.estimatedFreightUSD / (w * 1000)).toFixed(3)),
      };
    });
  }, [selectedCommodityId, selectedPortId, containerMode, incoterm]);

  // Render D3 Trend Chart
  useEffect(() => {
    if (!svgRef.current || weightClassPoints.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 720;
    const height = 280;
    const margin = { top: 30, right: 35, bottom: 45, left: 60 };

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X Scale
    const xScale = d3
      .scaleLinear()
      .domain([0, 52])
      .range([0, innerWidth]);

    // Y Scale
    const isCostMetric = chartMetric === 'costPerKg';
    const yValues = weightClassPoints.map((d) => (isCostMetric ? d.costPerKg : d.totalFreight));
    const minY = d3.min(yValues) || 0;
    const maxY = d3.max(yValues) || 100;

    const yScale = d3
      .scaleLinear()
      .domain([isCostMetric ? Math.max(0, minY * 0.8) : 0, maxY * 1.15])
      .range([innerHeight, 0])
      .nice();

    // Defs & Gradients
    const defs = svg.append('defs');
    const gradId = `weight-trend-grad-${chartMetric}`;
    const grad = defs
      .append('linearGradient')
      .attr('id', gradId)
      .attr('x1', '0%')
      .attr('y1', '0%')
      .attr('x2', '0%')
      .attr('y2', '100%');

    const primaryColor = isCostMetric ? '#43845B' : '#C5A04A';

    grad
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', primaryColor)
      .attr('stop-opacity', 0.35);

    grad
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', primaryColor)
      .attr('stop-opacity', 0.0);

    // Subtle Gridlines
    const yAxisGrid = d3
      .axisLeft(yScale)
      .tickSize(-innerWidth)
      .tickFormat(() => '')
      .ticks(5);

    g.append('g')
      .attr('class', 'grid')
      .call(yAxisGrid)
      .selectAll('line')
      .attr('stroke', '#E2E8F0')
      .attr('stroke-dasharray', '3 3')
      .attr('stroke-opacity', 0.7);

    g.select('.grid .domain').remove();

    // Area Generator
    const areaGen = d3
      .area<WeightClassDataPoint>()
      .x((d) => xScale(d.weight))
      .y0(innerHeight)
      .y1((d) => yScale(isCostMetric ? d.costPerKg : d.totalFreight))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(weightClassPoints)
      .attr('fill', `url(#${gradId})`)
      .attr('d', areaGen);

    // Line Generator
    const lineGen = d3
      .line<WeightClassDataPoint>()
      .x((d) => xScale(d.weight))
      .y((d) => yScale(isCostMetric ? d.costPerKg : d.totalFreight))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(weightClassPoints)
      .attr('fill', 'none')
      .attr('stroke', primaryColor)
      .attr('stroke-width', 2.8)
      .attr('stroke-linecap', 'round')
      .attr('stroke-linejoin', 'round')
      .attr('d', lineGen);

    // X Axis
    const xAxisTicks = [1, 5, 10, 18, 24, 36, 50];
    const xAxis = d3
      .axisBottom(xScale)
      .tickValues(xAxisTicks)
      .tickFormat((d) => `${d} MT`);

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

    // Y Axis
    const yAxis = d3
      .axisLeft(yScale)
      .ticks(5)
      .tickFormat((d) => (isCostMetric ? `$${d3.format('.2f')(+d)}/kg` : `$${d3.format('~s')(+d)}`));

    const yAxisGroup = g.append('g').call(yAxis);
    yAxisGroup.select('.domain').attr('stroke', '#CBD5E1');
    yAxisGroup.selectAll('.tick line').remove();
    yAxisGroup
      .selectAll('.tick text')
      .attr('font-size', '11px')
      .attr('fill', '#64748B')
      .attr('dx', '-6px');

    // Data Points & Interactive Circles
    weightClassPoints.forEach((d) => {
      const cx = xScale(d.weight);
      const cy = yScale(isCostMetric ? d.costPerKg : d.totalFreight);
      const isCurrentSelection = Math.abs(d.weight - metricTons) < 1.5;

      // Outer halo for current selection
      if (isCurrentSelection) {
        g.append('circle')
          .attr('cx', cx)
          .attr('cy', cy)
          .attr('r', 10)
          .attr('fill', primaryColor)
          .attr('opacity', 0.25)
          .attr('class', 'animate-pulse');
      }

      // Point circle
      const circle = g
        .append('circle')
        .attr('cx', cx)
        .attr('cy', cy)
        .attr('r', isCurrentSelection ? 6 : 4.5)
        .attr('fill', isCurrentSelection ? '#102B52' : '#FFFFFF')
        .attr('stroke', isCurrentSelection ? '#C5A04A' : primaryColor)
        .attr('stroke-width', isCurrentSelection ? 3 : 2)
        .attr('class', 'cursor-pointer transition-all hover:scale-125')
        .style('filter', 'drop-shadow(0px 2px 4px rgba(0,0,0,0.15))');

      // Value label on key nodes
      if ([1, 18, 24, 50].includes(d.weight) || isCurrentSelection) {
        g.append('text')
          .attr('x', cx)
          .attr('y', cy - 12)
          .attr('text-anchor', 'middle')
          .attr('font-size', '10px')
          .attr('font-weight', isCurrentSelection ? '700' : '600')
          .attr('fill', isCurrentSelection ? '#102B52' : '#334155')
          .text(isCostMetric ? `$${d.costPerKg.toFixed(2)}` : `$${d.totalFreight.toLocaleString()}`);
      }

      // Overlay hover rect for friendly touch & mouse targeting
      g.append('rect')
        .attr('x', cx - 18)
        .attr('y', 0)
        .attr('width', 36)
        .attr('height', innerHeight)
        .attr('fill', 'transparent')
        .attr('class', 'cursor-pointer')
        .on('mouseenter', () => setHoveredWeightPoint(d))
        .on('mouseleave', () => setHoveredWeightPoint(null))
        .on('click', () => setMetricTons(d.weight));
    });

  }, [weightClassPoints, chartMetric, metricTons]);

  const handleCopySpec = () => {
    const text = `
CROPIX INTERNATIONAL (SMC PVT.) LTD. — EXPORT TRADE ESTIMATE
------------------------------------------------------------
Commodity: ${result.commodity.name} (${result.commodity.botanicalName})
Grade: ${result.commodity.grade}
HS Code: ${result.commodity.hsCode}
Order Quantity: ${result.metricTons} Metric Tons (${(result.metricTons * 1000).toLocaleString()} kg)
Packaging Plan: ${result.totalUnits}x ${result.commodity.packagingType}
Volume & Weight: ${result.totalVolumeCbm} CBM | Gross Wt: ${(result.totalGrossWeightKg / 1000).toFixed(1)} MT
Container Plan: ${result.containerRecommendation} (${result.containerUtilizationPercent}% Utilization)
Destination Port: ${result.selectedPort.portName}, ${result.selectedPort.country}
Estimated Transit: ${result.transitDays} Days from Port Qasim / Karachi
Incoterm: ${incoterm}
------------------------------------------------------------
Estimated Cargo FOB Value: $${result.commodityValueUSD.toLocaleString()} USD
Ocean Freight: $${result.estimatedFreightUSD.toLocaleString()} USD
Phyto & Compliance Docs: $${result.documentationAndComplianceUSD.toLocaleString()} USD
Marine Cargo Insurance: $${result.marineInsuranceUSD.toLocaleString()} USD
TOTAL ESTIMATED ${incoterm}: $${result.totalEstimatedCIFUSD.toLocaleString()} USD ($${result.estimatedCostPerKgCIF.toFixed(2)} / kg)
------------------------------------------------------------
Subject to final spot booking and lab assay confirmation.
Contact: info@cropixintel.com | www.cropixintel.com
    `.trim();

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      });
    }
  };

  const handleRequestQuote = () => {
    const summary = `Export RFQ: ${result.metricTons} MT ${result.commodity.name} to ${result.selectedPort.portName} (${incoterm} ~$${result.totalEstimatedCIFUSD.toLocaleString()})`;
    onOpenInquiry(summary);
  };

  // Savings calculation between 1 MT and 18 MT
  const oneMtPoint = weightClassPoints[0];
  const fclPoint = weightClassPoints.find(p => p.weight === 18) || weightClassPoints[4];
  const percentSavedFcl = oneMtPoint && fclPoint && oneMtPoint.costPerKg > 0
    ? Math.round(((oneMtPoint.costPerKg - fclPoint.costPerKg) / oneMtPoint.costPerKg) * 100)
    : 38;

  return (
    <div id="trade-calculator" className="bg-white rounded-3xl border border-[#E4E7EC] shadow-xl overflow-hidden mt-16 scroll-mt-28">
      {/* Top Banner Header */}
      <div className="bg-[#102B52] text-white p-6 sm:p-8 relative overflow-hidden border-b border-slate-700">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A04A]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#E4CB83] uppercase">
              <Calculator className="w-4 h-4 text-[#C5A04A]" />
              <span>EXPORT PROCUREMENT DESK · COMMERCIAL ESTIMATOR</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Botanical Trade & Freight Calculator
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Estimate container volumes, packaging configurations, maritime transit windows, and CIF landed costs for bulk botanical extracts directly from our Indus Basin harvest facilities.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-xs text-[#E4CB83] border border-white/15">
              <Ship className="w-3.5 h-3.5" />
              <span>Direct Port Qasim Departures</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Controls vs. Real-Time Proforma Estimate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]">
        
        {/* Left Column: Interactive Configuration Inputs (7 cols) */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 bg-slate-50/50">
          
          {/* Step 1: Select Botanical Raw Material */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="commodity-select" className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                1. Select Botanical Commodity
              </label>
              <span className="text-[11px] font-mono text-[#697586]">
                HS: {selectedCommodity.hsCode}
              </span>
            </div>

            <select
              id="commodity-select"
              value={selectedCommodityId}
              onChange={(e) => setSelectedCommodityId(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-[#E4E7EC] rounded-xl text-sm font-semibold text-[#102B52] focus:outline-none focus:border-[#C5A04A] transition-colors shadow-xs"
            >
              {BOTANICAL_COMMODITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — ${c.unitPricePerKg.toFixed(2)}/kg ({c.grade})
                </option>
              ))}
            </select>

            <div className="flex items-center justify-between text-xs text-[#697586] px-1">
              <span>{selectedCommodity.botanicalName}</span>
              <span className="font-semibold text-[#43845B]">
                {selectedCommodity.requiresReefer ? 'Requires Cold Chain (+4°C Reefer)' : 'Standard Dry Container'}
              </span>
            </div>
          </div>

          {/* Step 2: Destination Port */}
          <div className="space-y-2">
            <label htmlFor="port-select" className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
              2. Destination Seaport
            </label>

            <select
              id="port-select"
              value={selectedPortId}
              onChange={(e) => setSelectedPortId(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-[#E4E7EC] rounded-xl text-sm font-semibold text-[#102B52] focus:outline-none focus:border-[#C5A04A] transition-colors shadow-xs"
            >
              {DESTINATION_REGIONS.map((region) => (
                <optgroup key={region.id} label={region.region}>
                  {region.ports.map((port) => (
                    <option key={port.id} value={port.id}>
                      {port.portName}, {port.country} (~{port.transitDays} Days Transit)
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Step 3: Order Volume (Metric Tons) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="tons-slider" className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                3. Order Volume (Metric Tons)
              </label>
              <div className="flex items-center gap-2">
                <span className="text-lg font-mono font-extrabold text-[#102B52]">
                  {metricTons} MT
                </span>
                <span className="text-xs text-[#697586]">
                  ({(metricTons * 1000).toLocaleString()} kg)
                </span>
              </div>
            </div>

            <input
              id="tons-slider"
              type="range"
              min="1"
              max="50"
              step="1"
              value={metricTons}
              onChange={(e) => setMetricTons(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#C5A04A]"
            />

            {/* Quick volume presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: '1 MT (LCL)', val: 1 },
                { label: '5 MT (Trial)', val: 5 },
                { label: '18 MT (20ft FCL)', val: 18 },
                { label: '24 MT (40ft Reefer)', val: 24 },
                { label: '48 MT (Double FCL)', val: 48 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setMetricTons(preset.val)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-all cursor-pointer ${
                    metricTons === preset.val
                      ? 'bg-[#102B52] text-[#E4CB83] border-[#102B52]'
                      : 'bg-white text-slate-600 border-[#E4E7EC] hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Container Mode & Incoterm Switchers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* Container Mode */}
            <div className="space-y-1.5">
              <label htmlFor="container-mode-select" className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                Container Optimization
              </label>
              <select
                id="container-mode-select"
                value={containerMode}
                onChange={(e) => setContainerMode(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-white border border-[#E4E7EC] rounded-xl font-medium text-[#102B52] focus:outline-none focus:border-[#C5A04A]"
              >
                <option value="auto">Auto-Recommend (Optimized)</option>
                <option value="20fcl">20ft Standard FCL Dry</option>
                <option value="40fcl">40ft High-Cube FCL Dry</option>
                <option value="reefer">40ft Temperature-Controlled Reefer</option>
                <option value="lcl">LCL Consolidated Pallet Space</option>
              </select>
            </div>

            {/* Incoterms Selector */}
            <div className="space-y-1.5">
              <label htmlFor="incoterm-select" className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                Trade Incoterm
              </label>
              <div className="grid grid-cols-3 gap-1 p-1 bg-white border border-[#E4E7EC] rounded-xl">
                {(['CIF', 'CFR', 'FOB'] as const).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setIncoterm(term)}
                    className={`py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      incoterm === term
                        ? 'bg-[#C5A04A] text-[#081A33] shadow-xs'
                        : 'text-slate-500 hover:text-[#102B52]'
                    }`}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Real-Time Commercial Proforma & Container Plan (5 cols) */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-white flex flex-col justify-between space-y-6">
          
          <div>
            {/* Header Status */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E4E7EC]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                  Live Proforma Estimate
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-[#C5A04A]">
                {incoterm} {selectedPort.country}
              </span>
            </div>

            {/* Primary Total Price Highlight */}
            <div className="py-4">
              <div className="text-xs text-slate-500 uppercase font-semibold">
                Total Landed Value ({incoterm})
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#102B52] font-mono tracking-tight mt-1">
                ${result.totalEstimatedCIFUSD.toLocaleString()}
                <span className="text-xs text-slate-400 font-sans font-normal ml-2">USD</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
                  <span>${result.estimatedCostPerKgCIF.toFixed(2)} / kg</span>
                </span>
                <span className="text-[11px] text-slate-400">
                  Landed CIF {selectedPort.portName}
                </span>
              </div>
            </div>

            {/* Container Packaging Breakdown */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Container Utilization</span>
                <span className="font-mono font-bold text-[#102B52]">
                  {result.containerUtilizationPercent}% Capacity
                </span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    result.containerUtilizationPercent > 85
                      ? 'bg-emerald-600'
                      : result.containerUtilizationPercent > 60
                      ? 'bg-[#C5A04A]'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${result.containerUtilizationPercent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-xl border border-[#E4E7EC]">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Packages</div>
                  <div className="font-bold text-[#102B52] mt-0.5">{result.totalUnits} Units</div>
                  <div className="text-[10px] text-slate-400 truncate">{selectedCommodity.packagingType}</div>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-xl border border-[#E4E7EC]">
                  <div className="text-[10px] text-slate-500 uppercase font-semibold">Cubic Volume</div>
                  <div className="font-bold text-[#102B52] mt-0.5">{result.totalVolumeCbm} CBM</div>
                  <div className="text-[10px] text-slate-400">Gross: {(result.totalGrossWeightKg / 1000).toFixed(1)} MT</div>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-[#E4E7EC] text-xs text-[#344054] space-y-1">
                <div className="font-bold text-[#102B52] flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5 text-[#C5A04A]" />
                  <span>{result.containerRecommendation}</span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Port Qasim to {selectedPort.portName}: ~{result.transitDays} Days Transit</span>
                </div>
              </div>
            </div>

            {/* Commercial Line-Item Cost Breakdown */}
            <div className="space-y-2 pt-4 border-t border-[#E4E7EC] text-xs">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Cost Components Breakdown
              </div>
              
              <div className="flex justify-between py-1 text-slate-600">
                <span>Commodity FOB Value ({metricTons} MT)</span>
                <span className="font-semibold text-[#102B52]">${result.commodityValueUSD.toLocaleString()}</span>
              </div>

              {incoterm !== 'FOB' && (
                <div className="flex justify-between py-1 text-slate-600">
                  <span>Ocean & Terminal Freight</span>
                  <span className="font-semibold text-[#102B52]">${result.estimatedFreightUSD.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between py-1 text-slate-600">
                <span>Phyto Inspection & Chamber COA</span>
                <span className="font-semibold text-[#102B52]">${result.documentationAndComplianceUSD.toLocaleString()}</span>
              </div>

              {incoterm === 'CIF' && (
                <div className="flex justify-between py-1 text-slate-600">
                  <span>All-Risk Marine Cargo Insurance</span>
                  <span className="font-semibold text-[#102B52]">${result.marineInsuranceUSD.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons: Request Formal Proforma or Copy Specs */}
          <div className="pt-4 border-t border-[#E4E7EC] space-y-2.5">
            <button
              type="button"
              onClick={handleRequestQuote}
              className="w-full py-3.5 px-4 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] active:scale-[0.98] rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Lock in Official Proforma Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleCopySpec}
              className="w-full py-2.5 px-4 text-xs font-semibold text-[#344054] hover:text-[#102B52] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Quotation Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Export Specification Summary</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 text-center pt-1">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              <span>Official Phytosanitary, Halal & COA Laboratory Certificates Included</span>
            </div>
          </div>

        </div>

      </div>

      {/* D3 Shipping Cost Trends Section (Over Different Weight Classes) */}
      <div className="p-4 sm:p-8 bg-[#F8F7F2] border-t border-[#E4E7EC]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-bold text-[#43845B] uppercase tracking-wider">
              <BarChart3 className="w-4 h-4 text-[#C5A04A] shrink-0" />
              <span>D3 Logistics Econometrics Engine</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-[#102B52] mt-0.5">
              Shipping Cost Trends Across Weight Classes
            </h4>
            <p className="text-xs sm:text-sm text-[#697586] mt-1 max-w-2xl">
              Visualize how logistics efficiency and container optimization impact your landed costs for{' '}
              <strong className="text-[#102B52]">{selectedCommodity.name}</strong> shipping to{' '}
              <strong className="text-[#102B52]">{selectedPort.portName}</strong>. Click any node to instantly adopt that tonnage.
            </p>
          </div>

          {/* D3 Metric Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white rounded-xl border border-[#E4E7EC] shadow-2xs self-start md:self-auto shrink-0 max-w-full">
            <button
              type="button"
              onClick={() => setChartMetric('costPerKg')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                chartMetric === 'costPerKg'
                  ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                  : 'text-slate-600 hover:text-[#102B52]'
              }`}
            >
              Landed CIF Cost ($/kg)
            </button>
            <button
              type="button"
              onClick={() => setChartMetric('totalFreight')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                chartMetric === 'totalFreight'
                  ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                  : 'text-slate-600 hover:text-[#102B52]'
              }`}
            >
              Total Ocean Freight ($ USD)
            </button>
          </div>
        </div>

        {/* SVG Container */}
        <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 sm:p-6 shadow-sm overflow-x-auto">
          <div className="min-w-[620px]">
            <svg
              ref={svgRef}
              viewBox="0 0 720 280"
              className="w-full h-auto select-none"
            />
          </div>

          {/* Active / Hover Callout Bar */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            {hoveredWeightPoint ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-[#102B52] bg-slate-100 px-2.5 py-1 rounded-md">
                  Inspecting: {hoveredWeightPoint.weight} MT ({hoveredWeightPoint.container})
                </span>
                <span className="text-[#344054]">
                  Landed CIF: <strong className="text-[#102B52] font-mono">${hoveredWeightPoint.costPerKg.toFixed(2)}/kg</strong>
                </span>
                <span className="text-[#344054]">
                  Freight Total: <strong className="text-[#C5A04A] font-mono">${hoveredWeightPoint.totalFreight.toLocaleString()}</strong>
                </span>
                <span className="text-emerald-700 font-semibold text-[11px]">
                  (Click to apply this volume)
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-slate-500">
                <Info className="w-4 h-4 text-[#C5A04A] shrink-0" />
                <span>
                  Active Selection: <strong className="text-[#102B52]">{metricTons} MT</strong> yielding{' '}
                  <strong className="text-[#102B52]">${result.estimatedCostPerKgCIF.toFixed(2)}/kg</strong> CIF landed.
                  Hover over weight points to inspect commercial curves.
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 shrink-0 font-medium text-[11px] text-[#43845B]">
              <Scale className="w-3.5 h-3.5" />
              <span>FCL Economy: up to ~{percentSavedFcl}% lower unit cost vs. LCL</span>
            </div>
          </div>
        </div>

        {/* Key Weight Class Insights Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
          <div
            onClick={() => setMetricTons(1)}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              metricTons === 1 ? 'bg-white border-[#C5A04A] shadow-xs' : 'bg-white/80 border-[#E4E7EC] hover:bg-white'
            }`}
          >
            <div className="text-[10px] font-bold text-slate-400 uppercase">1 MT · LCL Consolidation</div>
            <div className="text-sm font-bold text-[#102B52] mt-0.5">
              ${oneMtPoint ? oneMtPoint.costPerKg.toFixed(2) : '3.80'}/kg
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Best for market trials, sampling batches & initial regulatory validations.
            </div>
          </div>

          <div
            onClick={() => setMetricTons(18)}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              metricTons === 18 ? 'bg-white border-[#43845B] shadow-xs ring-1 ring-[#43845B]/30' : 'bg-white/80 border-[#E4E7EC] hover:bg-white'
            }`}
          >
            <div className="text-[10px] font-bold text-[#43845B] uppercase flex items-center gap-1">
              <span>18 MT · 20ft FCL Sweet Spot</span>
              <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1 rounded font-bold">Recommended</span>
            </div>
            <div className="text-sm font-bold text-[#102B52] mt-0.5">
              ${fclPoint ? fclPoint.costPerKg.toFixed(2) : '2.10'}/kg
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Eliminates LCL terminal tariffs; optimizes unit weight per cubic container volume.
            </div>
          </div>

          <div
            onClick={() => setMetricTons(24)}
            className={`p-3 rounded-xl border transition-all cursor-pointer ${
              metricTons === 24 ? 'bg-white border-[#C5A04A] shadow-xs' : 'bg-white/80 border-[#E4E7EC] hover:bg-white'
            }`}
          >
            <div className="text-[10px] font-bold text-slate-400 uppercase">24 MT · 40ft High-Cube / Reefer</div>
            <div className="text-sm font-bold text-[#102B52] mt-0.5">
              ${weightClassPoints[5] ? weightClassPoints[5].costPerKg.toFixed(2) : '1.95'}/kg
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Maximum single-voyage payload efficiency for large-scale institutional importers.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
