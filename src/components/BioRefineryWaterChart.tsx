import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  BarChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Cell,
} from 'recharts';
import {
  Droplets,
  Waves,
  RefreshCw,
  TrendingDown,
  Sparkles,
  ShieldCheck,
  Download,
  ArrowRight,
  Info,
  CheckCircle2,
  Calendar,
  Layers,
  Activity,
  Zap,
} from 'lucide-react';

export interface WaterConservationRecord {
  year: number;
  period: string;
  // Water streams in m³ (1 m³ = 1,000 litres)
  closedLoopRecycledM3: number;        // Polished MBR + RO recycled back into manufacturing
  bagasseWashingCircuitM3: number;     // Closed-loop counter-current pulp dewatering
  aloeCellularWaterM3: number;         // Botanical water recovered from fresh leaves during concentration
  agriBioFertigationM3: number;        // In-field freshwater saved via bio-mulch & bio-fertilizer drip systems
  totalWaterConservedM3: number;       // Sum of conserved & recycled water
  freshwaterWithdrawalM3: number;      // Net external municipal/groundwater drawn
  waterIntensityM3PerTon: number;      // m³ of freshwater needed per metric ton finished goods (lower is better)
  recyclingRatePercent: number;        // % of water continuously recirculated
  olympicPoolsEquiv: number;           // Approx 2,500 m³ per Olympic pool
  milestone: string;
  engineeringBreakthrough: string;
}

export const waterConservationData: WaterConservationRecord[] = [
  {
    year: 2022,
    period: '2022 Baseline',
    closedLoopRecycledM3: 14200,
    bagasseWashingCircuitM3: 11500,
    aloeCellularWaterM3: 6800,
    agriBioFertigationM3: 18500,
    totalWaterConservedM3: 51000,
    freshwaterWithdrawalM3: 112000,
    waterIntensityM3PerTon: 14.8,
    recyclingRatePercent: 41.2,
    olympicPoolsEquiv: 20,
    milestone: 'Pilot Counter-Current Bagasse Pulp Wash Line',
    engineeringBreakthrough: 'Initial installation of counter-current decantation to replace single-pass washdowns.',
  },
  {
    year: 2023,
    period: '2023 Scaled',
    closedLoopRecycledM3: 38400,
    bagasseWashingCircuitM3: 32800,
    aloeCellularWaterM3: 19200,
    agriBioFertigationM3: 44600,
    totalWaterConservedM3: 135000,
    freshwaterWithdrawalM3: 98000,
    waterIntensityM3PerTon: 9.6,
    recyclingRatePercent: 58.4,
    olympicPoolsEquiv: 54,
    milestone: 'Indus Solar Condensation & Aloe Dehydration Circuit',
    engineeringBreakthrough: 'Recovering intrinsic plant cellular vapor during aloe vera juice concentration.',
  },
  {
    year: 2024,
    period: '2024 Expansion',
    closedLoopRecycledM3: 86500,
    bagasseWashingCircuitM3: 78500,
    aloeCellularWaterM3: 42000,
    agriBioFertigationM3: 98000,
    totalWaterConservedM3: 305000,
    freshwaterWithdrawalM3: 74000,
    waterIntensityM3PerTon: 5.8,
    recyclingRatePercent: 72.8,
    olympicPoolsEquiv: 122,
    milestone: 'Membrane Bioreactor (MBR) + Reverse Osmosis Looping',
    engineeringBreakthrough: 'Polishing 99.2% of thermoforming condensate for immediate high-pressure boiler re-injection.',
  },
  {
    year: 2025,
    period: '2025 Accelerated',
    closedLoopRecycledM3: 168000,
    bagasseWashingCircuitM3: 146000,
    aloeCellularWaterM3: 78500,
    agriBioFertigationM3: 184500,
    totalWaterConservedM3: 577000,
    freshwaterWithdrawalM3: 52000,
    waterIntensityM3PerTon: 3.4,
    recyclingRatePercent: 84.6,
    olympicPoolsEquiv: 231,
    milestone: 'Zero Liquid Discharge (ZLD) Certification on Bagasse Unit',
    engineeringBreakthrough: 'All residual effluents clarified into agricultural bio-fertilizer fertigation diluents.',
  },
  {
    year: 2026,
    period: '2026 Target',
    closedLoopRecycledM3: 294000,
    bagasseWashingCircuitM3: 256000,
    aloeCellularWaterM3: 138000,
    agriBioFertigationM3: 312000,
    totalWaterConservedM3: 1000000,
    freshwaterWithdrawalM3: 38000,
    waterIntensityM3PerTon: 2.1,
    recyclingRatePercent: 91.8,
    olympicPoolsEquiv: 400,
    milestone: '1 Billion Litres Benchmark · Indus Aquifer Protection Pledge',
    engineeringBreakthrough: 'Full multi-effect vacuum evaporation recovering 96% of thermal energy and pure condensate.',
  },
  {
    year: 2027,
    period: '2027 Projected',
    closedLoopRecycledM3: 460000,
    bagasseWashingCircuitM3: 410000,
    aloeCellularWaterM3: 215000,
    agriBioFertigationM3: 495000,
    totalWaterConservedM3: 1580000,
    freshwaterWithdrawalM3: 28000,
    waterIntensityM3PerTon: 1.4,
    recyclingRatePercent: 95.4,
    olympicPoolsEquiv: 632,
    milestone: 'AWS (Alliance for Water Stewardship) Platinum Standard Hub',
    engineeringBreakthrough: 'Regional hydrologic positive footprint returning more polished water to aquifers than consumed.',
  },
];

type UnitType = 'm3' | 'ML' | 'MGal';
type ViewMode = 'volume' | 'efficiency' | 'processes';

interface BioRefineryWaterChartProps {
  onOpenInquiry?: (topic?: string) => void;
}

export const BioRefineryWaterChart: React.FC<BioRefineryWaterChartProps> = ({ onOpenInquiry }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('volume');
  const [unit, setUnit] = useState<UnitType>('ML');
  const [selectedYear, setSelectedYear] = useState<number>(2026);

  // Conversion factor from m³ to selected display unit
  const getUnitMultiplier = (valM3: number): number => {
    switch (unit) {
      case 'ML':
        return +(valM3 / 1000).toFixed(1);
      case 'MGal':
        return +((valM3 * 264.172) / 1000000).toFixed(2);
      case 'm3':
      default:
        return Math.round(valM3);
    }
  };

  const unitLabel = unit === 'ML' ? 'Megalitres (ML)' : unit === 'MGal' ? 'Million Gallons (MGal)' : 'Cubic Meters (m³)';
  const unitSuffix = unit === 'ML' ? 'ML' : unit === 'MGal' ? 'MGal' : 'm³';

  // Format data for chart
  const chartData = waterConservationData.map((d) => ({
    year: d.year,
    name: `${d.year}`,
    closedLoop: getUnitMultiplier(d.closedLoopRecycledM3),
    bagasse: getUnitMultiplier(d.bagasseWashingCircuitM3),
    aloeWater: getUnitMultiplier(d.aloeCellularWaterM3),
    agriSavings: getUnitMultiplier(d.agriBioFertigationM3),
    totalConserved: getUnitMultiplier(d.totalWaterConservedM3),
    freshwaterWithdrawal: getUnitMultiplier(d.freshwaterWithdrawalM3),
    waterIntensity: d.waterIntensityM3PerTon,
    recyclingRate: d.recyclingRatePercent,
    raw: d,
  }));

  const activeRecord =
    waterConservationData.find((d) => d.year === selectedYear) ||
    waterConservationData[4]; // Default 2026

  // Custom Recharts Tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload.raw as WaterConservationRecord;
      return (
        <div className="bg-[#081A33] text-white p-4 rounded-2xl shadow-2xl border border-slate-700/80 text-xs space-y-2.5 max-w-xs z-50">
          <div className="flex items-center justify-between pb-1.5 border-b border-slate-700">
            <span className="font-extrabold text-sm text-[#E4CB83]">{item.period}</span>
            <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-[10px] font-bold">
              {item.recyclingRatePercent}% Recycled
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                <span>Total Water Conserved:</span>
              </span>
              <strong className="text-white font-mono">
                {getUnitMultiplier(item.totalWaterConservedM3).toLocaleString()} {unitSuffix}
              </strong>
            </div>

            <div className="flex justify-between items-center text-slate-400 text-[11px]">
              <span>Closed-Loop Recycled:</span>
              <span className="text-slate-200 font-mono">
                {getUnitMultiplier(item.closedLoopRecycledM3).toLocaleString()} {unitSuffix}
              </span>
            </div>

            <div className="flex justify-between items-center text-slate-400 text-[11px]">
              <span>Bagasse Pulp Circuit:</span>
              <span className="text-slate-200 font-mono">
                {getUnitMultiplier(item.bagasseWashingCircuitM3).toLocaleString()} {unitSuffix}
              </span>
            </div>

            <div className="flex justify-between items-center text-slate-400 text-[11px]">
              <span>Aloe Cellular Water:</span>
              <span className="text-slate-200 font-mono">
                {getUnitMultiplier(item.aloeCellularWaterM3).toLocaleString()} {unitSuffix}
              </span>
            </div>

            <div className="flex justify-between items-center text-slate-400 text-[11px]">
              <span>In-Field Drip Savings:</span>
              <span className="text-slate-200 font-mono">
                {getUnitMultiplier(item.agriBioFertigationM3).toLocaleString()} {unitSuffix}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between text-[11px]">
            <span className="text-[#E4CB83]">Water Intensity:</span>
            <span className="font-bold text-white font-mono">
              {item.waterIntensityM3PerTon} m³/MT finished
            </span>
          </div>

          <div className="text-[10px] text-cyan-300 bg-cyan-950/50 p-2 rounded-lg border border-cyan-800/40 leading-snug">
            💧 Equiv. to <strong>{item.olympicPoolsEquiv} Olympic swimming pools</strong> preserved.
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-[#E4E7EC] rounded-3xl p-4 sm:p-8 space-y-6 shadow-sm">
      {/* Top Header & Context */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E4E7EC]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="p-1.5 bg-[#081A33] text-cyan-400 rounded-lg shrink-0">
              <Droplets className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-800 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
              Zero Liquid Discharge · Indus Basin Hydrology
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#081A33] tracking-tight">
            Bio-Refinery Water Stewardship & Year-Over-Year Conservation
          </h3>
          <p className="text-xs sm:text-sm text-[#475467] mt-1 max-w-2xl leading-relaxed">
            Telemetry tracking closed-loop pulp washing loops, botanical cellular water extraction from Aloe Vera, 
            and membrane bioreactor recycling across manufacturing and agronomic drip networks (2022–2027).
          </p>
        </div>

        {/* View Mode & Unit Selector Strip */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start lg:self-center max-w-full">
          {/* Unit Toggle */}
          <div className="inline-flex flex-wrap p-1 bg-[#F8F7F2] border border-[#E4E7EC] rounded-xl text-xs font-semibold max-w-full">
            <button
              type="button"
              onClick={() => setUnit('ML')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                unit === 'ML'
                  ? 'bg-white text-[#081A33] shadow-xs font-bold'
                  : 'text-[#667085] hover:text-[#081A33]'
              }`}
              title="Megalitres (1,000 m³ / 1 Million Litres)"
            >
              ML (Megalitres)
            </button>
            <button
              type="button"
              onClick={() => setUnit('m3')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                unit === 'm3'
                  ? 'bg-white text-[#081A33] shadow-xs font-bold'
                  : 'text-[#667085] hover:text-[#081A33]'
              }`}
              title="Cubic Meters (m³)"
            >
              m³ (Cubic Metres)
            </button>
            <button
              type="button"
              onClick={() => setUnit('MGal')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                unit === 'MGal'
                  ? 'bg-white text-[#081A33] shadow-xs font-bold'
                  : 'text-[#667085] hover:text-[#081A33]'
              }`}
              title="Million US Gallons"
            >
              MGal
            </button>
          </div>

          {/* Mode Selector */}
          <div className="inline-flex flex-wrap p-1 bg-[#F8F7F2] border border-[#E4E7EC] rounded-xl text-xs font-semibold max-w-full">
            <button
              type="button"
              onClick={() => setViewMode('volume')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'volume'
                  ? 'bg-[#081A33] text-white shadow-xs'
                  : 'text-[#667085] hover:text-[#081A33]'
              }`}
            >
              <Waves className="w-3.5 h-3.5 text-cyan-400" />
              <span>Volume</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('efficiency')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'efficiency'
                  ? 'bg-[#081A33] text-white shadow-xs'
                  : 'text-[#667085] hover:text-[#081A33]'
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-[#E4CB83]" />
              <span>Recycling %</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('processes')}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'processes'
                  ? 'bg-[#081A33] text-white shadow-xs'
                  : 'text-[#667085] hover:text-[#081A33]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              <span>Processes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Recharts Chart Canvas */}
      <div className="w-full min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#667085] mb-2 px-1">
          <span className="font-semibold flex flex-wrap items-center gap-1.5 text-[#081A33]">
            <span>Active Y-Axis:</span>
            <span className="font-mono text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded font-bold">
              {viewMode === 'efficiency' ? 'Recycling Rate (%) & Water Intensity (m³/MT)' : unitLabel}
            </span>
          </span>
          <span className="text-[11px]">Click or hover any year to inspect refinery telemetry</span>
        </div>

        <div className="h-72 sm:h-96 w-full bg-gradient-to-b from-[#F8FAFC]/50 to-white rounded-2xl p-1.5 sm:p-2 border border-[#E4E7EC]">
          <ResponsiveContainer width="100%" height="100%">
            {viewMode === 'volume' ? (
              <AreaChart
                data={chartData}
                margin={{ top: 20, right: 12, left: -8, bottom: 10 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload[0]) {
                    setSelectedYear(e.activePayload[0].payload.year);
                  }
                }}
              >
                <defs>
                  <linearGradient id="colorClosedLoop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284C7" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0284C7" stopOpacity={0.15} />
                  </linearGradient>
                  <linearGradient id="colorBagasse" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0D9488" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#0D9488" stopOpacity={0.15} />
                  </linearGradient>
                  <linearGradient id="colorAloe" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C5A04A" stopOpacity={0.85} />
                    <stop offset="95%" stopColor="#C5A04A" stopOpacity={0.15} />
                  </linearGradient>
                  <linearGradient id="colorAgri" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0.15} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tick={{ fill: '#475467', fontSize: 12, fontWeight: 600 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  tickFormatter={(val) => `${val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  wrapperStyle={{ paddingBottom: '12px', fontSize: '11px', fontWeight: 600 }}
                />

                <ReferenceLine
                  x="2026"
                  stroke="#C5A04A"
                  strokeDasharray="4 4"
                  label={{
                    value: '1.0 GL TARGET',
                    position: 'top',
                    fill: '#C5A04A',
                    fontSize: 10,
                    fontWeight: 800,
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="closedLoop"
                  name="Closed-Loop MBR Recycled"
                  stackId="1"
                  stroke="#0284C7"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorClosedLoop)"
                />
                <Area
                  type="monotone"
                  dataKey="bagasse"
                  name="Bagasse Pulp Circuit"
                  stackId="1"
                  stroke="#0D9488"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorBagasse)"
                />
                <Area
                  type="monotone"
                  dataKey="aloeWater"
                  name="Aloe Botanical Water Recovery"
                  stackId="1"
                  stroke="#C5A04A"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAloe)"
                />
                <Area
                  type="monotone"
                  dataKey="agriSavings"
                  name="In-Field Bio-Fertigation Savings"
                  stackId="1"
                  stroke="#059669"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAgri)"
                />
              </AreaChart>
            ) : viewMode === 'efficiency' ? (
              <ComposedChart
                data={chartData}
                margin={{ top: 20, right: 8, left: -8, bottom: 10 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload[0]) {
                    setSelectedYear(e.activePayload[0].payload.year);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tick={{ fill: '#475467', fontSize: 12, fontWeight: 600 }}
                />
                {/* Left Axis: Recycling Rate % */}
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  domain={[0, 100]}
                  width={42}
                  tickLine={false}
                  axisLine={{ stroke: '#0284C7' }}
                  tick={{ fill: '#0284C7', fontSize: 10, fontWeight: 600 }}
                  tickFormatter={(val) => `${val}%`}
                />
                {/* Right Axis: Water Intensity (m3/MT) */}
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  domain={[0, 16]}
                  width={52}
                  tickLine={false}
                  axisLine={{ stroke: '#D97706' }}
                  tick={{ fill: '#D97706', fontSize: 10, fontWeight: 600 }}
                  tickFormatter={(val) => `${val} m³`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="top"
                  align="right"
                  wrapperStyle={{ paddingBottom: '12px', fontSize: '11px', fontWeight: 600 }}
                />

                <Bar
                  yAxisId="right"
                  dataKey="waterIntensity"
                  name="Freshwater Intensity (m³/MT finished goods)"
                  fill="#F59E0B"
                  radius={[6, 6, 0, 0]}
                  barSize={32}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={`cell-${entry.year}`}
                      fill={entry.year === selectedYear ? '#C5A04A' : '#FCD34D'}
                    />
                  ))}
                </Bar>

                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="recyclingRate"
                  name="Closed-Loop Recirculation Rate (%)"
                  stroke="#0284C7"
                  strokeWidth={3.5}
                  dot={{ r: 5, fill: '#081A33', stroke: '#0284C7', strokeWidth: 2 }}
                  activeDot={{ r: 8, fill: '#38BDF8' }}
                />
              </ComposedChart>
            ) : (
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 25, left: 0, bottom: 10 }}
                onClick={(e: any) => {
                  if (e && e.activePayload && e.activePayload[0]) {
                    setSelectedYear(e.activePayload[0].payload.year);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tick={{ fill: '#475467', fontSize: 12, fontWeight: 600 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={{ stroke: '#CBD5E1' }}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  tickFormatter={(val) => `${val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="top"
                  align="right"
                  wrapperStyle={{ paddingBottom: '12px', fontSize: '11px', fontWeight: 600 }}
                />

                <Bar dataKey="closedLoop" name="MBR Polish Recycled" fill="#0284C7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="bagasse" name="Bagasse Counter-Current" fill="#0D9488" radius={[4, 4, 0, 0]} />
                <Bar dataKey="aloeWater" name="Botanical Water Recovery" fill="#C5A04A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="agriSavings" name="In-Field Bio-Drip" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Year Selection Strip & Selected Year Drill-Down Card */}
      <div className="space-y-4 pt-2">
        {/* Quick Year Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-xs font-bold text-[#667085] flex items-center gap-1 shrink-0 pl-1">
            <Calendar className="w-3.5 h-3.5 text-[#C5A04A]" />
            <span>Select Focus Year:</span>
          </span>
          {waterConservationData.map((d) => (
            <button
              key={d.year}
              type="button"
              onClick={() => setSelectedYear(d.year)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                selectedYear === d.year
                  ? 'bg-[#081A33] text-[#E4CB83] shadow-xs ring-2 ring-[#C5A04A]/50'
                  : 'bg-[#F8F7F2] text-[#475467] hover:bg-[#E4E7EC]'
              }`}
            >
              {d.year} {d.year >= 2026 && '★'}
            </button>
          ))}
        </div>

        {/* Active Year Detailed Telemetry Inspector */}
        <div className="bg-gradient-to-r from-[#081A33] via-[#0E284D] to-[#102B52] text-white rounded-2xl p-4 sm:p-6 shadow-md border border-slate-700/60">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Left Column: Big metrics */}
            <div className="md:col-span-5 space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#C5A04A] text-[#081A33] text-xs font-extrabold uppercase">
                  {activeRecord.period}
                </span>
                <span className="text-xs text-cyan-300 font-medium">
                  {activeRecord.milestone}
                </span>
              </div>

              <div>
                <div className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight flex items-baseline gap-2">
                  <span>{getUnitMultiplier(activeRecord.totalWaterConservedM3).toLocaleString()}</span>
                  <span className="text-lg font-bold text-cyan-400">{unitSuffix}</span>
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Conserved & recycled water volume across closed-loop processes.
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1.5 rounded-xl">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  Preserves equivalent to <strong>{activeRecord.olympicPoolsEquiv} Olympic swimming pools</strong> of Indus basin groundwater.
                </span>
              </div>
            </div>

            {/* Middle Column: 3 Process Highlights */}
            <div className="md:col-span-4 grid grid-cols-2 gap-3 text-xs">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-[10px] text-slate-400 font-medium">Recycling Efficiency</div>
                <div className="text-xl font-bold text-cyan-300 mt-0.5 font-mono">
                  {activeRecord.recyclingRatePercent}%
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">Closed-loop recirculation</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-[10px] text-slate-400 font-medium">Water Intensity</div>
                <div className="text-xl font-bold text-[#E4CB83] mt-0.5 font-mono">
                  {activeRecord.waterIntensityM3PerTon} <span className="text-xs font-normal">m³/MT</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">Down from 14.8 baseline</div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-3 col-span-2">
                <div className="text-[10px] text-slate-400 font-medium">Freshwater Withdrawal Abatement</div>
                <div className="text-sm font-bold text-white mt-0.5 flex items-center justify-between">
                  <span>Net municipal draw:</span>
                  <span className="font-mono text-cyan-200">
                    {getUnitMultiplier(activeRecord.freshwaterWithdrawalM3).toLocaleString()} {unitSuffix}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Engineering Insight & Inquiry */}
            <div className="md:col-span-3 space-y-3 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 md:pl-5 pt-3 md:pt-0">
              <div>
                <span className="text-[10px] font-bold text-[#C5A04A] uppercase tracking-wider block">
                  Engineering Breakthrough
                </span>
                <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                  {activeRecord.engineeringBreakthrough}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenInquiry &&
                  onOpenInquiry(
                    `Bio-Refinery Water Stewardship Telemetry Inquiry (${activeRecord.year} Milestone)`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#C5A04A] hover:bg-[#D4AF37] text-[#081A33] rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <span>Request Water Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Process Pillars Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
        <div className="p-4 bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0284C7]" />
            <h4 className="text-xs font-bold text-[#081A33]">MBR Membrane Recirculation</h4>
          </div>
          <p className="text-[11px] text-[#667085] leading-relaxed">
            Ultrafiltration membranes clarify wash wastewater to potable clarity for repeated thermoforming cycles.
          </p>
        </div>

        <div className="p-4 bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
            <h4 className="text-xs font-bold text-[#081A33]">Counter-Current Bagasse Pulping</h4>
          </div>
          <p className="text-[11px] text-[#667085] leading-relaxed">
            Cascading water loops reduce freshwater intake per metric ton of molded sugarcane fiber by 84%.
          </p>
        </div>

        <div className="p-4 bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C5A04A]" />
            <h4 className="text-xs font-bold text-[#081A33]">Botanical Cellular Condensate</h4>
          </div>
          <p className="text-[11px] text-[#667085] leading-relaxed">
            Vacuum dehydration captures pure water from fresh Indus aloe leaves, supplying internal formulation lines.
          </p>
        </div>

        <div className="p-4 bg-[#FAF9F5] border border-[#E4E7EC] rounded-2xl">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#059669]" />
            <h4 className="text-xs font-bold text-[#081A33]">In-Field Bio-Drip Fertigation</h4>
          </div>
          <p className="text-[11px] text-[#667085] leading-relaxed">
            Bio-tablets & organic liquid compost enhance soil water retention by 48%, mitigating aquifer depletion.
          </p>
        </div>
      </div>
    </div>
  );
};
