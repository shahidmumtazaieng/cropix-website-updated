import React, { createContext, useContext, useState, useEffect } from 'react';

export type SupportedLanguage = 'en' | 'ar' | 'ur' | 'zh' | 'de' | 'fr' | 'es';

export interface LanguageInfo {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
  region?: string;
}

export const LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧', dir: 'ltr', region: 'Global / International' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇦🇪', dir: 'rtl', region: 'Middle East & GCC' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰', dir: 'rtl', region: 'Pakistan & South Asia' },
  { code: 'zh', name: 'Chinese', nativeName: '中文 (简体)', flag: '🇨🇳', dir: 'ltr', region: 'China & East Asia' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr', region: 'Germany & DACH' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr', region: 'France & Francophone' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr', region: 'Spain & Latin America' },
];

export const TRANSLATIONS: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.botanicals': 'Botanicals',
    'nav.products': 'Our Products',
    'nav.biorefinery': 'Bio-Refinery',
    'nav.agriculture': 'Agriculture',
    'nav.news': 'Cropix News',
    'nav.ceoMessage': 'CEO Message',
    'nav.roadmap': 'Strategic Roadmap',
    'nav.socialPulse': 'Agri-Social Pulse',
    'nav.sustainability': 'Sustainability Dashboard',
    'nav.blog': 'Research Blog',
    'nav.impact': 'Impact',
    'nav.testimonials': 'Testimonials',
    'nav.faqs': 'FAQs',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.partnerWithUs': 'Partner With Us',
    'nav.searchPlaceholder': 'Search catalog & news...',
    'lang.header': 'Global Trade Language',
    'lang.available': '7 Available · Live Multilingual',

    // Hero
    'hero.eyebrow': 'BOTANICAL INNOVATION · SUSTAINABLE INDUSTRY · GLOBAL GROWTH',
    'hero.headlinePrefix': "From Nature's Potential to",
    'hero.globalPossibilities': 'Global Possibilities.',
    'hero.description':
      'Cropix International connects valuable botanical resources, sustainable consumer products, bio-refinery innovation, and next-generation agricultural solutions to create scalable commercial opportunities across international markets.',
    'hero.exploreSolutions': 'Explore Our Solutions',
    'hero.discussPartnership': 'Discuss Commercial Alliances',
    'hero.verifiedOrigin': 'Direct Indus Basin Origin & Traceable Supply Chains',

    // Section Titles
    'section.botanicals': 'Valuable Botanical Resources',
    'section.botanicalsSub': "Nature's Potential. Endless Possibilities.",
    'section.products': 'Finished Formulations & Systems',
    'section.biorefinery': 'Industrial Biotechnology & Circular Economy',
    'section.agriculture': 'Agriculture, Biofertilizers & Soil Health',
    'section.news': 'Trade, Cargo & Economic Intelligence',
    'section.socialPulse': 'Agri-Social Pulse & Trade Dispatches',
    'section.socialPulseSub': 'Live social intelligence from agronomy, bio-refinery, and freight networks.',
    'section.blog': 'Botanical Research Hub · Free Open Access',
    'section.testimonials': 'Partner Testimonials & Corporate Trust',
    'section.roadmap': '3-Year Strategic Roadmap',
    'section.roadmapSub': 'Planned expansion, R&D breakthroughs, and infrastructure goals for 2026–2028.',
    'section.faqs': 'Frequently Asked Questions',
    'section.partnership': 'Grow With Cropix · Build Across Markets',

    // Common Actions
    'action.rfq': 'Submit Trade RFQ',
    'action.explore': 'Explore Monograph',
    'action.inquire': 'Inquire / Discuss Sourcing',
    'action.downloadPdf': 'Download PDF',
    'action.readMore': 'Read More',
    'action.liveChat': 'Live Trade Chat',
    'action.online': 'Online & Ready',

    // Footer & Newsletter
    'footer.newsletterTitle': 'Stay Ahead in Global Agriculture & Botanical Trade',
    'footer.newsletterDesc':
      'Subscribe to the Cropix International dispatch for quarterly harvest updates, high-purity botanical extract pricing, container freight forecasts, and sustainable bio-refinery breakthroughs.',
    'footer.joinUpdates': 'Join Updates',
  },

  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.botanicals': 'الموارد النباتية',
    'nav.products': 'منتجاتنا',
    'nav.biorefinery': 'التكرير الحيوي',
    'nav.agriculture': 'الزراعة',
    'nav.news': 'أخبار كروبيكس',
    'nav.ceoMessage': 'رسالة الرئيس التنفيذي',
    'nav.roadmap': 'خارطة الطريق الاستراتيجية',
    'nav.socialPulse': 'نبض التجارة الزراعية',
    'nav.sustainability': 'لوحة مؤشرات الاستدامة',
    'nav.blog': 'مدونة الأبحاث',
    'nav.impact': 'الأثر المؤسسي',
    'nav.testimonials': 'آراء الشركاء',
    'nav.faqs': 'الأسئلة الشائعة',
    'nav.about': 'عن كروبيكس',
    'nav.contact': 'اتصل بنا',
    'nav.partnerWithUs': 'شاركنا النجاح',
    'nav.searchPlaceholder': 'ابحث في المنتجات والأخبار...',
    'lang.header': 'لغة التجارة العالمية',
    'lang.available': '٧ لغات متوفرة · متعدد اللغات',

    // Hero
    'hero.eyebrow': 'الابتكار النباتي · الصناعة المستدامة · النمو العالمي',
    'hero.headlinePrefix': 'من إمكانات الطبيعة إلى',
    'hero.globalPossibilities': 'آفاق عالمية واعدة.',
    'hero.description':
      'تربط كروبيكس إنترناشيونال بين الموارد النباتية العضوية النقية، والمنتجات الاستهلاكية المستدامة، وابتكارات التكرير الحيوي والحلول الزراعية المتقدمة لفتح شراكات تجارية رائدة عبر الأسواق الدولية.',
    'hero.exploreSolutions': 'استكشف حلولنا ومنتجاتنا',
    'hero.discussPartnership': 'ناقش التحالفات التجارية',
    'hero.verifiedOrigin': 'منشأ مباشر من حوض السند وسلاسل توريد موثقة',

    // Section Titles
    'section.botanicals': 'الموارد والمستخلصات النباتية القيمة',
    'section.botanicalsSub': 'إمكانات الطبيعة، حلول غير محدودة.',
    'section.products': 'التركيبات الجاهزة وأنظمة النظافة المستدامة',
    'section.biorefinery': 'التكنولوجيا الحيوية الصناعية والاقتصاد الدائري',
    'section.agriculture': 'الزراعة، الأسمدة الحيوية وصحة التربة',
    'section.news': 'استخبارات التجارة والشحن والاقتصاد العالمي',
    'section.blog': 'مركز الأبحاث النباتية · نشر علمي مفتوح ومجاني',
    'section.testimonials': 'شهادات شركائنا العالميين ومصداقيتنا',
    'section.faqs': 'الأسئلة التجارية واللوجستية الشائعة',
    'section.partnership': 'انمو مع كروبيكس · ابنِ أسواقك معنا',

    // Common Actions
    'action.rfq': 'طلب عرض أسعار رسمي (RFQ)',
    'action.explore': 'استكشف الدراسة والبيانات',
    'action.inquire': 'استفسار وتوريد',
    'action.downloadPdf': 'تحميل ملف PDF',
    'action.readMore': 'اقرأ المزيد',
    'action.liveChat': 'محادثة تجارية مباشرة',
    'action.online': 'متواجدون للمساعدة',

    // Footer & Newsletter
    'footer.newsletterTitle': 'ابقَ في صدارة التجارة الزراعية والنباتية العالمية',
    'footer.newsletterDesc':
      'اشترك في نشرة كروبيكس الدورية لتقارير الحصاد، وأسعار المستخلصات النباتية العالية النقاوة، وتوقعات الشحن البحري.',
    'footer.joinUpdates': 'اشترك الآن',
  },

  ur: {
    // Navigation
    'nav.home': 'ہوم',
    'nav.botanicals': 'نباتیاتی وسائل',
    'nav.products': 'ہماری مصنوعات',
    'nav.biorefinery': 'بائیو ریفائنری',
    'nav.agriculture': 'زرعی حل',
    'nav.news': 'کروپکس نیوز',
    'nav.ceoMessage': 'سی ای او کا پیغام',
    'nav.roadmap': 'اسٹریٹجک روڈ میپ',
    'nav.socialPulse': 'زرعی تجارتی نبض',
    'nav.sustainability': 'پائیداری ڈیش بورڈ',
    'nav.blog': 'تحقیقی بلاگ',
    'nav.impact': 'ادارہ جاتی اثرات',
    'nav.testimonials': 'شراکت داروں کی آراء',
    'nav.faqs': 'عام سوالات',
    'nav.about': 'ہمارے متعلق',
    'nav.contact': 'رابطہ کریں',
    'nav.partnerWithUs': 'ہمارے ساتھ شراکت داری',
    'nav.searchPlaceholder': 'کیٹلاگ اور خبریں تلاش کریں...',
    'lang.header': 'عالمی تجارتی زبان',
    'lang.available': '7 زبانیں دستیاب · کثیر لسانی',

    // Hero
    'hero.eyebrow': 'نباتیاتی جدت · پائیدار صنعت · عالمی تجارتی ترقی',
    'hero.headlinePrefix': 'قدرت کی صلاحیتوں سے',
    'hero.globalPossibilities': 'عالمی امکانات تک۔',
    'hero.description':
      'کروپکس انٹرنیشنل قدرتی نباتاتی وسائل، پائیدار مصنوعات، بائیو ریفائنری اور جدید زرعی حل کو یکجا کر کے عالمی منڈیوں میں منافع بخش مواقع فراہم کرتی ہے۔',
    'hero.exploreSolutions': 'ہمارے حل دریافت کریں',
    'hero.discussPartnership': 'تجارتی شراکت پر بات کریں',
    'hero.verifiedOrigin': 'وادی سندھ کی خالص پیداوار اور تصدیق شدہ سپلائی چین',

    // Section Titles
    'section.botanicals': 'قیمتی نباتیاتی وسائل و عرق',
    'section.botanicalsSub': 'قدرت کی صلاحیت، لامتناہی امکانات۔',
    'section.products': 'تیار شدہ فارمولیشنز اور حفظانِ صحت کے نظام',
    'section.biorefinery': 'صنعتی بائیوٹیکنالوجی اور سرکلر معیشت',
    'section.agriculture': 'زراعت، حیاتیاتی کھاد اور مٹی کی زرخیزی',
    'section.news': 'عالمی تجارت، کارگو اور معاشی تجزیات',
    'section.blog': 'نباتیاتی ریسرچ ہب · مفت اشاعت کا پلیٹ فارم',
    'section.testimonials': 'عالمی شراکت داروں کے اعتماد کے تاثرات',
    'section.faqs': 'تجارتی و تکنیکی سوالات و جوابات',
    'section.partnership': 'کروپکس کے ساتھ ترقی کریں',

    // Common Actions
    'action.rfq': 'تجارتی کوٹیشن طلب کریں (RFQ)',
    'action.explore': 'مکمل جائزہ لیں',
    'action.inquire': 'تجارتی تفاصیل حاصل کریں',
    'action.downloadPdf': 'پی ڈی ایف ڈاؤن لوڈ کریں',
    'action.readMore': 'مزید پڑھیں',
    'action.liveChat': 'لائیو ٹریڈ چیٹ',
    'action.online': 'آن لائن و دستیاب',

    // Footer & Newsletter
    'footer.newsletterTitle': 'عالمی زراعت اور نباتیاتی تجارت کی معلومات حاصل کریں',
    'footer.newsletterDesc':
      'فصلوں کے موسمی تجزیے، اعلیٰ معیار کے نباتاتی پاؤڈر کی قیمتوں اور کارگو اپ ڈیٹس کے لیے کروپکس بلیٹن سبسکرائب کریں۔',
    'footer.joinUpdates': 'سبسکرائب کریں',
  },

  zh: {
    // Navigation
    'nav.home': '首页',
    'nav.botanicals': '植物资源',
    'nav.products': '我们的产品',
    'nav.biorefinery': '生物精炼',
    'nav.agriculture': '现代农业',
    'nav.news': 'Cropix资讯',
    'nav.ceoMessage': '总裁致辞',
    'nav.roadmap': '战略路线图',
    'nav.socialPulse': '农贸动态速递',
    'nav.sustainability': '可持续发展仪表板',
    'nav.blog': '学术科研博客',
    'nav.impact': '企业影响力',
    'nav.testimonials': '合作伙伴评价',
    'nav.faqs': '常见问题',
    'nav.about': '关于我们',
    'nav.contact': '联系我们',
    'nav.partnerWithUs': '合作共赢',
    'nav.searchPlaceholder': '搜索植物、产品与资讯...',
    'lang.header': '全球贸易与商务语言',
    'lang.available': '支持 7 种语言 · 实时多语言切换',

    // Hero
    'hero.eyebrow': '植物科学创新 · 绿色循环工业 · 全球化贸易',
    'hero.headlinePrefix': '汲取大自然潜能 赋能',
    'hero.globalPossibilities': '全球无限商机。',
    'hero.description':
      'Cropix International 深度开发优质植物活性原料、绿色环保日化消费品、农业废弃物生物精炼与新型生物肥料，为全球大宗贸易与工业客户打造可持续供应链。',
    'hero.exploreSolutions': '探索产品与解决方案',
    'hero.discussPartnership': '洽谈商业贸易合作',
    'hero.verifiedOrigin': '印度河流域天然产地直供 · 严苛可溯源供应链',

    // Section Titles
    'section.botanicals': '核心高价值天然植物资源',
    'section.botanicalsSub': '大自然潜能，无限创新价值。',
    'section.products': '专业终端日化配方与商用不锈钢分配系统',
    'section.biorefinery': '生物质高值化精炼与绿色循环包装',
    'section.agriculture': '生态农业、生物有机菌肥与土壤改良',
    'section.news': '全球航运物流指数与国际农化贸易动态',
    'section.blog': '植物科学研究中心 · 免费开放科研论文发布',
    'section.testimonials': '国际商业伙伴评价与企业信誉认证',
    'section.faqs': '国际采购、起订量与贸易条款常见问题',
    'section.partnership': '携手 Cropix · 拓展全球大宗市场',

    // Common Actions
    'action.rfq': '提交采购询价单 (RFQ)',
    'action.explore': '查阅专著与技术指标',
    'action.inquire': '样品申请与商务洽谈',
    'action.downloadPdf': '下载研究报告 (PDF)',
    'action.readMore': '查看详情',
    'action.liveChat': '实时贸易咨询',
    'action.online': '在线为您服务',

    // Footer & Newsletter
    'footer.newsletterTitle': '掌握全球绿色农业与植物原料贸易先机',
    'footer.newsletterDesc':
      '订阅 Cropix International 季度行业通讯，获取最新采收报告、芦荟等提取物大宗行情、海运集装箱指数与生物精炼动态。',
    'footer.joinUpdates': '立即订阅',
  },

  de: {
    // Navigation
    'nav.home': 'Startseite',
    'nav.botanicals': 'Botanische Rohstoffe',
    'nav.products': 'Unsere Produkte',
    'nav.biorefinery': 'Bioraffinerie',
    'nav.agriculture': 'Landwirtschaft',
    'nav.news': 'Cropix Nachrichten',
    'nav.ceoMessage': 'CEO-Botschaft',
    'nav.roadmap': 'Strategische Roadmap',
    'nav.socialPulse': 'Agro-Handelspuls',
    'nav.sustainability': 'Nachhaltigkeits-Dashboard',
    'nav.blog': 'Forschungsblog',
    'nav.impact': 'Nachhaltigkeit',
    'nav.testimonials': 'Partnerstimmen',
    'nav.faqs': 'Häufige Fragen',
    'nav.about': 'Über Uns',
    'nav.contact': 'Kontakt',
    'nav.partnerWithUs': 'Werden Sie Partner',
    'nav.searchPlaceholder': 'Katalog & Berichte durchsuchen...',
    'lang.header': 'Globale Handelssprache',
    'lang.available': '7 Verfügbar · Live Mehrsprachig',

    // Hero
    'hero.eyebrow': 'BOTANISCHE INNOVATION · NACHHALTIGE INDUSTRIE · GLOBALER WACHSTUM',
    'hero.headlinePrefix': 'Vom Potenzial der Natur zu',
    'hero.globalPossibilities': 'Globalen Möglichkeiten.',
    'hero.description':
      'Cropix International verbindet wertvolle pflanzliche Ressourcen, nachhaltige Konsumgüter, Bioraffinerie-Technologie und moderne Agro-Lösungen für skalierbare internationale Handelschancen.',
    'hero.exploreSolutions': 'Lösungen Entdecken',
    'hero.discussPartnership': 'Handelspartnerschaft Besprechen',
    'hero.verifiedOrigin': 'Direkter Ursprung im Indus-Becken & rückverfolgbare Lieferketten',

    // Section Titles
    'section.botanicals': 'Wertvolle Botanische Ressourcen',
    'section.botanicalsSub': 'Potenzial der Natur. Grenzenlose Möglichkeiten.',
    'section.products': 'Fertige Formulierungen & Hygienesysteme',
    'section.biorefinery': 'Industrielle Biotechnologie & Kreislaufwirtschaft',
    'section.agriculture': 'Agro-Lösungen & Bio-Dünger',
    'section.news': 'Handels-, Fracht- und Wirtschaftsanalysen',
    'section.blog': 'Botanisches Forschungszentrum · Kostenlos Publizieren',
    'section.testimonials': 'Kundenbewertungen & Glaubwürdigkeit',
    'section.faqs': 'Häufig Gestellte Handelsfragen',
    'section.partnership': 'Wachsen Sie mit Cropix',

    // Common Actions
    'action.rfq': 'Offizielle Handelsanfrage (RFQ)',
    'action.explore': 'Monographie Ansehen',
    'action.inquire': 'Beschaffungsanfrage',
    'action.downloadPdf': 'PDF Herunterladen',
    'action.readMore': 'Mehr Erfahren',
    'action.liveChat': 'Live-Handelsdesk',
    'action.online': 'Online & Verfügbar',

    // Footer & Newsletter
    'footer.newsletterTitle': 'Vorsprung im globalen Agrar- & Botanikhandel',
    'footer.newsletterDesc':
      'Abonnieren Sie vierteljährliche Ernteberichte, Rohstoffpreise für Pflanzenextrakte und Frachtanalysen.',
    'footer.joinUpdates': 'Abonnieren',
  },

  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.botanicals': 'Plantes & Botanique',
    'nav.products': 'Nos Produits',
    'nav.biorefinery': 'Bioraffinerie',
    'nav.agriculture': 'Agriculture',
    'nav.news': 'Actualités Cropix',
    'nav.ceoMessage': 'Message du PDG',
    'nav.roadmap': 'Feuille de Route',
    'nav.socialPulse': 'Pouls Agro-Social',
    'nav.sustainability': 'Tableau de Bord RSE',
    'nav.blog': 'Blog Scientifique',
    'nav.impact': 'Impact & RSE',
    'nav.testimonials': 'Témoignages',
    'nav.faqs': 'FAQ',
    'nav.about': 'À Propos',
    'nav.contact': 'Contact',
    'nav.partnerWithUs': 'Devenir Partenaire',
    'nav.searchPlaceholder': 'Rechercher produits & actualités...',
    'lang.header': 'Langue Commerciale Mondiale',
    'lang.available': '7 Disponibles · Multilingue en Direct',

    // Hero
    'hero.eyebrow': 'INNOVATION BOTANIQUE · INDUSTRIE DURABLE · CROISSANCE MONDIALE',
    'hero.headlinePrefix': 'Du Potentiel Naturel aux',
    'hero.globalPossibilities': 'Possibilités Mondiales.',
    'hero.description':
      "Cropix International valorise les ressources végétales certifiées, les cosmétiques écoresponsables, l'innovation en bioraffinerie et les biosolutions agricoles pour les marchés mondiaux.",
    'hero.exploreSolutions': 'Découvrir Nos Solutions',
    'hero.discussPartnership': 'Échanger sur les Partenariats',
    'hero.verifiedOrigin': 'Origine directe du bassin de l’Indus & traçabilité certifiée',

    // Section Titles
    'section.botanicals': 'Ressources Botaniques Précieuses',
    'section.botanicalsSub': 'Potentiel Naturel. Opportunités Infinies.',
    'section.products': 'Formulations Finies & Systèmes en Inox',
    'section.biorefinery': 'Biotechnologie Industrielle & Économie Circulaire',
    'section.agriculture': 'Agriculture, Biofertilisants & Santé des Sols',
    'section.news': 'Intelligence Économique, Fret & Commerce Mondial',
    'section.blog': 'Hub de Recherche Botanique · Publication Gratuite',
    'section.testimonials': 'Témoignages & Crédibilité Internationale',
    'section.faqs': 'Foire Aux Questions Commerciales',
    'section.partnership': 'Grandir Avec Cropix',

    // Common Actions
    'action.rfq': 'Demander un Devis (RFQ)',
    'action.explore': 'Consulter la Monographie',
    'action.inquire': 'Échanger sur l’Approvisionnement',
    'action.downloadPdf': 'Télécharger le PDF',
    'action.readMore': 'En savoir plus',
    'action.liveChat': 'Assistance Commerciale en Direct',
    'action.online': 'En Ligne & Disponible',

    // Footer & Newsletter
    'footer.newsletterTitle': 'Gardez une Longueur d’Avance dans le Commerce Botanique',
    'footer.newsletterDesc':
      'Recevez nos bulletins trimestriels sur les récoltes, les cours des extraits botaniques et les prévisions de fret.',
    'footer.joinUpdates': "S'inscrire",
  },

  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.botanicals': 'Recursos Botánicos',
    'nav.products': 'Nuestros Productos',
    'nav.biorefinery': 'Biorrefinería',
    'nav.agriculture': 'Agricultura',
    'nav.news': 'Noticias Cropix',
    'nav.ceoMessage': 'Mensaje del CEO',
    'nav.roadmap': 'Hoja de Ruta Estratégica',
    'nav.socialPulse': 'Pulso Agro-Social',
    'nav.sustainability': 'Panel de Sostenibilidad',
    'nav.blog': 'Blog de Investigación',
    'nav.impact': 'Impacto Corporativo',
    'nav.testimonials': 'Testimonios',
    'nav.faqs': 'Preguntas Frecuentes',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',
    'nav.partnerWithUs': 'Sea Nuestro Socio',
    'nav.searchPlaceholder': 'Buscar catálogo y noticias...',
    'lang.header': 'Idioma de Comercio Global',
    'lang.available': '7 Disponibles · Multilingüe en Vivo',

    // Hero
    'hero.eyebrow': 'INNOVACIÓN BOTÁNICA · INDUSTRIA SOSTENIBLE · CRECIMIENTO GLOBAL',
    'hero.headlinePrefix': 'Del Potencial Natural a las',
    'hero.globalPossibilities': 'Posibilidades Globales.',
    'hero.description':
      'Cropix International conecta recursos botánicos de alto valor, productos de consumo sostenibles, biorrefinería y soluciones agrícolas de vanguardia para impulsar el comercio global.',
    'hero.exploreSolutions': 'Explorar Nuestras Soluciones',
    'hero.discussPartnership': 'Conversar sobre Alianzas',
    'hero.verifiedOrigin': 'Origen directo de la cuenca del Indo y trazabilidad garantizada',

    // Section Titles
    'section.botanicals': 'Valiosos Recursos Botánicos',
    'section.botanicalsSub': 'Potencial Natural. Infinitas Oportunidades.',
    'section.products': 'Formulaciones Terminadas y Dispensadores',
    'section.biorefinery': 'Biotecnología Industrial y Economía Circular',
    'section.agriculture': 'Agricultura, Biofertilizantes y Salud del Suelo',
    'section.news': 'Inteligencia Comercial, Carga y Comercio Global',
    'section.blog': 'Portal de Investigación Botánica · Publicación Gratuita',
    'section.testimonials': 'Testimonios de Socios Globales',
    'section.faqs': 'Preguntas Frecuentes de Comercio Exterior',
    'section.partnership': 'Crezca con Cropix',

    // Common Actions
    'action.rfq': 'Solicitar Cotización (RFQ)',
    'action.explore': 'Examinar Monografía',
    'action.inquire': 'Consultar Suministro',
    'action.downloadPdf': 'Descargar PDF',
    'action.readMore': 'Leer más',
    'action.liveChat': 'Chat Comercial en Vivo',
    'action.online': 'En Línea y Disponible',

    // Footer & Newsletter
    'footer.newsletterTitle': 'Lidere el Comercio Agrícola y Botánico Global',
    'footer.newsletterDesc':
      'Suscríbase a nuestros boletines trimestrales de cosecha, precios de extractos puros y proyecciones de fletes marítimos.',
    'footer.joinUpdates': 'Suscribirse',
  },
};

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  currentLanguageInfo: LanguageInfo;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string, fallback?: string) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(() => {
    try {
      const saved = localStorage.getItem('cropix_selected_lang') as SupportedLanguage;
      if (saved && LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'en';
  });

  const currentLanguageInfo = LANGUAGES.find((l) => l.code === currentLanguage) || LANGUAGES[0];
  const isRtl = currentLanguageInfo.dir === 'rtl';

  useEffect(() => {
    try {
      localStorage.setItem('cropix_selected_lang', currentLanguage);
    } catch {
      // ignore
    }

    // Set document direction and language attribute
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguageInfo.dir;
  }, [currentLanguage, currentLanguageInfo]);

  const setLanguage = (lang: SupportedLanguage) => {
    if (LANGUAGES.some((l) => l.code === lang)) {
      setCurrentLanguage(lang);
    }
  };

  const t = (key: string, fallback?: string): string => {
    const langDict = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
    if (langDict[key]) {
      return langDict[key];
    }
    // Fallback to English
    if (TRANSLATIONS.en[key]) {
      return TRANSLATIONS.en[key];
    }
    return fallback || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        currentLanguageInfo,
        setLanguage,
        t,
        isRtl,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
