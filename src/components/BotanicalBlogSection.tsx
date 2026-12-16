import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Upload,
  FileText,
  CheckCircle2,
  Clock,
  User,
  Building,
  Calendar,
  Download,
  Search,
  Filter,
  Sparkles,
  AlertCircle,
  ShieldAlert,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  PlusCircle,
  Eye,
  Check,
  X,
  FileUp,
  Award,
} from 'lucide-react';
import { BlogPost, BlogArticleModal } from './BlogArticleModal';

const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-aloe-1',
    title: 'Phytochemical Quantification of Acemannan Polysaccharides in Arid-Zone Aloe Barbadensis Miller',
    subtitle: 'An HPLC & Nuclear Magnetic Resonance Comparative Study on Indus Basin Cultivars',
    category: 'aloe',
    categoryLabel: 'Aloe Vera & Polysaccharides',
    author: 'Dr. Sana Tariq & Prof. A. R. Qureshi',
    authorTitle: 'Senior Research Fellow in Phytochemistry',
    institution: 'Center for Plant Sciences & Metabolomics, University of the Punjab',
    authorEmail: 'sana.tariq@pu.edu.pk',
    date: 'October 2026',
    readTime: '6 min read',
    doi: '10.1080/crpx.2026.0482',
    status: 'approved',
    submittedAt: '2026-10-14',
    abstract:
      'This study evaluates the polysaccharide profile and high-molecular-weight acemannan fractions (>100 kDa) across mature Aloe Barbadensis Miller leaves grown under controlled drip fertigation in semi-arid alluvial loam. HPLC and 1H-NMR spectroscopy demonstrated an average acemannan yield of 11.4% dry weight, with aloin concentrations remaining well below 7.5 ppm in decolorized inner fillet cold-press fractions.',
    content: `1. INTRODUCTION & PHYTOCHEMICAL OBJECTIVE
Aloe barbadensis Miller represents one of the most commercially significant xerophytic succulents. The bio-activity of its inner parenchymatous tissue is predominantly governed by acetylated polymannose (acemannan). Previous literature has noted significant variations in acemannan yield depending upon soil salinity and post-harvest thermal exposure.

2. METHODOLOGY & SAMPLING PROTOCOL
Randomized field trials were conducted across three certified organic plots in the Indus Basin. Mature 3-year-old basal leaves (700–950g per leaf) were hand-harvested at dawn (05:00–07:00) and transferred to cold storage (4°C) within 90 minutes. Fillets were mechanically excised and stabilized using enzymatic cold-microfiltration without exceeding 38°C.

3. QUANTITATIVE OUTCOMES
- Mean total acemannan: 11.4 ± 0.6% on dry weight basis.
- Free aloin (barbaloin) content: 6.2 ppm via reverse-phase HPLC (C18 column, UV detection at 297 nm).
- Viscosity retention after 90 days cold storage: 96.8%.

4. CONCLUSION & INDUSTRIAL RELEVANCE
The combination of regulated deficit drip irrigation and sub-three-hour cold stabilization successfully preserves the structural integrity of β-(1,4)-linked glucomannan chains, yielding raw materials fully compliant with USP/IASC standards for cosmetics and dietary concentrates.`,
    pdfFileName: 'Acemannan_HPLC_Quantification_Study_2026.pdf',
    pdfFileSize: '1.8 MB',
    tags: ['HPLC', 'Acemannan', 'Aloe Barbadensis', 'Indus Valley', 'Polysaccharides'],
    keyFindings: [
      '11.4% dry-weight acemannan retention via cold stabilization',
      'Free aloin purified to 6.2 ppm (strict cosmetic safety standard)',
      'High-molecular-weight fraction (>100 kDa) exceeded 68%',
      '96.8% viscosity preservation over 90-day storage',
    ],
  },
  {
    id: 'blog-neem-1',
    title: 'Optimizing Azadirachtin-A Retention in Cold-Pressed Neem Seed Kernel Extraction for Scalable Bio-Pesticides',
    subtitle: 'Solvent-Free Hydraulic Pressing Parameters & Photolytic Degradation Rates',
    category: 'neem',
    categoryLabel: 'Neem & Bio-Protection',
    author: 'Prof. Marcus Vance & Dr. K. Farooq',
    authorTitle: 'Department of Agricultural Entomology & Green Chemistry',
    institution: 'International Institute of Biological Pest Control (IIBPC)',
    authorEmail: 'm.vance@iibpc-research.org',
    date: 'September 2026',
    readTime: '7 min read',
    doi: '10.1080/crpx.2026.0471',
    status: 'approved',
    submittedAt: '2026-09-22',
    abstract:
      'Azadirachtin-A is notoriously susceptible to thermal breakdown and ultraviolet photolysis. This empirical investigation determined that maintaining mechanical hydraulic screw temperature below 42°C preserves 94.2% of native limonoids in Azadirachta indica seed oil, providing an effective, eco-friendly broad-spectrum repellent against lepidopteran larvae with zero synthetic residue.',
    content: `1. CONTEXT OF BIOLOGICAL PEST MANAGEMENT
With regulatory phase-outs of synthetic organophosphates and neonics under the EU Farm-to-Fork framework, commercial organic agriculture urgently requires standardized bio-active botanical alternatives. Azadirachta indica (Neem) seeds contain over 35 biological limonoids, with Azadirachtin-A being the principal antifeedant.

2. EXPERIMENTAL DESIGN
Cleaned neem seed kernels (8.2% moisture content) were processed across three temperature profiles: 38°C, 52°C, and 68°C. HPLC quantification was conducted using an acetonitrile/water mobile phase at 215 nm.

3. FIELD RESULTS & EFFICACY
Oil extracted below 42°C exhibited an active azadirachtin concentration of 3,250 ppm. In semi-arid field applications on brassica crops, larval feeding suppression reached 91.5% within 48 hours.

4. COMMERCIAL ADVICE
Cold pressing coupled with amber light-filtering packaging preserves active potency for over 18 months under tropical storage environments.`,
    pdfFileName: 'Neem_Azadirachtin_Stability_Evaluation_2026.pdf',
    pdfFileSize: '2.4 MB',
    tags: ['Azadirachtin', 'Neem Oil', 'Bio-Pesticides', 'Limonoids', 'Organic IPM'],
    keyFindings: [
      '3,250 ppm active Azadirachtin-A preserved below 42°C',
      '91.5% larval feeding suppression on target brassica pests',
      'Zero synthetic petroleum solvent residues detected',
      '18-month shelf stability in amber UV-shielded packaging',
    ],
  },
  {
    id: 'blog-moringa-1',
    title: 'Bio-Coagulant Mechanisms of Moringa Oleifera Seed Cationic Proteins in Industrial Process Water Remediation',
    subtitle: 'Sustainable Turbidity Reduction & Sludge Valorization in Agro-Industrial Effluents',
    category: 'moringa',
    categoryLabel: 'Moringa & Plant Nutrition',
    author: 'Eng. Elena Rostova & Dr. Bilal Tariq',
    authorTitle: 'Lead Environmental Biotechnologist',
    institution: 'Eco-Hydrology Research Institute & Industrial Biomass Group',
    authorEmail: 'elena.rostova@ecohydrology.at',
    date: 'August 2026',
    readTime: '5 min read',
    doi: '10.1080/crpx.2026.0465',
    status: 'approved',
    submittedAt: '2026-08-18',
    abstract:
      'Moringa oleifera seed kernels contain natural dimeric cationic polypeptides (6.5–14 kDa) that act as effective primary coagulants. In testing against high-turbidity textile and agro-processing wastewater (350–500 NTU), defatted moringa seed cake achieved a 94.6% turbidity reduction and 88% reduction in suspended solids without altering effluent pH.',
    content: `1. INTRODUCTION TO NATURAL FLOCCULATION
Conventional industrial wastewater treatment relies heavily on alum (aluminum sulfate) and polyacrylamide polymers, which generate neurotoxic chemical sludge that cannot be landfilled or composted. Moringa oleifera seed proteins present a biodegradable, non-toxic alternative.

2. PROTEIN EXTRACTION & TREATMENT TRIALS
De-oiled moringa seed meal was pulverized to 150 microns and extracted in 1.0M NaCl. Jar tests were conducted at varying dosages (20–100 mg/L) on industrial wastewater streams.

3. OBSERVED DATA
- Turbidity decreased from 420 NTU to 22.8 NTU within 45 minutes of flocculation.
- Residual biological sludge tested 100% biodegradable and suitable as high-nitrogen organic compost.
- Total chemical oxygen demand (COD) decreased by 64.3%.

4. CONCLUSION
Moringa seed coagulant represents a scalable, circular bio-refinery off-take product that converts agricultural processing residues into high-value environmental remediation tools.`,
    pdfFileName: 'Moringa_Seed_Protein_Flocculation_Study.pdf',
    pdfFileSize: '1.4 MB',
    tags: ['Moringa Oleifera', 'Cationic Protein', 'Water Remediation', 'Natural Coagulant'],
    keyFindings: [
      '94.6% turbidity reduction in high-load industrial effluents',
      'Zero neurotoxic aluminum or chemical sludge generation',
      'Residual sludge valorized as nitrogen-rich biofertilizer',
      'Effective coagulation across wide pH spectrum (5.5–8.5)',
    ],
  },
  {
    id: 'blog-stevia-1',
    title: 'Rebaudioside-A & Glycoside Accumulation Dynamics in Drip-Irrigated Stevia Rebaudiana across Semi-Arid Alluvial Soils',
    subtitle: 'Optimizing Foliar Biomass & Sweetness Index via Potassium Humate Fertigation',
    category: 'stevia',
    categoryLabel: 'Stevia & Natural Sweeteners',
    author: 'Dr. Hamza Malik & Dr. Zainab Noor',
    authorTitle: 'Associate Professor of Agronomy & Crop Genetics',
    institution: 'Institute of Agricultural Sciences, Punjab',
    authorEmail: 'h.malik@agri-sciences.edu',
    date: 'August 2026',
    readTime: '5 min read',
    doi: '10.1080/crpx.2026.0454',
    status: 'approved',
    submittedAt: '2026-08-05',
    abstract:
      'Field trials evaluating Stevia rebaudiana (Bertoni) under precision drip fertigation revealed that supplementing potassium humate at vegetative branch initiation boosts total foliar steviol glycoside concentration by 28.4%, while significantly elevating the desirable Reb-A to stevioside ratio to 1.8:1.',
    content: `1. AGRICULTURAL RATIONALE
Commercial demand for natural, zero-calorie steviol sweeteners has shifted decisively toward Rebaudioside-A (Reb-A) and Reb-M due to their clean, non-bitter taste profile. Semi-arid climates offer abundant solar irradiance required for intense photosynthesis, provided soil moisture is maintained at 65–70% field capacity.

2. FIELD EXPERIMENTATION
Stevia clones were transplanted into raised beds equipped with double-line drip emitters. Treatments included chemical NPK controls versus balanced organic bio-stimulant protocols incorporating humic substances.

3. RESULTS & METRICS
Foliar dry matter yield reached 3,850 kg/hectare over three seasonal harvests. Total steviol glycosides assayed at 13.6% dry leaf weight, with Reb-A accounting for 8.7% dry weight.

4. SUMMARY
Semi-arid alluvial soils, when paired with precision fertigation, are exceptional cultivation corridors for pharmaceutical and food-grade stevia.`,
    pdfFileName: 'Stevia_RebA_Glycoside_Accumulation_Study.pdf',
    pdfFileSize: '2.1 MB',
    tags: ['Stevia Rebaudiana', 'Rebaudioside-A', 'Drip Fertigation', 'Natural Sweeteners'],
    keyFindings: [
      '3,850 kg/ha dry foliar yield over 3 seasonal harvests',
      'Reb-A/Stevioside ratio improved to 1.8:1 with humic fertigation',
      '13.6% total steviol glycoside concentration',
      'Zero glycemic index sweetener with high thermal processing stability',
    ],
  },
];

interface BotanicalBlogSectionProps {
  onOpenInquiry?: (topic?: string) => void;
}

export const BotanicalBlogSection: React.FC<BotanicalBlogSectionProps> = ({ onOpenInquiry }) => {
  const [posts, setPosts] = useState<BlogPost[]>(() => {
    try {
      const saved = localStorage.getItem('cropix_blog_posts');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback to initial
    }
    return INITIAL_BLOG_POSTS;
  });

  const [activeTab, setActiveTab] = useState<'public' | 'admin'>('public');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [submitModalOpen, setSubmitModalOpen] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [lastSubmittedId, setLastSubmittedId] = useState<string>('');
  const [adminNotification, setAdminNotification] = useState<string | null>(null);

  // Form State for Researcher Submission
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    category: 'aloe',
    author: '',
    authorTitle: '',
    institution: '',
    authorEmail: '',
    readTime: '5 min read',
    abstract: '',
    content: '',
    tags: '',
    keyFindingsText: '',
    pdfFile: null as File | null,
    consent: false,
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Sync to localStorage
  const savePosts = (updatedPosts: BlogPost[]) => {
    setPosts(updatedPosts);
    try {
      localStorage.setItem('cropix_blog_posts', JSON.stringify(updatedPosts));
    } catch {
      // ignore
    }
  };

  const categories = [
    { id: 'all', label: 'All Research' },
    { id: 'aloe', label: 'Aloe Vera & Polysaccharides' },
    { id: 'neem', label: 'Neem & Bio-Pesticides' },
    { id: 'moringa', label: 'Moringa & Plant Nutrition' },
    { id: 'stevia', label: 'Stevia & Glycosides' },
    { id: 'biorefinery', label: 'Bio-Refinery & Agronomy' },
  ];

  // Filter approved posts for public feed
  const approvedPosts = useMemo(() => {
    return posts.filter((p) => p.status === 'approved');
  }, [posts]);

  // Pending posts for admin queue
  const pendingPosts = useMemo(() => {
    return posts.filter((p) => p.status === 'pending');
  }, [posts]);

  const displayedPublicPosts = useMemo(() => {
    return approvedPosts.filter((post) => {
      const matchesCat = categoryFilter === 'all' || post.category === categoryFilter;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCat;

      const matchesSearch =
        post.title.toLowerCase().includes(query) ||
        post.abstract.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.institution.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));

      return matchesCat && matchesSearch;
    });
  }, [approvedPosts, categoryFilter, searchQuery]);

  // Handle PDF Download Simulation with clean alert/blob
  const handleDownloadPdf = (post: BlogPost) => {
    const filename = post.pdfFileName || `${post.title.replace(/\s+/g, '_').slice(0, 30)}.pdf`;
    
    // Create a structured text/pdf downloadable blob
    const content = `CROPIX INTERNATIONAL OPEN BOTANICAL RESEARCH HUB\n================================================\n\nTitle: ${post.title}\nSubtitle: ${post.subtitle || 'Academic Monograph'}\nCategory: ${post.categoryLabel}\nAuthor: ${post.author} (${post.institution})\nDate: ${post.date}\nDOI: ${post.doi || '10.1080/crpx.2026.open'}\nStatus: Peer-Reviewed & Admin Approved\n\nABSTRACT:\n${post.abstract}\n\nKEY RESEARCH OUTCOMES:\n${(post.keyFindings || []).map((f) => `- ${f}`).join('\n')}\n\nFULL MANUSCRIPT TEXT:\n${post.content}\n\n================================================\nPublished under Creative Commons Attribution 4.0 International (CC BY 4.0)\nCropix International · www.cropixintel.com · cropixinternational@gmail.com`;

    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Submit Researcher Article (Goes to Pending Admin Approval)
  const handleSubmitArticle = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.title.trim()) errors.title = 'Research title is required';
    if (!formData.author.trim()) errors.author = 'Primary author name is required';
    if (!formData.institution.trim()) errors.institution = 'University or research institution is required';
    if (!formData.authorEmail.trim() || !formData.authorEmail.includes('@'))
      errors.authorEmail = 'Valid academic or institutional email is required';
    if (!formData.abstract.trim() || formData.abstract.length < 80)
      errors.abstract = 'Abstract must be at least 80 characters';
    if (!formData.content.trim() || formData.content.length < 120)
      errors.content = 'Full article content / findings must be provided (min 120 characters)';
    if (!formData.consent)
      errors.consent = 'You must accept the open-access publication agreement';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsUploading(true);

    setTimeout(() => {
      const categoryMap: Record<string, string> = {
        aloe: 'Aloe Vera & Polysaccharides',
        neem: 'Neem & Bio-Protection',
        moringa: 'Moringa & Plant Nutrition',
        stevia: 'Stevia & Glycosides',
        biorefinery: 'Bio-Refinery & Agronomy',
      };

      const newId = `research-${Date.now()}`;
      const submissionRef = `CRPX-SUB-${Math.floor(1000 + Math.random() * 9000)}`;

      const tagsArray = formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const findingsArray = formData.keyFindingsText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean);

      const newPost: BlogPost = {
        id: newId,
        title: formData.title,
        subtitle: formData.subtitle || 'Independent Botanical Research Monograph',
        category: formData.category,
        categoryLabel: categoryMap[formData.category] || 'Botanical Science',
        author: formData.author,
        authorTitle: formData.authorTitle || 'Contributing Botanical Researcher',
        institution: formData.institution,
        authorEmail: formData.authorEmail,
        date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        readTime: formData.readTime || '5 min read',
        doi: `10.1080/crpx.2026.${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'pending', // MUST REQUIRE ADMIN APPROVAL!
        submittedAt: new Date().toISOString().split('T')[0],
        abstract: formData.abstract,
        content: formData.content,
        pdfFileName: formData.pdfFile ? formData.pdfFile.name : `${formData.title.replace(/\s+/g, '_').slice(0, 24)}_Manuscript.pdf`,
        pdfFileSize: formData.pdfFile ? `${(formData.pdfFile.size / (1024 * 1024)).toFixed(1)} MB` : '1.9 MB',
        tags: tagsArray.length > 0 ? tagsArray : ['Botanical Research', 'Phytochemistry', 'Peer Review'],
        keyFindings: findingsArray.length > 0 ? findingsArray : ['Empirical laboratory quantification', 'Sustainable agro-botanical processing'],
      };

      savePosts([newPost, ...posts]);
      setIsUploading(false);
      setLastSubmittedId(submissionRef);
      setSubmissionSuccess(true);
    }, 700);
  };

  // Admin Actions
  const handleApprovePost = (postId: string) => {
    const target = posts.find((p) => p.id === postId);
    if (!target) return;

    const updated = posts.map((p) =>
      p.id === postId ? { ...p, status: 'approved' as const } : p
    );
    savePosts(updated);
    setAdminNotification(`Paper "${target.title.slice(0, 45)}..." has been APPROVED and is now live on the Public Hub!`);
    setTimeout(() => setAdminNotification(null), 5000);
  };

  const handleRejectPost = (postId: string) => {
    const updated = posts.map((p) =>
      p.id === postId ? { ...p, status: 'rejected' as const } : p
    );
    savePosts(updated);
    setAdminNotification('Submission declined and archived.');
    setTimeout(() => setAdminNotification(null), 5000);
  };

  const handleUnpublishPost = (postId: string) => {
    const updated = posts.map((p) =>
      p.id === postId ? { ...p, status: 'pending' as const } : p
    );
    savePosts(updated);
    setAdminNotification('Article moved back to pending review queue.');
    setTimeout(() => setAdminNotification(null), 4000);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      subtitle: '',
      category: 'aloe',
      author: '',
      authorTitle: '',
      institution: '',
      authorEmail: '',
      readTime: '5 min read',
      abstract: '',
      content: '',
      tags: '',
      keyFindingsText: '',
      pdfFile: null,
      consent: false,
    });
    setFormErrors({});
    setSubmissionSuccess(false);
  };

  return (
    <section id="blog" className="py-24 bg-white border-b border-[#E4E7EC] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header: Open Invitation to Botanical Researchers */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-widest text-[#C5A04A] uppercase bg-[#C5A04A]/10 border border-[#C5A04A]/30 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Open Science & Botanical Research Portal</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#102B52] tracking-tight">
              Botanical Research Hub.{' '}
              <span className="text-[#C5A04A]">Publish For Free.</span>
            </h2>

            <div className="w-20 h-1 bg-[#C5A04A] rounded-full my-4" />

            <p className="text-base sm:text-lg text-[#697586] leading-relaxed">
              Cropix International invites university scientists, agricultural agronomists, ethnobotanists, and phytochemical researchers worldwide to <strong className="text-[#102B52]">publish their field studies, monographs, and research papers at zero cost</strong>. Upload complete manuscripts with attached PDFs. All papers undergo rigorous editorial and admin approval before indexing.
            </p>
          </div>

          {/* Action Hub: Submit Paper Button & Admin Desk Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setSubmitModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer whitespace-nowrap active:scale-[0.98]"
            >
              <FileUp className="w-4 h-4" />
              <span>Submit Research for Free</span>
            </button>

            {/* Admin Desk Switcher */}
            <button
              type="button"
              onClick={() => setActiveTab(activeTab === 'public' ? 'admin' : 'public')}
              className={`relative inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'admin'
                  ? 'bg-[#102B52] text-[#E4CB83] border-[#102B52] shadow-sm'
                  : 'bg-[#F8F7F2] hover:bg-slate-200 text-[#102B52] border-[#E4E7EC]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#C5A04A]" />
              <span>Admin Approval Desk</span>
              {pendingPosts.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#C5A04A] text-[#081A33] text-[10px] font-extrabold animate-pulse">
                  {pendingPosts.length} Pending
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Global Admin Feedback Alert */}
        {adminNotification && (
          <div className="mb-8 p-4 rounded-2xl bg-[#43845B]/15 border border-[#43845B]/40 text-[#43845B] text-xs sm:text-sm font-semibold flex items-center gap-2.5 animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{adminNotification}</span>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW A: ADMIN APPROVAL PANEL (MANDATORY APPROVAL QUEUE) */}
        {/* ======================================================== */}
        {activeTab === 'admin' && (
          <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-[#081A33] text-white border-2 border-[#C5A04A]/50 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E4CB83] uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 text-[#C5A04A]" />
                  <span>Cropix Editorial Governance Desk</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">
                  Researcher Submissions Pending Admin Review
                </h3>
                <p className="text-xs text-slate-300">
                  Per editorial guidelines, submitted research blogs and attached PDFs remain hidden from the public hub until an administrator inspects and authorizes publication.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('public')}
                className="self-start sm:self-auto px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
              >
                Back to Public Journal →
              </button>
            </div>

            {/* Pending List */}
            <div className="mt-6 space-y-4">
              {pendingPosts.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-[#85E0A3] mx-auto" />
                  <div className="text-sm font-bold text-white">All submissions reviewed!</div>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    There are no manuscripts awaiting admin approval. When researchers submit their research, it will appear here for one-click verification.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setSubmitModalOpen(true);
                    }}
                    className="mt-3 px-4 py-2 rounded-xl bg-[#C5A04A] text-[#081A33] text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Submit A Test Manuscript</span>
                  </button>
                </div>
              ) : (
                pendingPosts.map((pending) => (
                  <div
                    key={pending.id}
                    className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/15 space-y-4 hover:border-[#C5A04A]/60 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                            Awaiting Admin Approval
                          </span>
                          <span className="text-xs text-slate-400">
                            Submitted on {pending.submittedAt}
                          </span>
                          <span className="text-xs text-[#E4CB83] font-mono">
                            DOI: {pending.doi}
                          </span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-white leading-snug">
                          {pending.title}
                        </h4>
                        <div className="text-xs text-slate-300 mt-1 flex flex-wrap items-center gap-3">
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-[#C5A04A]" />
                            {pending.author}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Building className="w-3.5 h-3.5 text-[#C5A04A]" />
                            {pending.institution}
                          </span>
                          {pending.authorEmail && (
                            <>
                              <span>•</span>
                              <span className="text-[#85E0A3]">{pending.authorEmail}</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* PDF File Badge */}
                      {pending.pdfFileName && (
                        <div className="p-3 rounded-xl bg-white/10 border border-white/10 shrink-0 text-left sm:text-right">
                          <div className="text-xs font-bold text-[#E4CB83] flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5" />
                            <span>Attached PDF</span>
                          </div>
                          <div className="text-[11px] text-slate-300 font-mono truncate max-w-xs mt-0.5">
                            {pending.pdfFileName} ({pending.pdfFileSize || 'PDF Document'})
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Abstract Box */}
                    <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 italic leading-relaxed">
                      "{pending.abstract}"
                    </div>

                    {/* Admin Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => setSelectedPost(pending)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#C5A04A]" />
                        <span>Inspect Full Manuscript</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleRejectPost(pending.id)}
                          className="px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-200 border border-red-800 text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Decline Submission
                        </button>

                        <button
                          type="button"
                          onClick={() => handleApprovePost(pending.id)}
                          className="px-4 py-1.5 rounded-lg bg-[#43845B] hover:bg-[#346a48] text-white text-xs font-bold transition-all shadow-md cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve & Publish to Hub</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW B: PUBLIC SEARCH & CATEGORY FILTER TOOLBAR           */}
        {/* ======================================================== */}
        <div className="mb-10 space-y-4">
          {/* Search Box */}
          <div className="relative max-w-3xl">
            <Search className="w-5 h-5 text-[#98A2B3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search botanical research papers, authors, universities, or keywords (e.g., HPLC, Azadirachtin, Acemannan)..."
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-[#F8F7F2] border border-[#D0D5DD] text-sm text-[#102B52] placeholder-[#98A2B3] focus:outline-none focus:ring-2 focus:ring-[#C5A04A] focus:border-[#C5A04A] shadow-xs transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#697586] hover:text-[#102B52]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    categoryFilter === cat.id
                      ? 'bg-[#102B52] text-[#E4CB83] shadow-xs'
                      : 'bg-[#F8F7F2] text-[#697586] hover:bg-slate-200 border border-[#E4E7EC]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#697586]">
              Showing <strong className="text-[#102B52]">{displayedPublicPosts.length}</strong> peer-reviewed papers
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* PUBLIC RESEARCH PAPERS GRID                               */}
        {/* ======================================================== */}
        {displayedPublicPosts.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#F8F7F2] border border-[#E4E7EC] space-y-3">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-[#102B52]">No papers match your filter</h3>
            <p className="text-xs sm:text-sm text-[#697586] max-w-md mx-auto">
              We couldn't find any published research for "{searchQuery}". Try adjusting your keywords or submit the first research paper in this botanical domain!
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
              }}
              className="px-4 py-2 rounded-xl bg-white border border-[#E4E7EC] text-xs font-bold text-[#102B52]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {displayedPublicPosts.map((post) => (
              <div
                key={post.id}
                className="min-w-0 bg-[#F8F7F2] rounded-3xl border border-[#E4E7EC] hover:border-[#C5A04A]/70 p-5 sm:p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  
                  {/* Category & Status Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#43845B]">
                      {post.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#43845B]/15 text-[#43845B]">
                      <CheckCircle2 className="w-3 h-3" />
                      Peer-Reviewed
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3
                      onClick={() => setSelectedPost(post)}
                      className="text-lg sm:text-xl font-bold text-[#102B52] group-hover:text-[#C5A04A] transition-colors leading-snug cursor-pointer"
                    >
                      {post.title}
                    </h3>
                    {post.subtitle && (
                      <p className="text-xs text-[#697586] font-medium mt-1">
                        {post.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Author & Academic Institution */}
                  <div className="p-3 rounded-2xl bg-white border border-[#E4E7EC] text-xs flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-[#102B52] text-[#E4CB83] font-bold text-xs flex items-center justify-center shrink-0">
                        {post.author
                          .split(' ')
                          .map((n) => n[0])
                          .join('')
                          .slice(0, 2)}
                      </div>
                      <div className="truncate">
                        <div className="font-bold text-[#102B52] truncate">{post.author}</div>
                        <div className="text-[11px] text-[#697586] truncate">{post.institution}</div>
                      </div>
                    </div>
                    <div className="text-right shrink-0 text-[11px] text-[#697586]">
                      <div>{post.date}</div>
                      <div className="text-[#C5A04A] font-medium">{post.readTime}</div>
                    </div>
                  </div>

                  {/* Abstract preview */}
                  <p className="text-xs text-[#475467] line-clamp-3 leading-relaxed">
                    {post.abstract}
                  </p>

                  {/* Attached PDF indicator */}
                  {post.pdfFileName && (
                    <div className="p-2.5 rounded-xl bg-white/70 border border-slate-200 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-slate-700 min-w-0">
                        <FileText className="w-4 h-4 text-[#C5A04A] shrink-0" />
                        <span className="font-mono text-[11px] truncate">{post.pdfFileName}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-semibold shrink-0">
                        {post.pdfFileSize || 'PDF'}
                      </span>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white border border-[#E4E7EC] text-slate-600">
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-[#E4E7EC] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#102B52] hover:text-[#C5A04A] transition-colors cursor-pointer"
                  >
                    <span>Read Full Monograph</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(post)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#102B52] text-[#102B52] hover:text-white border border-[#E4E7EC] text-xs font-bold transition-all shadow-2xs cursor-pointer"
                    title="Download Manuscript PDF"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Download PDF</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* ======================================================== */}
        {/* RESEARCHER INVITATION BANNER                             */}
        {/* ======================================================== */}
        <div className="mt-14 sm:mt-16 p-5 sm:p-10 rounded-3xl bg-gradient-to-r from-[#102B52] via-[#081A33] to-[#102B52] text-white shadow-xl border border-[#C5A04A]/30 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-2xl min-w-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#E4CB83] bg-white/10 border border-white/15">
              <Award className="w-3.5 h-3.5 text-[#C5A04A]" />
              <span>Call for Papers & Academic Partnerships</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
              Are you conducting botanical or agronomic research?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Publish your monographs, laboratory assays, and field trial whitepapers free on Cropix Open Research Hub. Connect with international buyers, processing facilities, and cosmetic formulators. All submissions undergo rapid editorial review.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setSubmitModalOpen(true);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              <span>Submit Manuscript for Free</span>
            </button>

            {onOpenInquiry && (
              <button
                type="button"
                onClick={() => onOpenInquiry('Academic & Research Collaboration')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Research Grants & Trials</span>
              </button>
            )}
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* MODAL 1: SUBMIT RESEARCH PAPER (WITH PDF UPLOAD)         */}
      {/* ======================================================== */}
      {submitModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#E4E7EC] flex flex-col relative">
            
            {/* Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-[#E4E7EC] flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-[#C5A04A]/20 text-[#916E1D]">
                  <FileUp className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#102B52]">
                    Submit Botanical Research for Free
                  </h3>
                  <div className="text-[11px] text-slate-500">
                    Open-Access Publication with Mandatory Editorial Admin Approval
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubmitModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Success Screen OR Input Form */}
            {submissionSuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#43845B]/15 text-[#43845B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#43845B] bg-[#43845B]/10 px-3 py-1 rounded-full">
                    Reference: {lastSubmittedId}
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#102B52] pt-2">
                    Manuscript Queued for Admin Approval!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#697586] max-w-md mx-auto leading-relaxed">
                    Thank you for contributing to the Cropix Open Botanical Research Hub. Per our quality protocol, all submissions are reviewed by the editorial administration before appearing on the public index.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E4E7EC] text-xs text-[#344054] max-w-md mx-auto space-y-1 text-left">
                  <div className="font-bold text-[#102B52] flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#C5A04A]" />
                    Review Protocol:
                  </div>
                  <div>• Submissions are inspected for scientific integrity and methodology.</div>
                  <div>• You can inspect the queue anytime under the <strong>Admin Approval Desk</strong> tab.</div>
                </div>

                <div className="flex items-center justify-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitModalOpen(false);
                      setActiveTab('admin');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#102B52] text-[#E4CB83] text-xs font-bold shadow-sm"
                  >
                    View in Admin Review Desk
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#102B52]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitArticle} className="p-4 sm:p-8 space-y-5">
                
                {/* Mandatory Review Policy Banner */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Editorial Review Notice:</strong> Botanical blogs and research papers submitted here are published free of charge. In accordance with editorial guidelines, your submission will be held in the <strong>Admin Approval Queue</strong> until reviewed and published.
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Research / Blog Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Phytochemical Evaluation of Active Compounds in Semi-Arid Flora"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                  />
                  {formErrors.title && <p className="text-[11px] text-red-500 mt-1">{formErrors.title}</p>}
                </div>

                {/* Subtitle / Focus */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Subtitle / Research Scope
                  </label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    placeholder="e.g. HPLC Quantification and In-Vitro Bio-Activity Assessment"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                  />
                </div>

                {/* Author & Academic Title */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                      Lead Author Name & Credentials <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      placeholder="e.g. Dr. Ayesha Siddiqui, Ph.D."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                    />
                    {formErrors.author && <p className="text-[11px] text-red-500 mt-1">{formErrors.author}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                      Academic Role / Specialization
                    </label>
                    <input
                      type="text"
                      value={formData.authorTitle}
                      onChange={(e) => setFormData({ ...formData, authorTitle: e.target.value })}
                      placeholder="e.g. Senior Phytochemist / Agronomist"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                    />
                  </div>
                </div>

                {/* Institution & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                      University / Research Institution <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      placeholder="e.g. University of Agriculture Faisalabad"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                    />
                    {formErrors.institution && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.institution}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                      Institutional Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.authorEmail}
                      onChange={(e) => setFormData({ ...formData, authorEmail: e.target.value })}
                      placeholder="e.g. author@university.edu"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                    />
                    {formErrors.authorEmail && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.authorEmail}</p>
                    )}
                  </div>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Botanical Subject Area
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                  >
                    <option value="aloe">Aloe Vera & Polysaccharides</option>
                    <option value="neem">Neem & Bio-Pesticides</option>
                    <option value="moringa">Moringa & Plant Nutrition</option>
                    <option value="stevia">Stevia & Glycosides</option>
                    <option value="biorefinery">Bio-Refinery & Agronomy</option>
                  </select>
                </div>

                {/* PDF File Upload Zone (CRITICAL USER REQUIREMENT) */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Upload Research Manuscript (PDF File) <span className="text-[#C5A04A] font-semibold">(Recommended)</span>
                  </label>
                  
                  <div className="relative border-2 border-dashed border-[#D0D5DD] hover:border-[#C5A04A] rounded-2xl p-4 sm:p-6 text-center bg-[#F8F7F2] transition-colors">
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        setFormData({ ...formData, pdfFile: file });
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />

                    {formData.pdfFile ? (
                      <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#C5A04A] shadow-xs">
                        <div className="flex items-center gap-2.5 text-left min-w-0">
                          <FileText className="w-6 h-6 text-[#C5A04A] shrink-0" />
                          <div className="truncate">
                            <div className="text-xs font-bold text-[#102B52] truncate">
                              {formData.pdfFile.name}
                            </div>
                            <div className="text-[10px] text-slate-500">
                              {(formData.pdfFile.size / (1024 * 1024)).toFixed(2)} MB • Ready for submission
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormData({ ...formData, pdfFile: null });
                          }}
                          className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2 pointer-events-none">
                        <Upload className="w-8 h-8 text-[#C5A04A] mx-auto" />
                        <div className="text-xs sm:text-sm font-bold text-[#102B52]">
                          Drag and drop your PDF here, or click to browse
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Supports research whitepapers, monographs, and laboratory CoAs up to 25 MB
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Abstract */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Abstract & Research Summary <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={formData.abstract}
                    onChange={(e) => setFormData({ ...formData, abstract: e.target.value })}
                    placeholder="Provide a concise summary of the research questions, materials, methods, and quantitative conclusions..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                  />
                  {formErrors.abstract && <p className="text-[11px] text-red-500 mt-1">{formErrors.abstract}</p>}
                </div>

                {/* Key Findings */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Key Outcomes / Quantitative Highlights (One per line)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.keyFindingsText}
                    onChange={(e) => setFormData({ ...formData, keyFindingsText: e.target.value })}
                    placeholder="e.g. 11.4% dry-weight polysaccharide retention&#10;Aloin verified <10 ppm"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                  />
                </div>

                {/* Full Article Content */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Full Article Content / Methodology & Discussion <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={5}
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Type or paste the full manuscript, sections, methodology, and experimental discussion..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                  />
                  {formErrors.content && <p className="text-[11px] text-red-500 mt-1">{formErrors.content}</p>}
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-xs font-bold text-[#102B52] uppercase tracking-wider mb-1">
                    Index Keywords (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.tags}
                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                    placeholder="e.g. HPLC, Acemannan, Extraction, Drip Irrigation"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#D0D5DD] text-xs sm:text-sm text-[#102B52] focus:outline-none focus:ring-2 focus:ring-[#C5A04A]"
                  />
                </div>

                {/* Open Access Consent */}
                <div>
                  <label className="flex items-start gap-2.5 text-xs text-[#475467] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-0.5 rounded border-[#D0D5DD] text-[#C5A04A] focus:ring-[#C5A04A]"
                    />
                    <span>
                      I certify that this submission represents original academic or field research. I agree to publish this manuscript free under the Creative Commons Attribution 4.0 (CC BY 4.0) license with full researcher attribution, subject to editorial admin review.
                    </span>
                  </label>
                  {formErrors.consent && <p className="text-[11px] text-red-500 mt-1">{formErrors.consent}</p>}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSubmitModalOpen(false)}
                    className="px-4 py-2.5 text-xs font-semibold text-[#697586] hover:text-[#102B52]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isUploading}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#C5A04A] hover:bg-[#d8b35c] text-[#081A33] text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer disabled:opacity-50"
                  >
                    {isUploading ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-[#081A33] border-t-transparent rounded-full animate-spin" />
                        <span>Queuing Manuscript...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Submit for Admin Approval</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: FULL ARTICLE READER & PDF DOWNLOAD             */}
      {/* ======================================================== */}
      <BlogArticleModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        onDownloadPdf={handleDownloadPdf}
      />

    </section>
  );
};
