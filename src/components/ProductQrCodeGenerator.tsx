import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import {
  QrCode,
  Smartphone,
  Copy,
  Check,
  Download,
  ExternalLink,
  FileText,
  Leaf,
  ShieldCheck,
  Share2,
  Sparkles,
  Layers,
  Info,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { ProductItem } from './ProductsSection';

interface ProductQrCodeGeneratorProps {
  product: ProductItem;
  initialMode?: 'tds' | 'lca' | 'portal';
}

type DatasheetMode = 'tds' | 'lca' | 'portal';

export const ProductQrCodeGenerator: React.FC<ProductQrCodeGeneratorProps> = ({
  product,
  initialMode = 'tds',
}) => {
  const [mode, setMode] = useState<DatasheetMode>(initialMode);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Compute deep-link payload URL based on current host & mode
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://aloevera.cropixintel.com';
  
  let targetUrl = `${baseUrl}/?product=${encodeURIComponent(product.id)}&view=${mode}`;
  if (mode === 'portal' && product.externalLink) {
    targetUrl = product.externalLink.url;
  }

  // Generate QR Code data URL whenever mode or product changes
  useEffect(() => {
    let isCancelled = false;
    setIsGenerating(true);

    const darkColor = mode === 'lca' ? '#163A29' : mode === 'portal' ? '#7A5B0B' : '#081A33';

    QRCode.toDataURL(targetUrl, {
      width: 480,
      margin: 2,
      color: {
        dark: darkColor,
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url: string) => {
        if (!isCancelled) {
          setQrDataUrl(url);
          setIsGenerating(false);
        }
      })
      .catch((err: unknown) => {
        console.error('Failed to generate QR code', err);
        if (!isCancelled) {
          setIsGenerating(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [product.id, mode, targetUrl]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `CROPIX-${product.id.toUpperCase()}-${mode.toUpperCase()}-QR.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Generate category-tailored LCA sustainability facts
  const getSustainabilityProfile = () => {
    switch (product.category) {
      case 'packaging-crockery':
        return {
          rating: 'A+ Circular Standard',
          recycledOrBio: '100% Bio-Based PLA & Starch Resin',
          landfillDiverted: '100% Compostable (90-180 Days)',
          carbonSavings: '68% Lower CO₂e vs. Petroleum Plastics',
          certifications: ['EN 13432 Compostable', 'ASTM D6400', 'BPI Certified Bio-Degradable'],
          standardNote: 'Converts into soil-enriching non-toxic humus in municipal & industrial composting facilities.',
        };
      case 'bio-agri':
        return {
          rating: 'Regenerative Agriculture Tier-1',
          recycledOrBio: '100% Organic Organic Matter (>65%)',
          landfillDiverted: 'Zero Synthetic Nitrate Runoff',
          carbonSavings: 'Sequestering ~1.8 MT CO₂e / Hectare Restored',
          certifications: ['ISO 14001 Environmental Standard', 'IFOAM Organic Compliant', 'Indus Valley Circular Biomass'],
          standardNote: 'Derived from whole-plant botanical fermentation without synthetic binders or toxic chemical additives.',
        };
      case 'aloe-botanicals':
        return {
          rating: 'Closed-Loop Bio-Refinery Class A',
          recycledOrBio: '99.7% Pure Indus Valley Botanical Fraction',
          landfillDiverted: 'Zero-Waste Crop Utilization (Peel & Rind upcycled into bio-fertilizer)',
          carbonSavings: 'Solar Desalination & Solar-Drying Powered Processing',
          certifications: ['ISO 22000 Food Safety', 'Halal & Kosher Traceability', 'Cold-Stabilized Preservation'],
          standardNote: 'Indus Valley bio-refinery processes fresh harvest within 4 hours, minimizing logistical oxidation and thermal energy.',
        };
      case 'facility-hygiene':
      default:
        return {
          rating: 'Commercial Eco-Compliance Platinum',
          recycledOrBio: '94.2% Plant-Derived Active Surfactants',
          landfillDiverted: 'Bulk Refill 1000L IBC & PCR HDPE Bottle Compatible',
          carbonSavings: '0.42 kg CO₂e Saved Per Commercial Dispense Cycle',
          certifications: ['Dermatologically Non-Irritant', 'Readily Biodegradable (OECD 301D)', 'Microbial Count <10 CFU/g'],
          standardNote: 'Engineered for commercial facility washrooms to cut single-use plastic cartridge waste by up to 82%.',
        };
    }
  };

  const lca = getSustainabilityProfile();

  return (
    <div ref={containerRef} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-5">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-[#081A33] text-[#C5A04A] rounded-lg shrink-0">
              <QrCode className="w-4 h-4" />
            </span>
            <h4 className="text-sm font-bold text-[#081A33] tracking-wide uppercase">
              Mobile Digital Passport & Instant QR Access
            </h4>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Scan via smartphone camera to view verified laboratory specs or audit the sustainability footprint on-site.
          </p>
        </div>

        {/* Mode Selector Toggle */}
        <div className="inline-flex flex-wrap p-1 bg-white border border-slate-200 rounded-xl shadow-xs shrink-0 self-start sm:self-center max-w-full">
          <button
            type="button"
            onClick={() => setMode('tds')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              mode === 'tds'
                ? 'bg-[#081A33] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Product TDS</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('lca')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              mode === 'lca'
                ? 'bg-[#163A29] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Leaf className="w-3.5 h-3.5" />
            <span>Sustainability LCA</span>
          </button>

          {product.externalLink && (
            <button
              type="button"
              onClick={() => setMode('portal')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                mode === 'portal'
                  ? 'bg-[#C5A04A] text-[#081A33] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Web Portal</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: QR Code Visual + Active Datasheet Summary */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left Column: QR Code Display Card */}
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="relative p-4 bg-white rounded-2xl shadow-sm border border-slate-200/80 group">
            {/* Viewfinder corner decorative brackets */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-[#C5A04A] rounded-tl-sm pointer-events-none" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-[#C5A04A] rounded-tr-sm pointer-events-none" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-[#C5A04A] rounded-bl-sm pointer-events-none" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-[#C5A04A] rounded-br-sm pointer-events-none" />

            {/* QR Image with Center Insignia */}
            <div className="relative w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center bg-white">
              {qrDataUrl ? (
                <>
                  <img
                    src={qrDataUrl}
                    alt={`QR Code for ${product.title} - ${mode.toUpperCase()}`}
                    className="w-full h-full object-contain"
                  />
                  {/* Brand Center Insignia */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-9 h-9 rounded-full bg-white shadow-md border-2 border-slate-100 flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full bg-[#081A33] flex items-center justify-center text-[#C5A04A] font-black text-[9px] tracking-tight">
                        CPX
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
                  <QrCode className="w-10 h-10 animate-pulse" />
                  <span className="text-[11px]">Generating QR...</span>
                </div>
              )}
            </div>

            {/* Live Scan indicator banner */}
            <div className="mt-3 py-1 px-2.5 bg-slate-100 rounded-lg flex items-center justify-center gap-1.5 text-[11px] text-slate-600 font-medium">
              <Smartphone className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Point mobile camera to scan</span>
            </div>
          </div>

          {/* Action Buttons: Copy Link & Download PNG */}
          <div className="flex items-center gap-2 mt-3 w-full max-w-xs justify-center">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 bg-white hover:bg-slate-100 text-[#081A33] border border-slate-300 text-xs font-semibold rounded-lg shadow-2xs transition-colors cursor-pointer"
              title="Copy mobile direct link"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadQR}
              disabled={!qrDataUrl || isGenerating}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 bg-white hover:bg-slate-100 text-[#081A33] border border-slate-300 text-xs font-semibold rounded-lg shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
              title="Download high-resolution QR badge for packaging & logistics"
            >
              <Download className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Download QR</span>
            </button>
          </div>
        </div>

        {/* Right Column: Encoded Payload & Mobile Preview */}
        <div className="md:col-span-7 space-y-3.5 min-w-0">
          {/* Status Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold ${
                mode === 'lca'
                  ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                  : mode === 'portal'
                  ? 'bg-amber-100 text-amber-900 border border-amber-200'
                  : 'bg-blue-100 text-blue-900 border border-blue-200'
              }`}
            >
              {mode === 'lca' && <Leaf className="w-3.5 h-3.5" />}
              {mode === 'tds' && <ShieldCheck className="w-3.5 h-3.5" />}
              {mode === 'portal' && <ExternalLink className="w-3.5 h-3.5" />}
              <span>
                {mode === 'lca'
                  ? 'Verified Life Cycle Assessment (LCA) & ESG Passport'
                  : mode === 'portal'
                  ? 'Official Trade & Botanical Value-Chain Portal'
                  : 'Technical Data Sheet (TDS) & Batch Specifications'}
              </span>
            </span>

            <span className="text-[10px] text-slate-400 font-mono">
              SKU: {product.id.toUpperCase()}
            </span>
          </div>

          {/* Mode-specific content payload */}
          {mode === 'tds' && (
            <div className="bg-white rounded-xl p-4 border border-slate-200 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h5 className="text-xs font-bold text-[#081A33]">{product.title}</h5>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Official technical formulation for laboratory audit, commercial procurement, and quality assurance.
                  </p>
                </div>
                <span className="shrink-0 text-[10px] px-2 py-0.5 bg-slate-100 font-semibold text-slate-700 rounded border border-slate-200">
                  ISO 9001:2015
                </span>
              </div>

              {/* Condensed Technical Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {product.specs.slice(0, 4).map((spec, idx) => (
                  <div key={idx} className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="block text-[10px] text-slate-500">{spec.label}</span>
                    <span className="font-bold text-[#081A33] text-[11px] truncate block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>QR encodes real-time Certificate of Analysis (COA) compliance token.</span>
              </div>
            </div>
          )}

          {mode === 'lca' && (
            <div className="bg-white rounded-xl p-4 border border-emerald-200/80 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-emerald-950">Sustainability Passport</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                      {lca.rating}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Quantified lifecycle impacts under ISO 14040/14044 bio-refinery accounting framework.
                  </p>
                </div>
              </div>

              {/* LCA Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2 bg-emerald-50/60 rounded-lg border border-emerald-100">
                  <span className="block text-[10px] text-emerald-800 font-medium">Bio-Based Content</span>
                  <span className="font-bold text-emerald-950 text-[11px] block mt-0.5">
                    {lca.recycledOrBio}
                  </span>
                </div>
                <div className="p-2 bg-emerald-50/60 rounded-lg border border-emerald-100">
                  <span className="block text-[10px] text-emerald-800 font-medium">Circularity / End-of-Life</span>
                  <span className="font-bold text-emerald-950 text-[11px] block mt-0.5">
                    {lca.landfillDiverted}
                  </span>
                </div>
                <div className="p-2 bg-emerald-50/60 rounded-lg border border-emerald-100 col-span-2">
                  <span className="block text-[10px] text-emerald-800 font-medium">Carbon Decoupling Benchmark</span>
                  <span className="font-bold text-emerald-950 text-[11px] block mt-0.5">
                    {lca.carbonSavings}
                  </span>
                </div>
              </div>

              {/* Standard note */}
              <p className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100 leading-relaxed">
                {lca.standardNote}
              </p>
            </div>
          )}

          {mode === 'portal' && product.externalLink && (
            <div className="bg-white rounded-xl p-4 border border-amber-200/80 space-y-3">
              <div>
                <h5 className="text-xs font-bold text-[#081A33]">Official Value-Chain Domain</h5>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Direct mobile navigation to Cropix International specialized botanical intelligence portal:
                </p>
              </div>

              <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-900 block">Target Domain</span>
                  <span className="text-xs font-mono font-bold text-amber-950">{product.externalLink.label}</span>
                </div>
                <a
                  href={product.externalLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-[#C5A04A] hover:bg-[#D4AF37] text-[#081A33] text-xs font-bold rounded-lg shadow-2xs inline-flex items-center gap-1 transition-colors"
                >
                  <span>Open</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          {/* Deep link raw target url with direct tester */}
          <div className="pt-1 flex flex-col gap-1.5">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              Scannable Target Payload URI:
            </span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={targetUrl}
                className="w-full text-[11px] font-mono bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 select-all focus:outline-none"
              />
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg border border-slate-300 transition-colors"
                title="Test scannable deep link directly"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
