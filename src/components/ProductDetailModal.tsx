import React, { useState, useEffect } from 'react';
import { ProductItem } from './ProductsSection';
import {
  X,
  CheckCircle,
  Package,
  ArrowRight,
  ShieldCheck,
  Images,
  Sparkles,
  QrCode,
  FileText,
  Leaf,
  Layers,
  Smartphone,
  CheckCircle2,
  ExternalLink,
  Download,
  Share2,
} from 'lucide-react';
import { ProductQrCodeGenerator } from './ProductQrCodeGenerator';
import { SmartImage } from './SmartImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onInquire: (topic: string) => void;
  initialTab?: 'overview' | 'qr' | 'sustainability';
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onInquire,
  initialTab = 'overview',
}) => {
  const [activeImage, setActiveImage] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'overview' | 'qr' | 'sustainability'>('overview');

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setActiveTab(initialTab);
    }
  }, [product, initialTab]);

  if (!product) return null;

  const currentDisplayImage = activeImage || product.image;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] overflow-hidden flex flex-col relative">
        
        {/* Header Visual with Gallery Navigation */}
        <div className="relative h-60 sm:h-80 lg:h-96 w-full overflow-hidden bg-[#0B1524] shrink-0">
          <SmartImage
            src={currentDisplayImage}
            alt={product.title}
            studioFraming={true}
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none" />
          
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-2 z-10">
            {/* Quick QR Toggle Button on Visual Header */}
            <button
              onClick={() => setActiveTab(activeTab === 'qr' ? 'overview' : 'qr')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer shadow-md ${
                activeTab === 'qr'
                  ? 'bg-[#C5A04A] text-[#081A33] ring-2 ring-white/50'
                  : 'bg-black/60 hover:bg-black/85 text-white'
              }`}
              title="Generate Scannable Mobile QR Code"
            >
              <QrCode className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span className="hidden sm:inline">Mobile QR Code</span>
            </button>

            <button
              onClick={onClose}
              className="bg-black/60 hover:bg-black/85 text-white p-2 rounded-full backdrop-blur-xs transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 text-white">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="text-[11px] sm:text-xs font-semibold text-[#E4CB83] uppercase tracking-wider">
                {product.categoryName}
              </span>
              {product.badge && (
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded text-white font-medium border border-white/20">
                  {product.badge}
                </span>
              )}
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono border border-emerald-400/30 flex items-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5" />
                Verified ISO Spec
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold leading-tight drop-shadow-xs">{product.title}</h3>
          </div>
        </div>

        {/* Gallery Thumbnails Strip (if multiple photos available) */}
        {product.gallery && product.gallery.length > 1 && (
          <div className="bg-slate-100 p-2.5 border-b border-[#E4E7EC] flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-[#697586] flex items-center gap-1.5 shrink-0 pl-1">
              <Images className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span className="text-[11px]">Views:</span>
            </span>
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`relative w-11 h-11 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                  currentDisplayImage === imgUrl
                    ? 'border-[#C5A04A] ring-2 ring-[#C5A04A]/50 scale-105'
                    : 'border-slate-300 hover:border-slate-400 opacity-75 hover:opacity-100'
                }`}
              >
                <SmartImage
                  src={imgUrl}
                  alt={`Photo view ${idx + 1}`}
                  studioFraming={true}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Modal Navigation Tabs */}
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 pt-3 flex items-center gap-4 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'overview'
                ? 'border-[#081A33] text-[#081A33]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4 text-[#C5A04A]" />
            <span>Specifications & Overview</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('qr')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'qr'
                ? 'border-[#081A33] text-[#081A33]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <QrCode className="w-4 h-4 text-[#C5A04A]" />
            <span className="flex items-center gap-1.5">
              <span>Mobile QR & Datasheet</span>
              <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-800 text-[9px] font-bold rounded-full">
                Instant Scan
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sustainability')}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'sustainability'
                ? 'border-[#081A33] text-[#081A33]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>Sustainability LCA</span>
          </button>
        </div>

        {/* Content Body Based on Tab */}
        <div className="p-4 sm:p-8 space-y-5 sm:space-y-6 flex-1">
          {activeTab === 'overview' && (
            <>
              {/* Quick Callout to Mobile QR */}
              <div className="p-3.5 bg-gradient-to-r from-[#081A33] to-[#102B52] rounded-2xl text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#C5A04A] shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span>Need On-Site Specs or Sustainability Audit on Mobile?</span>
                      <span className="text-[10px] bg-[#C5A04A] text-[#081A33] px-2 py-0.2 rounded font-bold uppercase tracking-wider">
                        New
                      </span>
                    </h5>
                    <p className="text-[11px] text-slate-300">
                      Scan the interactive QR code to load full TDS lab reports and ESG footprint onto your phone.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('qr')}
                  className="px-3.5 py-2 bg-[#C5A04A] hover:bg-[#D4AF37] text-[#081A33] text-xs font-bold rounded-xl shrink-0 transition-transform active:scale-95 cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Open QR Code</span>
                </button>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#102B52] mb-1.5">
                  Product Overview
                </h4>
                <p className="text-sm text-[#344054] leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#43845B] mb-2">
                  Key Formulations & Features
                </h4>
                <ul className="space-y-2">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#344054]">
                      <CheckCircle className="w-4 h-4 text-[#43845B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications Table */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#102B52]">
                    Commercial Specifications
                  </h4>
                  <button
                    type="button"
                    onClick={() => setActiveTab('qr')}
                    className="text-xs text-[#081A33] hover:text-[#C5A04A] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Generate Scannable TDS QR</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.specs.map((sp, idx) => (
                    <div key={idx} className="p-3 bg-[#F8F7F2] rounded-xl border border-[#E4E7EC]">
                      <div className="text-[11px] text-[#697586]">{sp.label}</div>
                      <div className="text-xs font-bold text-[#102B52] mt-0.5">{sp.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partnership tracks */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A04A] mb-2">
                  Available Supply Pathways
                </h4>
                <div className="flex flex-wrap gap-2 text-xs">
                  {product.partnershipTypes.map((pt, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-100 text-[#102B52] font-semibold rounded-lg border border-slate-200"
                    >
                      {pt}
                    </span>
                  ))}
                </div>
              </div>

              {/* External Dedicated Domain Link if present */}
              {product.externalLink && (
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-emerald-900 font-medium">
                    Official Value Chain & Technical Portal:
                    <strong className="block text-emerald-950 font-bold text-sm mt-0.5">
                      {product.externalLink.label}
                    </strong>
                  </div>
                  <a
                    href={product.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 bg-[#43845B] hover:bg-[#234D39] text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                  >
                    <span>Visit Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </>
          )}

          {activeTab === 'qr' && (
            <div className="space-y-4">
              <ProductQrCodeGenerator product={product} initialMode="tds" />
            </div>
          )}

          {activeTab === 'sustainability' && (
            <div className="space-y-4">
              <ProductQrCodeGenerator product={product} initialMode="lca" />
            </div>
          )}

          {/* Modal Footer with Inquiry & Certification Guarantee */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[#E4E7EC]">
            <div className="text-xs text-[#697586] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Full COA, safety data sheets, and custom branding upon request.</span>
            </div>

            <button
              onClick={() => {
                const topic = `Product Wholesale/OEM: ${product.title}`;
                onClose();
                onInquire(topic);
              }}
              className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-bold text-[#081A33] bg-[#C5A04A] hover:bg-[#D4AF37] rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>Request Wholesale / OEM Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

