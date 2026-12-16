import React, { useState, useMemo, useEffect, useRef } from 'react';
import * as d3 from 'd3';
import {
  Ship,
  Anchor,
  Calculator,
  Compass,
  Package,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
  Copy,
  Clock,
  DollarSign,
  TrendingDown,
  Info,
  BarChart3,
  Scale,
  Navigation,
  Globe2,
  Sparkles,
} from 'lucide-react';

export interface SeaportDistanceData {
  id: string;
  name: string;
  region: string;
  country: string;
  distanceNM: number; // Nautical miles from Port Qasim / Karachi
  transitDays: number;
  baseLclPerCbm: number;
  fcl20Rate: number;
  fcl40Rate: number;
  reefer40Rate: number;
}

export const GLOBAL_SEAPORTS: SeaportDistanceData[] = [
  {
    id: 'port-muscat',
    name: 'Sohar / Muscat',
    region: 'Middle East',
    country: 'Oman',
    distanceNM: 490,
    transitDays: 2,
    baseLclPerCbm: 38,
    fcl20Rate: 650,
    fcl40Rate: 980,
    reefer40Rate: 1450,
  },
  {
    id: 'port-jebel-ali',
    name: 'Jebel Ali / Dubai',
    region: 'Middle East',
    country: 'UAE',
    distanceNM: 720,
    transitDays: 3,
    baseLclPerCbm: 42,
    fcl20Rate: 750,
    fcl40Rate: 1100,
    reefer40Rate: 1650,
  },
  {
    id: 'port-jeddah',
    name: 'Jeddah Islamic Port',
    region: 'Middle East / Red Sea',
    country: 'Saudi Arabia',
    distanceNM: 1980,
    transitDays: 7,
    baseLclPerCbm: 65,
    fcl20Rate: 1250,
    fcl40Rate: 1850,
    reefer40Rate: 2600,
  },
  {
    id: 'port-singapore',
    name: 'Port of Singapore',
    region: 'Southeast Asia',
    country: 'Singapore',
    distanceNM: 2950,
    transitDays: 9,
    baseLclPerCbm: 75,
    fcl20Rate: 1450,
    fcl40Rate: 2150,
    reefer40Rate: 3100,
  },
  {
    id: 'port-shanghai',
    name: 'Shanghai Port',
    region: 'East Asia',
    country: 'China',
    distanceNM: 4450,
    transitDays: 14,
    baseLclPerCbm: 95,
    fcl20Rate: 1750,
    fcl40Rate: 2650,
    reefer40Rate: 3800,
  },
  {
    id: 'port-london',
    name: 'London Gateway',
    region: 'United Kingdom',
    country: 'UK',
    distanceNM: 6150,
    transitDays: 19,
    baseLclPerCbm: 115,
    fcl20Rate: 2200,
    fcl40Rate: 3250,
    reefer40Rate: 4600,
  },
  {
    id: 'port-rotterdam',
    name: 'Port of Rotterdam',
    region: 'Northwest Europe',
    country: 'Netherlands',
    distanceNM: 6300,
    transitDays: 20,
    baseLclPerCbm: 120,
    fcl20Rate: 2250,
    fcl40Rate: 3350,
    reefer40Rate: 4750,
  },
  {
    id: 'port-hamburg',
    name: 'Port of Hamburg',
    region: 'Central Europe',
    country: 'Germany',
    distanceNM: 6580,
    transitDays: 22,
    baseLclPerCbm: 125,
    fcl20Rate: 2350,
    fcl40Rate: 3450,
    reefer40Rate: 4900,
  },
  {
    id: 'port-newyork',
    name: 'New York / New Jersey',
    region: 'North America East',
    country: 'USA',
    distanceNM: 8350,
    transitDays: 26,
    baseLclPerCbm: 145,
    fcl20Rate: 2950,
    fcl40Rate: 4250,
    reefer40Rate: 5900,
  },
  {
    id: 'port-losangeles',
    name: 'Port of Los Angeles',
    region: 'North America West',
    country: 'USA',
    distanceNM: 10400,
    transitDays: 32,
    baseLclPerCbm: 165,
    fcl20Rate: 3400,
    fcl40Rate: 4850,
    reefer40Rate: 6800,
  },
];

export interface CommoditySpec {
  id: string;
  name: string;
  unitPriceKg: number;
  densityCbmPerMT: number;
  requiresReefer: boolean;
  hsCode: string;
  category: string;
}

export const CARGO_COMMODITIES: CommoditySpec[] = [
  {
    id: 'comm-aloe-gel',
    name: 'Aloe Vera Inner Fillet Gel (1X Liquid)',
    unitPriceKg: 1.65,
    densityCbmPerMT: 1.35,
    requiresReefer: true,
    hsCode: '1302.19.90',
    category: 'Indus Aloe Vera',
  },
  {
    id: 'comm-aloe-powder',
    name: 'Aloe Vera Spray-Dried Powder (200:1)',
    unitPriceKg: 78.0,
    densityCbmPerMT: 2.9,
    requiresReefer: false,
    hsCode: '1302.19.10',
    category: 'Pharma Botanicals',
  },
  {
    id: 'comm-moringa-leaves',
    name: 'Moringa Oleifera Dehydrated Leaves',
    unitPriceKg: 4.8,
    densityCbmPerMT: 4.2,
    requiresReefer: false,
    hsCode: '1211.90.86',
    category: 'Nutraceuticals',
  },
  {
    id: 'comm-bio-crockery',
    name: 'Molded Bagasse Bio-Crockery & Tableware',
    unitPriceKg: 3.2,
    densityCbmPerMT: 3.8,
    requiresReefer: false,
    hsCode: '4823.70.00',
    category: 'Circular Packaging',
  },
  {
    id: 'comm-bio-tablets',
    name: 'Bio-Tablet Effervescent Fertilizer',
    unitPriceKg: 9.5,
    densityCbmPerMT: 1.6,
    requiresReefer: false,
    hsCode: '3105.90.00',
    category: 'Agri-Innovation',
  },
  {
    id: 'comm-divine-handwash',
    name: 'Divine Aloe Vera Hand Wash (12x1L Cases)',
    unitPriceKg: 2.1,
    densityCbmPerMT: 1.25,
    requiresReefer: false,
    hsCode: '3401.30.00',
    category: 'Facility Hygiene',
  },
];

interface TradeExportCostCalculatorProps {
  onOpenInquiry: (topic?: string) => void;
}

export const TradeExportCostCalculator: React.FC<TradeExportCostCalculatorProps> = ({
  onOpenInquiry,
}) => {
  const [selectedCommodityId, setSelectedCommodityId] = useState<string>('comm-aloe-gel');
  const [selectedPortId, setSelectedPortId] = useState<string>('port-rotterdam');
  const [weightTons, setWeightTons] = useState<number>(18);
  const [customDistanceNM, setCustomDistanceNM] = useState<number>(6300);
  const [useCustomDistance, setUseCustomDistance] = useState<boolean>(false);
  const [viewMetric, setViewMetric] = useState<'totalFreight' | 'costPerKg'>('costPerKg');
  const [activeHoverData, setActiveHoverData] = useState<any | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const chartSvgRef = useRef<SVGSVGElement | null>(null);

  const activeCommodity =
    CARGO_COMMODITIES.find((c) => c.id === selectedCommodityId) || CARGO_COMMODITIES[0];

  const activePort =
    GLOBAL_SEAPORTS.find((p) => p.id === selectedPortId) || GLOBAL_SEAPORTS[6];

  // Effective distance
  const currentDistanceNM = useCustomDistance ? customDistanceNM : activePort.distanceNM;

  // When port changes, keep custom distance in sync
  const handlePortChange = (portId: string) => {
    setSelectedPortId(portId);
    const p = GLOBAL_SEAPORTS.find((item) => item.id === portId);
    if (p) {
      setCustomDistanceNM(p.distanceNM);
    }
  };

  // Weight classes modeled for D3 curve comparison
  const weightClasses = [1, 5, 10, 18, 24, 40, 50];

  // Helper to calculate freight for any weight and distance
  const computeShippingCost = (
    tons: number,
    distanceNM: number,
    requiresReefer: boolean,
    cbmPerTon: number
  ) => {
    const totalCbm = tons * cbmPerTon;
    let freight = 0;
    let containerType = '';

    // Distance multiplier normalized to Rotterdam (6,300 NM baseline)
    const distFactor = Math.max(0.25, distanceNM / 6300);

    if (requiresReefer) {
      const units = Math.max(1, Math.ceil(tons / 24));
      // Base reefer to Rotterdam is ~$4,750
      const unitReeferRate = Math.round(1500 + 3250 * Math.pow(distFactor, 0.85));
      freight = units * unitReeferRate;
      containerType = `${units}x 40ft Reefer (+4°C Cold Chain)`;
    } else if (tons <= 3 && totalCbm <= 8) {
      // LCL consolidation
      const lclRatePerCbm = Math.round(35 + 85 * Math.pow(distFactor, 0.9));
      freight = Math.max(280, Math.round(totalCbm * lclRatePerCbm));
      containerType = `LCL Consolidation (${totalCbm.toFixed(1)} CBM)`;
    } else if (tons <= 18 && totalCbm <= 28) {
      // 20ft FCL
      const units = Math.max(1, Math.ceil(Math.max(tons / 18, totalCbm / 28)));
      const unit20Rate = Math.round(750 + 1500 * Math.pow(distFactor, 0.85));
      freight = units * unit20Rate;
      containerType = `${units}x 20ft Dry FCL`;
    } else {
      // 40ft High-Cube FCL
      const units = Math.max(1, Math.ceil(Math.max(tons / 25, totalCbm / 68)));
      const unit40Rate = Math.round(1100 + 2250 * Math.pow(distFactor, 0.85));
      freight = units * unit40Rate;
      containerType = `${units}x 40ft High-Cube Dry FCL`;
    }

    const documentationFee = 350 + Math.ceil(tons / 20) * 120;
    const cargoFobValue = tons * 1000 * activeCommodity.unitPriceKg;
    const insurance = Math.round(cargoFobValue * 0.0035 + 75);
    const totalLandedCif = cargoFobValue + freight + documentationFee + insurance;
    const costPerKgCIF = Number((totalLandedCif / (tons * 1000)).toFixed(2));
    const freightPerKg = Number((freight / (tons * 1000)).toFixed(2));

    return {
      freight,
      containerType,
      documentationFee,
      cargoFobValue,
      insurance,
      totalLandedCif,
      costPerKgCIF,
      freightPerKg,
      transitDaysEst: Math.max(2, Math.round(distanceNM / 310)),
    };
  };

  // Active Live Calculation Result
  const liveResult = useMemo(() => {
    return computeShippingCost(
      weightTons,
      currentDistanceNM,
      activeCommodity.requiresReefer,
      activeCommodity.densityCbmPerMT
    );
  }, [weightTons, currentDistanceNM, activeCommodity]);

  // Generate D3 distance trajectory curves for each weight class
  const d3DistanceCurveData = useMemo(() => {
    // Generate sample distances from 500 to 11000 NM
    const sampleDistances = [500, 1500, 3000, 4500, 6300, 8000, 10500];

    return weightClasses.map((w) => {
      const points = sampleDistances.map((dist) => {
        const calc = computeShippingCost(
          w,
          dist,
          activeCommodity.requiresReefer,
          activeCommodity.densityCbmPerMT
        );
        return {
          distance: dist,
          weight: w,
          totalFreight: calc.freight,
          costPerKg: calc.costPerKgCIF,
          freightPerKg: calc.freightPerKg,
        };
      });

      return {
        weight: w,
        label: `${w} MT`,
        points,
      };
    });
  }, [activeCommodity]);

  // Render D3 Multi-Line Curve (Cost vs Distance across Weight Classes)
  useEffect(() => {
    if (!chartSvgRef.current) return;

    const svg = d3.select(chartSvgRef.current);
    svg.selectAll('*').remove();

    const width = 760;
    const height = 300;
    const margin = { top: 30, right: 40, bottom: 45, left: 65 };

    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // X Scale: Nautical Miles (0 to 11,000 NM)
    const xScale = d3
      .scaleLinear()
      .domain([0, 11000])
      .range([0, innerWidth]);

    // Y Scale: Either Landed Cost ($/kg) or Total Freight ($)
    const isCostMetric = viewMetric === 'costPerKg';
    let allYValues: number[] = [];

    d3DistanceCurveData.forEach((curve) => {
      curve.points.forEach((pt) => {
        allYValues.push(isCostMetric ? pt.costPerKg : pt.totalFreight);
      });
    });

    const minY = d3.min(allYValues) || 0;
    const maxY = d3.max(allYValues) || 100;

    const yScale = d3
      .scaleLinear()
      .domain([isCostMetric ? Math.max(0, minY * 0.85) : 0, maxY * 1.15])
      .range([innerHeight, 0])
      .nice();

    // Color Palette for Weight Classes
    const colorScale = d3
      .scaleOrdinal<number, string>()
      .domain(weightClasses)
      .range(['#94A3B8', '#F59E0B', '#38BDF8', '#43845B', '#C5A04A', '#818CF8', '#102B52']);

    // Gridlines
    const yGrid = d3
      .axisLeft(yScale)
      .tickSize(-innerWidth)
      .tickFormat(() => '')
      .ticks(5);

    g.append('g')
      .attr('class', 'grid')
      .call(yGrid)
      .selectAll('line')
      .attr('stroke', '#E2E8F0')
      .attr('stroke-dasharray', '3 3')
      .attr('stroke-opacity', 0.8);

    g.select('.grid .domain').remove();

    // Line Generator
    const lineGen = d3
      .line<{ distance: number; weight: number; totalFreight: number; costPerKg: number }>()
      .x((d) => xScale(d.distance))
      .y((d) => yScale(isCostMetric ? d.costPerKg : d.totalFreight))
      .curve(d3.curveMonotoneX);

    // Draw lines for each weight class
    d3DistanceCurveData.forEach((curve) => {
      const isSelectedWeight = curve.weight === weightTons;
      const strokeColor = colorScale(curve.weight);

      // Main line
      g.append('path')
        .datum(curve.points)
        .attr('fill', 'none')
        .attr('stroke', strokeColor)
        .attr('stroke-width', isSelectedWeight ? 3.5 : 1.8)
        .attr('opacity', isSelectedWeight ? 1 : 0.65)
        .attr('d', lineGen);

      // Nodes on sample points
      curve.points.forEach((pt) => {
        g.append('circle')
          .attr('cx', xScale(pt.distance))
          .attr('cy', yScale(isCostMetric ? pt.costPerKg : pt.totalFreight))
          .attr('r', isSelectedWeight ? 4.5 : 3)
          .attr('fill', isSelectedWeight ? '#102B52' : '#FFFFFF')
          .attr('stroke', strokeColor)
          .attr('stroke-width', isSelectedWeight ? 2 : 1.5)
          .attr('class', 'cursor-pointer hover:scale-125 transition-transform')
          .on('mouseenter', () => {
            setActiveHoverData({
              weight: pt.weight,
              distance: pt.distance,
              value: isCostMetric ? `$${pt.costPerKg.toFixed(2)}/kg` : `$${pt.totalFreight.toLocaleString()}`,
            });
          })
          .on('mouseleave', () => setActiveHoverData(null));
      });
    });

    // Vertical Guideline indicating Current Selected Distance
    const currentDistX = xScale(currentDistanceNM);
    g.append('line')
      .attr('x1', currentDistX)
      .attr('x2', currentDistX)
      .attr('y1', 0)
      .attr('y2', innerHeight)
      .attr('stroke', '#C5A04A')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4 4')
      .attr('opacity', 0.85);

    // Active Selection Intersection Marker
    const activeYVal = isCostMetric ? liveResult.costPerKgCIF : liveResult.freight;
    const currentDistY = yScale(activeYVal);

    // Pulsing outer halo
    g.append('circle')
      .attr('cx', currentDistX)
      .attr('cy', currentDistY)
      .attr('r', 10)
      .attr('fill', '#C5A04A')
      .attr('opacity', 0.3)
      .attr('class', 'animate-pulse');

    // Solid inner node
    g.append('circle')
      .attr('cx', currentDistX)
      .attr('cy', currentDistY)
      .attr('r', 6)
      .attr('fill', '#102B52')
      .attr('stroke', '#C5A04A')
      .attr('stroke-width', 2.5);

    // X Axis
    const xAxis = d3
      .axisBottom(xScale)
      .tickValues([720, 2950, 4450, 6300, 8350, 10400])
      .tickFormat((d) => {
        const port = GLOBAL_SEAPORTS.find((p) => Math.abs(p.distanceNM - +d) < 150);
        return port ? `${port.name.split('/')[0].trim()} (${d} NM)` : `${d} NM`;
      });

    const xAxisGroup = g
      .append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis);

    xAxisGroup.select('.domain').attr('stroke', '#CBD5E1');
    xAxisGroup.selectAll('.tick line').attr('stroke', '#CBD5E1');
    xAxisGroup
      .selectAll('.tick text')
      .attr('font-size', '10px')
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

  }, [d3DistanceCurveData, viewMetric, weightTons, currentDistanceNM, liveResult]);

  const handleCopyEstimate = () => {
    const text = `
CROPIX INTERNATIONAL — OCEAN FREIGHT & EXPORT ESTIMATE
======================================================
Origin Port: Port Qasim / Karachi, Pakistan
Destination Port: ${activePort.name}, ${activePort.country} (${currentDistanceNM.toLocaleString()} Nautical Miles)
Estimated Transit Time: ~${liveResult.transitDaysEst} Days Direct Ocean Corridor
Cargo Commodity: ${activeCommodity.name} (HS: ${activeCommodity.hsCode})
Order Volume: ${weightTons} Metric Tons (${(weightTons * 1000).toLocaleString()} kg)
Packaging & Container: ${liveResult.containerType}
Estimated Cargo FOB Value: $${liveResult.cargoFobValue.toLocaleString()} USD
Ocean Freight Tariff: $${liveResult.freight.toLocaleString()} USD
Documentation & Phyto: $${liveResult.documentationFee.toLocaleString()} USD
All-Risk Marine Insurance: $${liveResult.insurance.toLocaleString()} USD
------------------------------------------------------
TOTAL ESTIMATED CIF: $${liveResult.totalLandedCif.toLocaleString()} USD ($${liveResult.costPerKgCIF.toFixed(2)} / kg)
======================================================
Generated via Cropix Trade Export Cost Calculator
Contact: info@cropixintel.com | www.cropixnews.cropixintel.com
    `.trim();

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      });
    }
  };

  return (
    <div
      id="cargo-cost-calculator"
      className="bg-white rounded-3xl border-2 border-[#E4E7EC] shadow-2xl overflow-hidden mt-14 scroll-mt-28"
    >
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white p-6 sm:p-8 relative overflow-hidden border-b border-slate-700">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C5A04A]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#E4CB83] uppercase">
              <Compass className="w-4 h-4 text-[#C5A04A]" />
              <span>MARITIME TRADE DESK · D3 COST ECONOMETRICS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Trade Export Cost Calculator
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Model dynamic shipping tariffs, container economics, and landed CIF costs based on volume weight classes and nautical maritime distances from Port Qasim / Karachi.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-[#E4CB83] flex items-center gap-1.5 font-semibold">
              <Ship className="w-4 h-4 text-[#C5A04A]" />
              <span>Karachi Port Hub</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two-Column Interactive Controls & Real-Time Proforma */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E4E7EC]">
        
        {/* Left Column: Interactive Parametric Controls (7 cols) */}
        <div className="lg:col-span-7 min-w-0 p-4 sm:p-8 space-y-6 bg-slate-50/60">
          
          {/* Input 1: Commodity Selection */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="cargo-commodity" className="font-bold text-[#102B52] uppercase tracking-wider">
                1. Export Cargo Commodity
              </label>
              <span className="font-mono text-slate-500">HS: {activeCommodity.hsCode}</span>
            </div>

            <select
              id="cargo-commodity"
              value={selectedCommodityId}
              onChange={(e) => setSelectedCommodityId(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#E4E7EC] rounded-xl text-xs sm:text-sm font-semibold text-[#102B52] focus:outline-none focus:border-[#C5A04A] shadow-xs"
            >
              {CARGO_COMMODITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — ${c.unitPriceKg.toFixed(2)}/kg ({c.category})
                </option>
              ))}
            </select>
          </div>

          {/* Input 2: Destination Seaport & Distance */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="destination-port" className="font-bold text-[#102B52] uppercase tracking-wider">
                2. Destination Seaport & Nautical Distance
              </label>
              <span className="font-bold text-[#43845B]">
                ~{currentDistanceNM.toLocaleString()} Nautical Miles
              </span>
            </div>

            <select
              id="destination-port"
              value={selectedPortId}
              onChange={(e) => handlePortChange(e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#E4E7EC] rounded-xl text-xs sm:text-sm font-semibold text-[#102B52] focus:outline-none focus:border-[#C5A04A] shadow-xs"
            >
              {GLOBAL_SEAPORTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}, {p.country} ({p.region}) — {p.distanceNM.toLocaleString()} NM (~{p.transitDays} Days)
                </option>
              ))}
            </select>

            {/* Custom Distance Adjustment Toggle */}
            <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useCustomDistance}
                  onChange={(e) => setUseCustomDistance(e.target.checked)}
                  className="rounded text-[#C5A04A] focus:ring-[#C5A04A]"
                />
                <span className="text-[11px] font-medium">Override with Custom Nautical Miles</span>
              </label>

              {useCustomDistance && (
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="300"
                    max="12000"
                    step="100"
                    value={customDistanceNM}
                    onChange={(e) => setCustomDistanceNM(parseInt(e.target.value, 10))}
                    className="w-28 sm:w-36 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#C5A04A]"
                  />
                  <span className="font-mono font-bold text-[#102B52] text-xs">
                    {customDistanceNM} NM
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Input 3: Weight Class Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="weight-slider" className="font-bold text-[#102B52] uppercase tracking-wider">
                3. Order Cargo Weight Class
              </label>
              <div className="flex items-center gap-2">
                <span className="text-lg font-mono font-black text-[#102B52]">
                  {weightTons} MT
                </span>
                <span className="text-slate-500 text-xs">
                  ({(weightTons * 1000).toLocaleString()} kg)
                </span>
              </div>
            </div>

            <input
              id="weight-slider"
              type="range"
              min="1"
              max="50"
              step="1"
              value={weightTons}
              onChange={(e) => setWeightTons(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#C5A04A]"
            />

            {/* Quick Weight Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { label: '1 MT (LCL)', val: 1 },
                { label: '5 MT (Trial)', val: 5 },
                { label: '10 MT', val: 10 },
                { label: '18 MT (20ft FCL)', val: 18 },
                { label: '24 MT (40ft Reefer)', val: 24 },
                { label: '50 MT (Multi-FCL)', val: 50 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setWeightTons(preset.val)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-all cursor-pointer ${
                    weightTons === preset.val
                      ? 'bg-[#102B52] text-[#E4CB83] border-[#102B52]'
                      : 'bg-white text-slate-600 border-[#E4E7EC] hover:bg-slate-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Real-Time Commercial Proforma (5 cols) */}
        <div className="lg:col-span-5 min-w-0 p-4 sm:p-8 bg-white flex flex-col justify-between space-y-6">
          
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#E4E7EC]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-[#102B52] uppercase tracking-wider">
                  Live Landed Cost Proforma
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-[#C5A04A]">
                CIF {activePort.country}
              </span>
            </div>

            {/* Total Price Highlight */}
            <div className="py-4">
              <div className="text-[11px] text-slate-400 uppercase font-semibold">
                Total Landed Value (CIF {activePort.name.split('/')[0]})
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#102B52] font-mono tracking-tight mt-1">
                ${liveResult.totalLandedCif.toLocaleString()}
                <span className="text-xs text-slate-400 font-sans font-normal ml-2">USD</span>
              </div>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
                  <span>${liveResult.costPerKgCIF.toFixed(2)} / kg CIF</span>
                </span>
                <span className="text-xs text-slate-400">
                  Ocean Freight: ~${liveResult.freightPerKg.toFixed(2)}/kg
                </span>
              </div>
            </div>

            {/* Container Packaging Breakdown */}
            <div className="space-y-2.5 pt-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-[#E4E7EC] space-y-1">
                <div className="font-bold text-[#102B52] flex items-center gap-1.5">
                  <Package className="w-4 h-4 text-[#C5A04A]" />
                  <span>{liveResult.containerType}</span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Estimated Maritime Transit: ~{liveResult.transitDaysEst} Days</span>
                </div>
              </div>

              {/* Line-item summary */}
              <div className="space-y-1.5 pt-2 border-t border-[#E4E7EC] text-slate-600">
                <div className="flex justify-between py-0.5">
                  <span>Commodity FOB ({weightTons} MT):</span>
                  <strong className="text-[#102B52]">${liveResult.cargoFobValue.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between py-0.5">
                  <span>Ocean & BAF Freight ({currentDistanceNM.toLocaleString()} NM):</span>
                  <strong className="text-[#102B52]">${liveResult.freight.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between py-0.5">
                  <span>Phyto & Export Compliance:</span>
                  <strong className="text-[#102B52]">${liveResult.documentationFee.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between py-0.5">
                  <span>All-Risk Marine Insurance:</span>
                  <strong className="text-[#102B52]">${liveResult.insurance.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-[#E4E7EC] space-y-2.5">
            <button
              type="button"
              onClick={() => {
                const topic = `Cargo Freight Quote: ${weightTons} MT ${activeCommodity.name} to ${activePort.name} (${currentDistanceNM} NM, CIF ~$${liveResult.totalLandedCif.toLocaleString()})`;
                onOpenInquiry(topic);
              }}
              className="w-full py-3.5 px-4 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] active:scale-[0.98] rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Lock in Maritime Freight Allocation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleCopyEstimate}
              className="w-full py-2.5 px-4 text-xs font-semibold text-[#344054] hover:text-[#102B52] bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">Calculation Summary Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Logistics Specification Summary</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* D3.JS VISUALIZATION: SHIPPING COSTS BASED ON WEIGHT CLASSES AND DISTANCE */}
      {/* ========================================================================= */}
      <div className="p-4 sm:p-8 bg-[#F8F7F2] border-t border-[#E4E7EC]">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#43845B] uppercase tracking-wider">
              <BarChart3 className="w-4 h-4 text-[#C5A04A] shrink-0" />
              <span>D3 Multi-Dimensional Logistics Surface</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-extrabold text-[#102B52] mt-0.5">
              Shipping Cost Trajectory vs. Maritime Distance & Weight Classes
            </h4>
            <p className="text-xs sm:text-sm text-[#697586] mt-1 max-w-2xl">
              Compare cost curves across distances (Nautical Miles) and volume classes. Notice how the unit cost curve ($/kg) flattens significantly at 18 MT (20ft FCL) and 24 MT (40ft FCL), overcoming intercontinental transit tariffs.
            </p>
          </div>

          {/* D3 Metric Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white rounded-xl border border-[#E4E7EC] shadow-2xs shrink-0 self-start md:self-auto max-w-full">
            <button
              type="button"
              onClick={() => setViewMetric('costPerKg')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMetric === 'costPerKg'
                  ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                  : 'text-slate-600 hover:text-[#102B52]'
              }`}
            >
              Landed CIF Unit Cost ($/kg)
            </button>
            <button
              type="button"
              onClick={() => setViewMetric('totalFreight')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                viewMetric === 'totalFreight'
                  ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                  : 'text-slate-600 hover:text-[#102B52]'
              }`}
            >
              Total Ocean Freight ($ USD)
            </button>
          </div>
        </div>

        {/* D3 Multi-Line SVG Canvas */}
        <div className="bg-white rounded-2xl border border-[#E4E7EC] p-4 sm:p-6 shadow-sm overflow-x-auto">
          <div className="min-w-[650px]">
            <svg
              ref={chartSvgRef}
              viewBox="0 0 760 300"
              className="w-full h-auto select-none"
            />
          </div>

          {/* D3 Legend & Dynamic Interaction Callout */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
            
            {/* Weight Class Legend */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-bold text-slate-500 uppercase">Weight Curves:</span>
              {[
                { weight: 1, label: '1 MT (LCL)', color: '#94A3B8' },
                { weight: 5, label: '5 MT', color: '#F59E0B' },
                { weight: 10, label: '10 MT', color: '#38BDF8' },
                { weight: 18, label: '18 MT (20\' FCL)', color: '#43845B' },
                { weight: 24, label: '24 MT (40\' FCL)', color: '#C5A04A' },
                { weight: 50, label: '50 MT', color: '#102B52' },
              ].map((item) => (
                <button
                  key={item.weight}
                  type="button"
                  onClick={() => setWeightTons(item.weight)}
                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                    weightTons === item.weight
                      ? 'bg-slate-100 ring-1 ring-slate-400 font-bold'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Hovered point or Active marker readout */}
            {activeHoverData ? (
              <div className="bg-[#102B52] text-white px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-2">
                <span>Curve: {activeHoverData.weight} MT</span>
                <span>·</span>
                <span>Dist: {activeHoverData.distance.toLocaleString()} NM</span>
                <span>·</span>
                <span className="text-[#E4CB83] font-mono">{activeHoverData.value}</span>
              </div>
            ) : (
              <div className="text-slate-500 text-[11px] flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#C5A04A]" />
                <span>
                  Gold dotted line indicates selected distance: <strong className="text-[#102B52]">{currentDistanceNM.toLocaleString()} NM</strong> ({activePort.name.split('/')[0]}).
                </span>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
