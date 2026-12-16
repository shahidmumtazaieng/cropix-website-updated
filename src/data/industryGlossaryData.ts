export type GlossaryCategory = 'botanicals' | 'biorefinery' | 'agronomy';

export interface GlossaryTerm {
  id: string;
  term: string;
  scientificOrTradeName?: string;
  category: GlossaryCategory;
  categoryLabel: string;
  shortDefinition: string;
  detailedExplanation: string;
  commercialSignificance: string;
  associatedCropsOrMaterials: string[];
  relatedTerms: string[]; // ids of other terms
}

export const INDUSTRY_GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'acemannan',
    term: 'Acemannan Polysaccharide',
    scientificOrTradeName: 'β-(1,4)-acetylated polymannose',
    category: 'botanicals',
    categoryLabel: 'Phytochemistry & Extracts',
    shortDefinition:
      'The primary bioactive D-glucopolymannose chain found in Aloe Vera inner fillet gel, responsible for deep tissue hydration, cellular regeneration, and immune modulation.',
    detailedExplanation:
      'Acemannan is a complex, highly acetylated water-soluble macromolecule composed of β-(1,4)-linked mannose units with occasional glucose substitutions. Scientific assay standards evaluate purity by measuring high-molecular-weight fractions (typically 1,000 to 2,000 kDa). During processing, thermal degradation above 60°C breaks the fragile glycosidic bonds, destroying its therapeutic and cosmetic bio-activity.',
    commercialSignificance:
      'Considered the golden standard indicator of Aloe quality in pharmaceutical and high-end cosmetic trade. European and Japanese buyers require certified high-performance liquid chromatography (HPLC) testing showing >15% acemannan content for premium grade extracts.',
    associatedCropsOrMaterials: ['Aloe barbadensis Miller', 'Inner Leaf Fillet', 'Freeze-Dried 200:1 Crystals'],
    relatedTerms: ['aloin', 'cold-process-stabilization', 'lyophilization'],
  },
  {
    id: 'aloin',
    term: 'Aloin (Anthraquinone Extract)',
    scientificOrTradeName: 'Barbaloin / 10-glucopyranosyl-1,8-dihydroxy-3-(hydroxymethyl)anthracen-9-one',
    category: 'botanicals',
    categoryLabel: 'Phytochemistry & Extracts',
    shortDefinition:
      'A yellow, bitter phenolic latex compound situated immediately beneath the outer leaf rind of Aloe, which must be carefully separated during food and cosmetic processing.',
    detailedExplanation:
      'Aloin consists of two diastereomers (Aloin A and Aloin B) that act as a natural defense mechanism for the aloe plant against herbivores. In humans, aloin acts as a potent laxative and can cause skin sensitization. Industrial processing uses precise mechanical filleting and ceramic tubular ultrafiltration to remove aloin down to trace parts-per-million thresholds.',
    commercialSignificance:
      'Strict international regulatory frameworks (including US FDA and European Cosmetics Regulation (EC) No 1223/2009) mandate that finished aloe cosmetic and beverage raw materials contain less than 1 ppm to 10 ppm aloin.',
    associatedCropsOrMaterials: ['Aloe barbadensis Miller', 'Outer Leaf Rind', 'Decoloration Carbon'],
    relatedTerms: ['acemannan', 'cold-process-stabilization'],
  },
  {
    id: 'cold-process-stabilization',
    term: 'Cold-Process Stabilization',
    scientificOrTradeName: 'Non-Thermal Enzymatic Inerting',
    category: 'botanicals',
    categoryLabel: 'Botanical Extraction & Processing',
    shortDefinition:
      'A chemical-free preservation methodology that inactivates native pectinesterase and cellulase enzymes at low temperatures (<40°C) under an inert nitrogen atmosphere.',
    detailedExplanation:
      'Freshly harvested aloe and botanical leaf mucilages contain native catabolic enzymes that rapidly oxidise polyphenols and cleave polysaccharide chains within hours of harvesting. Rather than using conventional high-heat pasteurization (which browns and caramelizes the liquid), cold stabilization employs sub-micron membrane barriers, ascorbic-citric buffering, and nitrogen sparging.',
    commercialSignificance:
      'Produces crystal-clear botanical extracts with a 24-month shelf life that retain over 98% of natural vitamin and polysaccharide profiles, fetching 30-40% price premiums over boiled concentrates.',
    associatedCropsOrMaterials: ['Aloe Vera Gel 1X', 'Lemongrass Pure Distillate', 'Moringa Juice'],
    relatedTerms: ['acemannan', 'lyophilization'],
  },
  {
    id: 'lyophilization',
    term: 'Lyophilization (Freeze-Drying)',
    scientificOrTradeName: 'Sublimation Cryo-Desiccation',
    category: 'botanicals',
    categoryLabel: 'Botanical Extraction & Processing',
    shortDefinition:
      'A dehydrating process where botanical liquid extracts are rapidly frozen and water is removed as vapor directly from ice under a high-vacuum chamber.',
    detailedExplanation:
      'By bypassing the liquid phase entirely through sublimation (solid ice directly to water vapor), lyophilization preserves delicate three-dimensional protein foldings, heat-sensitive volatile oils, and thermolabile polysaccharides that would collapse under thermal spray-drying. The resulting crystalline matrix has high porosity and instantaneously reconstitutes in cold water.',
    commercialSignificance:
      'Enables the production of 100:1 and 200:1 ultra-concentrated dry powders that drastically reduce ocean and air freight container costs while remaining completely free of synthetic carriers or anti-caking maltodextrin.',
    associatedCropsOrMaterials: ['Aloe Vera 200:1 Powder', 'Moringa Extract Crystals', 'Botanical Enzymes'],
    relatedTerms: ['cold-process-stabilization', 'acemannan'],
  },
  {
    id: 'steviol-glycosides',
    term: 'Steviol Glycosides (Reb-A & Reb-M)',
    scientificOrTradeName: '13-[(2-O-β-D-glucopyranosyl-β-D-glucopyranosyl)oxy]kaur-16-en-18-oic acid',
    category: 'botanicals',
    categoryLabel: 'Phytochemistry & Extracts',
    shortDefinition:
      'High-potency diterpene sweetening compounds extracted from Stevia leaves, delivering 250 to 350 times the sensory sweetness of sucrose with zero glycemic response.',
    detailedExplanation:
      'Stevia leaves contain a spectrum of glycosides, with Stevioside and Rebaudioside A (Reb-A) being the most abundant. Advanced selective resin adsorption and crystallization isolate pure Reb-A (97%+) or next-generation Reb-M, which eliminate the bitter, licorice-like aftertaste associated with raw stevia leaf powder.',
    commercialSignificance:
      'Rapidly displacing high-fructose corn syrup and synthetic aspartame across the global multi-billion dollar food and beverage sector under clean-label, keto-friendly, and diabetic-safe certifications.',
    associatedCropsOrMaterials: ['Stevia rebaudiana Bertoni', 'Crystalline White Powder', 'Liquid Drops'],
    relatedTerms: ['cold-process-stabilization'],
  },
  {
    id: 'azadirachtin',
    term: 'Azadirachtin Bioactive Limonoid',
    scientificOrTradeName: 'Azadirachtin A / C35H44O16 tetranortriterpenoid',
    category: 'botanicals',
    categoryLabel: 'Phytochemistry & Extracts',
    shortDefinition:
      'A complex natural secondary metabolite found in Neem seed kernels that acts as a potent ecdysone disruptor and feeding deterrent against over 200 agricultural insect pests.',
    detailedExplanation:
      'Unlike synthetic organophosphates or neurotoxins, Azadirachtin disrupts the hormonal molting process (ecdysis) in larval and nymph stages of chewing and sucking pests, while remaining non-toxic to non-target pollinators such as adult honeybees, ladybird beetles, and earthworms. Cold hydraulic pressing below 45°C is essential to avoid thermal decomposition of the epoxide rings.',
    commercialSignificance:
      'Core active ingredient for OMRI-listed and EU organic-compliant botanical biopesticides. High-grade Neem seed lots are priced strictly according to their HPLC-verified Azadirachtin concentration (typically 2,000 to 3,500 ppm).',
    associatedCropsOrMaterials: ['Azadirachta indica (Neem)', 'Cold-Pressed Seed Oil', 'Crushed Kernel Cake'],
    relatedTerms: ['cold-process-stabilization'],
  },
  {
    id: 'cationic-protein',
    term: 'Moringa Cationic Coagulant Proteins',
    scientificOrTradeName: 'Moringa oleifera MO2.1 dimeric cationic polypeptides',
    category: 'botanicals',
    categoryLabel: 'Phytochemistry & Extracts',
    shortDefinition:
      'Water-soluble, positively-charged micro-proteins found in Moringa seed cakes that naturally bind and flocculate negatively-charged suspended colloidal particles and bacteria.',
    detailedExplanation:
      'These dimeric proteins (approx 6.5 to 13 kDa) carry a strong net positive electrical charge at neutral pH. When added to turbid river water or industrial process wastewater, they neutralize negative surface charges on clay, bacteria, and particulate silt, forming dense flocs that settle out rapidly without altering water pH or leaving toxic aluminum residues.',
    commercialSignificance:
      'Provides a natural, renewable alternative to toxic aluminum sulfate (alum) and polyacrylamide polymers in industrial effluent remediation and rural municipal drinking water plants.',
    associatedCropsOrMaterials: ['Moringa oleifera Seeds', 'Defatted Seed Cake', 'Clarified Process Water'],
    relatedTerms: ['circular-biorefinery'],
  },
  {
    id: 'citral',
    term: 'Citral (Geranial & Neral)',
    scientificOrTradeName: '3,7-dimethyl-2,6-octadienal isomer pair',
    category: 'botanicals',
    categoryLabel: 'Phytochemistry & Extracts',
    shortDefinition:
      'A natural monoterpene aldehyde responsible for the intense lemon aroma in Lemongrass essential oil, possessing strong antimicrobial, antifungal, and insect-repellent properties.',
    detailedExplanation:
      'Citral exists as a natural mixture of two geometric isomers: Geranial (trans-isomer) and Neral (cis-isomer). Extracted via precision steam distillation of freshly harvested Cymbopogon foliage, high-grade oils achieve >75% to 82% total citral content. Citral disrupts bacterial cell membranes and inhibits mold spore germination.',
    commercialSignificance:
      'Widely used in industrial institutional hygiene formulations, natural green Janitorial cleaners, food flavorings, and fine perfumery, replacing harsh synthetic synthetic limonene solvents.',
    associatedCropsOrMaterials: ['Cymbopogon citratus', 'Steam-Distilled Oil', 'Janitorial Detergents'],
    relatedTerms: ['cold-process-stabilization'],
  },
  {
    id: 'bagasse',
    term: 'Sugarcane Bagasse Agro-Fiber',
    scientificOrTradeName: 'Post-Industrial Lignocellulosic Stalk Residue',
    category: 'biorefinery',
    categoryLabel: 'Circular Bio-Refinery & Materials',
    shortDefinition:
      'The fibrous residue remaining after crushing sugarcane stalks to extract juice, repurposed into high-strength biodegradable pulp for molded food packaging.',
    detailedExplanation:
      'Bagasse is composed of approximately 45–50% cellulose, 25–28% hemicellulose, and 20–24% lignin. Rather than burning this biomass in low-efficiency boilers, circular bio-refineries chemically or thermo-mechanically separate the long cellulose fibers to create structural slurries suitable for vacuum thermoforming without chopping down virgin forest timber.',
    commercialSignificance:
      'Abundant annual crop byproduct with zero deforestation impact. Serves as the primary raw material for microwaveable, freezer-safe catering bowls, trays, and egg cartons that degrade naturally within 60 to 90 days.',
    associatedCropsOrMaterials: ['Saccharum officinarum', 'Pulp Slurry', 'Molded Tableware'],
    relatedTerms: ['molded-pulp', 'pfas-free-barrier', 'lignocellulose'],
  },
  {
    id: 'molded-pulp',
    term: 'Molded Fiber / Pulp Thermoforming',
    scientificOrTradeName: 'Wet-End Vacuum Thermoformed Packaging',
    category: 'biorefinery',
    categoryLabel: 'Circular Bio-Refinery & Materials',
    shortDefinition:
      'A manufacturing process that draws an aqueous slurry of agricultural crop fibers through fine wire mesh molds using suction, followed by high-pressure heated metal die drying.',
    detailedExplanation:
      'In high-precision wet thermoforming ("Type 3" molded fiber), the wet fiber cake is transferred to matched hot metal tooling dies at 180°C to 220°C under 10–15 bar of pressure. This evaporates internal moisture while compacting the cellulose fibers into dense, smooth-walled containers with tight dimensional tolerances comparable to rigid injection-molded plastics.',
    commercialSignificance:
      'Replaces expanded polystyrene (EPS Styrofoam) and single-use PE takeaway clamshells across the food service, electronics packaging, and hospital equipment sectors to meet international zero-plastic mandates.',
    associatedCropsOrMaterials: ['Wheat Straw', 'Rice Husk', 'Bagasse Tableware'],
    relatedTerms: ['bagasse', 'pfas-free-barrier', 'lignocellulose'],
  },
  {
    id: 'pfas-free-barrier',
    term: 'PFAS-Free Natural Barrier Coating',
    scientificOrTradeName: 'Fluorochemical-Free Hydrophobic & Oleophobic Resins',
    category: 'biorefinery',
    categoryLabel: 'Circular Bio-Refinery & Materials',
    shortDefinition:
      'Plant-based bio-resins and wax coatings formulated without synthetic fluorinated chemicals (PFAS), preventing hot oil and water from penetrating biodegradable molded food containers.',
    detailedExplanation:
      'Historically, paper and fiber food containers used per- and polyfluoroalkyl substances (PFAS) to repel grease. Because PFAS are toxic "forever chemicals" that bioaccumulate, modern sustainable bio-refineries engineer aqueous dispersions using modified corn starches, plant waxes, and vegetable oil polyols to achieve high Cobb water/oil resistance values.',
    commercialSignificance:
      'Compliance with landmark EU and US FDA bans prohibiting fluorinated substances in food contact packaging. Certified food packaging containers must verify zero intentional PFAS addition to access North American and European retail markets.',
    associatedCropsOrMaterials: ['Natural Alginates', 'Plant Waxes', 'Bio-Resin Emulsions'],
    relatedTerms: ['molded-pulp', 'bagasse'],
  },
  {
    id: 'lignocellulose',
    term: 'Lignocellulose Biomass',
    scientificOrTradeName: 'Cellulose-Hemicellulose-Lignin Complex',
    category: 'biorefinery',
    categoryLabel: 'Circular Bio-Refinery & Materials',
    shortDefinition:
      'The most abundant organic biopolymer matrix on Earth, forming the structural scaffolding of plant cell walls, composed of crystalline cellulose bound within an amorphous lignin-hemicellulose matrix.',
    detailedExplanation:
      'Plant stalks (such as wheat straw, rice straw, and cotton stalks) contain 60–80% carbohydrates locked in recalcitrant lignocellulosic matrices. Bio-refinery processing utilizes mild thermal, biological, or enzymatic pretreatment to delignify the fibers, yielding purified cellulose for bioplastics and lignin fractions for organic carbon soil amendments.',
    commercialSignificance:
      'Converts millions of tons of crop harvest stubble that would otherwise be burned in fields (causing winter smog crises across the Indus Basin) into high-value exportable materials and clean energy.',
    associatedCropsOrMaterials: ['Wheat Straw Stubble', 'Rice Chaff', 'Cotton Stalks'],
    relatedTerms: ['bagasse', 'circular-biorefinery'],
  },
  {
    id: 'circular-biorefinery',
    term: 'Circular Bio-Refinery Paradigm',
    scientificOrTradeName: 'Zero-Waste Biomass Cascading Valorization',
    category: 'biorefinery',
    categoryLabel: 'Circular Bio-Refinery & Materials',
    shortDefinition:
      'An industrial framework where agricultural biomass is fractionated into multiple co-products (extracts, biochemicals, bioplastics, organic fertilizers, and energy) with zero net waste.',
    detailedExplanation:
      'Modeled after petroleum refineries, a circular bio-refinery processes whole crops: extracting high-value active phytochemicals (like aloe polysaccharides or neem oil) from primary tissues, converting fibrous processing residues into molded fiber packaging, fermenting sugary effluents into biofertilizers, and using spent cake for soil carbon restoration.',
    commercialSignificance:
      'Maximizes economic yield per agricultural hectare by 300% to 500% compared to traditional single-output farming, while delivering verified ESG carbon sequestration metrics for institutional buyers.',
    associatedCropsOrMaterials: ['Whole Aloe Crop', 'Neem Tree Valorization', 'Moringa Cascades'],
    relatedTerms: ['lignocellulose', 'bagasse', 'rhizosphere-inoculant'],
  },
  {
    id: 'rhizosphere-inoculant',
    term: 'Rhizosphere Inoculants & Biofertilizers',
    scientificOrTradeName: 'Plant Growth-Promoting Rhizobacteria (PGPR)',
    category: 'agronomy',
    categoryLabel: 'Agronomy & Biological Inputs',
    shortDefinition:
      'Living beneficial soil microorganisms applied to seed or root zones that fix atmospheric nitrogen, solubilize insoluble rock phosphate, and stimulate root development.',
    detailedExplanation:
      'Rhizosphere microbial consortia include species like Azotobacter chroococcum (free-living N2-fixers), Rhizobium leguminosarum (legume symbionts), and Bacillus megaterium (phosphate solubilizers). They secrete organic acids that mobilize locked mineral nutrients while synthesizing natural auxins and siderophores that suppress pathogenic soil fungi.',
    commercialSignificance:
      'Reduces costly synthetic petrochemical nitrogen and phosphorus fertilizer dependency by 25% to 40%, preventing groundwater nitrate contamination and reversing soil salinization in semi-arid river basins.',
    associatedCropsOrMaterials: ['Liquid Microbial Cultures', 'Carrier-Based Peat', 'Humic Acid Complexes'],
    relatedTerms: ['circular-biorefinery'],
  },
];

export const GLOSSARY_CATEGORIES = [
  { id: 'all', label: 'All Technical Terms' },
  { id: 'botanicals', label: 'Botanicals & Phytochemistry' },
  { id: 'biorefinery', label: 'Bio-Refinery & Circular Materials' },
  { id: 'agronomy', label: 'Agronomy & Biological Inputs' },
];
