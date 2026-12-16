import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BotanicalsSection, PlantDetail } from './components/BotanicalsSection';
import { ProductsSection, ProductItem } from './components/ProductsSection';
import { BioRefinerySection } from './components/BioRefinerySection';
import { AgricultureSection } from './components/AgricultureSection';
import { SustainabilityDashboard } from './components/SustainabilityDashboard';
import { CropixNews, NewsArticle } from './components/CropixNews';
import { CeoMessageSection } from './components/CeoMessageSection';
import { SocialPulseSection } from './components/SocialPulseSection';
import { BotanicalBlogSection } from './components/BotanicalBlogSection';
import { CorporateImpactSection } from './components/CorporateImpactSection';
import { PartnerTestimonialsSection } from './components/PartnerTestimonialsSection';
import { AboutSection } from './components/AboutSection';
import { TimelineSection } from './components/TimelineSection';
import { StrategicRoadmapSection } from './components/StrategicRoadmapSection';
import { PartnershipSection } from './components/PartnershipSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LiveChatWidget } from './components/LiveChatWidget';
import { PlantDetailModal } from './components/PlantDetailModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { NewsArticleModal } from './components/NewsArticleModal';
import { InquiryModal } from './components/InquiryModal';
import { LegalModal } from './components/LegalModal';
import { SearchModal } from './components/SearchModal';
import { IndustryGlossaryModal } from './components/IndustryGlossaryModal';
import { SearchIndexItem } from './data/searchIndex';
import { productCatalog } from './components/ProductsSection';

export default function App() {
  const [selectedPlant, setSelectedPlant] = useState<PlantDetail | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [productModalTab, setProductModalTab] = useState<'overview' | 'qr' | 'sustainability'>('overview');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('General Partnership');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [liveChatOpen, setLiveChatOpen] = useState(false);
  const [liveChatPrompt, setLiveChatPrompt] = useState<string | undefined>(undefined);
  const [glossaryModalOpen, setGlossaryModalOpen] = useState(false);
  const [glossaryInitialTerm, setGlossaryInitialTerm] = useState<string | null>(null);

  // Deep-link support for mobile QR scans (e.g. ?product=prod-xxx&view=specs|lca)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const prodId = params.get('product');
      const view = params.get('view');
      if (prodId) {
        const found = productCatalog.find(
          (p) => p.id.toLowerCase() === prodId.toLowerCase()
        );
        if (found) {
          setSelectedProduct(found);
          if (view === 'lca' || view === 'sustainability') {
            setProductModalTab('sustainability');
          } else if (view === 'specs' || view === 'tds' || view === 'qr') {
            setProductModalTab('qr');
          } else {
            setProductModalTab('overview');
          }
        }
      }
    } catch (e) {
      console.warn('Could not parse initial URL parameters', e);
    }
  }, []);

  const handleOpenGlossary = (termId?: string) => {
    if (termId) {
      setGlossaryInitialTerm(termId);
    }
    setGlossaryModalOpen(true);
  };

  const handleOpenChat = (prompt?: string) => {
    if (prompt) {
      setLiveChatPrompt(prompt);
    }
    setLiveChatOpen(true);
  };

  // Global keyboard shortcut for search (Cmd+K / Ctrl+K / "/")
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isTyping =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      } else if (e.key === '/' && !isTyping) {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenSearch = (query: string = '') => {
    setSearchInitialQuery(query);
    setSearchModalOpen(true);
  };

  const handleSelectSearchResult = (item: SearchIndexItem) => {
    setSearchModalOpen(false);

    // Smooth scroll to section
    if (item.targetSection) {
      const sectionEl = document.querySelector(item.targetSection);
      if (sectionEl) {
        sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    // Open item-specific modal or highlight
    if (item.id.startsWith('glossary-')) {
      const termId = item.id.replace('glossary-', '');
      handleOpenGlossary(termId);
      return;
    }

    if (item.type === 'botanical') {
      setSelectedPlant(item.originalData as PlantDetail);
    } else if (item.type === 'product') {
      setSelectedProduct(item.originalData as ProductItem);
    } else if (item.type === 'news') {
      setSelectedArticle(item.originalData as NewsArticle);
    } else if (item.type === 'agriculture' || item.type === 'biorefinery') {
      // Highlight specific solution card
      setTimeout(() => {
        const cardEl = document.getElementById(item.id);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          cardEl.classList.add('ring-4', 'ring-[#C5A04A]', 'ring-offset-4');
          setTimeout(() => {
            cardEl.classList.remove('ring-4', 'ring-[#C5A04A]', 'ring-offset-4');
          }, 2400);
        }
      }, 350);
    }
  };

  const handleOpenInquiry = (topic?: string) => {
    if (topic) {
      setInquiryTopic(topic);
    }
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F7F2] text-[#344054] flex flex-col font-sans selection:bg-[#C5A04A]/30 selection:text-[#081A33]">
      {/* Sticky Header with Official Brand Navigation & Quick Search Bar */}
      <Navbar
        onOpenInquiry={handleOpenInquiry}
        onOpenSearch={handleOpenSearch}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenInquiry={handleOpenInquiry} />

        {/* Section 1: Valuable Plants & Botanicals */}
        <BotanicalsSection
          onOpenInquiry={handleOpenInquiry}
          onSelectPlant={(plant) => setSelectedPlant(plant)}
          onOpenGlossary={handleOpenGlossary}
        />

        {/* Section 2: Finished Consumer & Professional Products */}
        <ProductsSection
          onOpenInquiry={handleOpenInquiry}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />

        {/* Section 3: Cropix Bio-Refinery & Circular Packaging */}
        <BioRefinerySection
          onOpenInquiry={handleOpenInquiry}
          onOpenGlossary={handleOpenGlossary}
        />

        {/* Section 4: Agriculture, Crop Supplements & Biofertilizers */}
        <AgricultureSection onOpenInquiry={handleOpenInquiry} />

        {/* Sustainability Impact Dashboard: D3 Visualizations for Carbon Footprint & Waste Diversion */}
        <SustainabilityDashboard onOpenInquiry={handleOpenInquiry} />

        {/* Section 5: Cropix News, Cargo & Economic Intelligence */}
        <CropixNews
          onOpenInquiry={handleOpenInquiry}
          onSelectArticle={(art) => setSelectedArticle(art)}
        />

        {/* Section / Pillar: Founder & CEO Message (Syed Irshad Husaain Shah Bukhari) */}
        <CeoMessageSection onOpenInquiry={handleOpenInquiry} />

        {/* Social Pulse Section: Live Agricultural News & Industry Updates */}
        <SocialPulseSection onOpenInquiry={handleOpenInquiry} />

        {/* Botanical Research Hub & Academic Science Blog (Free Publishing with Admin Approval) */}
        <BotanicalBlogSection onOpenInquiry={handleOpenInquiry} />

        {/* Corporate Impact & Growth Analytics (D3 Visualizations) */}
        <CorporateImpactSection onOpenInquiry={handleOpenInquiry} />

        {/* Global Partner Testimonials & Institutional Credibility */}
        <PartnerTestimonialsSection onOpenInquiry={handleOpenInquiry} />

        {/* Company Story & Mission */}
        <AboutSection onOpenInquiry={handleOpenInquiry} />

        {/* Historical Milestones & Growth Trajectory */}
        <TimelineSection onOpenInquiry={handleOpenInquiry} />

        {/* 3-Year Strategic Roadmap: Horizontal Timeline for Expansion, R&D & Infrastructure */}
        <StrategicRoadmapSection onOpenInquiry={handleOpenInquiry} />

        {/* Global Partnership Tracks, Proposal Submission & Aloe Vera Project Spotlight */}
        <PartnershipSection
          initialTopic={inquiryTopic}
          onOpenInquiry={handleOpenInquiry}
        />

        {/* Commercial Trade, Quality & Aloe Vera FAQs */}
        <FAQSection
          onOpenInquiry={handleOpenInquiry}
          onOpenChat={handleOpenChat}
        />

        {/* Corporate Contact & Inquiries */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenInquiry={handleOpenInquiry}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Live Trade Concierge & Export Desk Floating Chat */}
      <LiveChatWidget
        isOpen={liveChatOpen}
        onToggle={() => setLiveChatOpen((prev) => !prev)}
        initialPrompt={liveChatPrompt}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Contextual Modals */}
      <PlantDetailModal
        plant={selectedPlant}
        onClose={() => setSelectedPlant(null)}
        onInquire={handleOpenInquiry}
        onOpenGlossary={handleOpenGlossary}
      />

      <ProductDetailModal
        product={selectedProduct}
        initialTab={productModalTab}
        onClose={() => {
          setSelectedProduct(null);
          setProductModalTab('overview');
        }}
        onInquire={handleOpenInquiry}
      />

      <NewsArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onInquire={handleOpenInquiry}
      />

      <SearchModal
        isOpen={searchModalOpen}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchModalOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />

      <InquiryModal
        isOpen={inquiryModalOpen}
        initialTopic={inquiryTopic}
        onClose={() => setInquiryModalOpen(false)}
      />

      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      <IndustryGlossaryModal
        isOpen={glossaryModalOpen}
        initialTermId={glossaryInitialTerm}
        onClose={() => setGlossaryModalOpen(false)}
        onInquire={handleOpenInquiry}
      />
    </div>
  );
}
