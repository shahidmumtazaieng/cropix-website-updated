export interface BotanicalCommodity {
  id: string;
  name: string;
  botanicalName: string;
  grade: string;
  unitPricePerKg: number; // USD
  packagingType: string;
  unitWeightKg: number;
  cbmPerUnit: number;
  requiresReefer: boolean;
  hsCode: string;
  description: string;
}

export interface DestinationRegion {
  id: string;
  region: string;
  ports: {
    id: string;
    portName: string;
    country: string;
    transitDays: number;
    fcl20FreightUSD: number;
    fcl40FreightUSD: number;
    reefer40FreightUSD: number;
    lclPerCbmUSD: number;
  }[];
}

export const BOTANICAL_COMMODITIES: BotanicalCommodity[] = [
  {
    id: 'aloe-gel-1x',
    name: 'Aloe Vera Inner Fillet Gel (1X Liquid)',
    botanicalName: 'Aloe barbadensis Miller',
    grade: 'Cold-Stabilized Cosmetic/Food Grade (>99.2% Pure)',
    unitPricePerKg: 1.65,
    packagingType: '200L Food-Grade HDPE Aseptic Drums',
    unitWeightKg: 205, // drum tare + liquid
    cbmPerUnit: 0.28,
    requiresReefer: true,
    hsCode: '1302.19.90',
    description: 'Direct cold-process stabilized inner leaf gel without chemical preservatives. Ideal for bulk beverages, cosmetics, and lotions.',
  },
  {
    id: 'aloe-powder-200x',
    name: 'Aloe Vera Spray-Dried Powder (200:1 Concentrate)',
    botanicalName: 'Aloe barbadensis Miller',
    grade: 'Pharma / Nutraceutical Grade (Acemannan >15%)',
    unitPricePerKg: 78.00,
    packagingType: '25kg Fiber Drums with Double Foil Barrier',
    unitWeightKg: 27,
    cbmPerUnit: 0.08,
    requiresReefer: false,
    hsCode: '1302.19.10',
    description: 'High-purity crystalline powder. 1kg reconstitutes into 200kg of fresh single-strength aloe gel. Premium European standard.',
  },
  {
    id: 'moringa-leaves',
    name: 'Moringa Oleifera Shade-Dried Whole Leaves',
    botanicalName: 'Moringa oleifera',
    grade: 'Certified Organic / Premium Green (Protein >26%)',
    unitPricePerKg: 4.80,
    packagingType: '25kg Multi-Wall Kraft Bags (Vacuum Sealed)',
    unitWeightKg: 25.5,
    cbmPerUnit: 0.16,
    requiresReefer: false,
    hsCode: '1211.90.99',
    description: 'Solar convective dried at 38°C to retain vibrant green chlorophyll and essential amino acids. Zero synthetic additives.',
  },
  {
    id: 'moringa-powder',
    name: 'Moringa Leaf Powder (100-Mesh Micro-Fine)',
    botanicalName: 'Moringa oleifera',
    grade: 'Nutraceutical / Dietary Supplement Grade',
    unitPricePerKg: 7.20,
    packagingType: '25kg Hermetic Aluminum Foil Lined Drums',
    unitWeightKg: 26.5,
    cbmPerUnit: 0.09,
    requiresReefer: false,
    hsCode: '1211.90.99',
    description: 'Cryo-milled ultra-fine leaf powder suitable for functional tea bags, capsule filling, smoothies, and superfood blends.',
  },
  {
    id: 'neem-oil',
    name: 'Neem Seed Oil (Cold-Pressed Pure)',
    botanicalName: 'Azadirachta indica',
    grade: 'Virgin Agricultural / Cosmetic (Azadirachtin >2500 ppm)',
    unitPricePerKg: 6.50,
    packagingType: '200L Lacquered Steel Drums',
    unitWeightKg: 195,
    cbmPerUnit: 0.28,
    requiresReefer: false,
    hsCode: '1515.90.90',
    description: 'Mechanical hydraulic press extraction preserving full triterpenoid spectrum. Powerful biological pesticide companion.',
  },
  {
    id: 'neem-cake',
    name: 'Neem Seed Kernel Cake Flakes',
    botanicalName: 'Azadirachta indica',
    grade: 'Organic Soil Amendment / Nematode Suppressive',
    unitPricePerKg: 0.85,
    packagingType: '50kg Woven Polypropylene Bags with Inner Liner',
    unitWeightKg: 50.4,
    cbmPerUnit: 0.11,
    requiresReefer: false,
    hsCode: '2306.90.00',
    description: 'Residual meal after oil expelling. Releases slow-acting nitrogen while bio-fumigating against soil root-knot nematodes.',
  },
  {
    id: 'lemongrass-oil',
    name: 'Lemongrass Steam-Distilled Essential Oil',
    botanicalName: 'Cymbopogon citratus',
    grade: 'Pure Aromatherapy & Industrial Hygiene (Citral >75%)',
    unitPricePerKg: 24.50,
    packagingType: '25kg Fluorinated HDPE / Epoxy Canisters',
    unitWeightKg: 26.2,
    cbmPerUnit: 0.05,
    requiresReefer: false,
    hsCode: '3301.29.90',
    description: 'High citral fraction steam-distilled from freshly harvested canal-irrigated grass. Fragrance and natural antimicrobial.',
  },
];

export const DESTINATION_REGIONS: DestinationRegion[] = [
  {
    id: 'gcc',
    region: 'Middle East & GCC (Arabian Sea Corridor)',
    ports: [
      {
        id: 'jebel-ali',
        portName: 'Jebel Ali (Dubai), UAE',
        country: 'United Arab Emirates',
        transitDays: 4,
        fcl20FreightUSD: 850,
        fcl40FreightUSD: 1250,
        reefer40FreightUSD: 1750,
        lclPerCbmUSD: 45,
      },
      {
        id: 'dammam',
        portName: 'King Abdulaziz Port (Dammam)',
        country: 'Saudi Arabia',
        transitDays: 5,
        fcl20FreightUSD: 950,
        fcl40FreightUSD: 1400,
        reefer40FreightUSD: 1950,
        lclPerCbmUSD: 52,
      },
      {
        id: 'sohar',
        portName: 'Port of Sohar',
        country: 'Oman',
        transitDays: 3,
        fcl20FreightUSD: 800,
        fcl40FreightUSD: 1200,
        reefer40FreightUSD: 1650,
        lclPerCbmUSD: 42,
      },
      {
        id: 'doha',
        portName: 'Hamad Port (Doha)',
        country: 'Qatar',
        transitDays: 5,
        fcl20FreightUSD: 920,
        fcl40FreightUSD: 1380,
        reefer40FreightUSD: 1880,
        lclPerCbmUSD: 48,
      },
    ],
  },
  {
    id: 'europe',
    region: 'Europe & United Kingdom',
    ports: [
      {
        id: 'rotterdam',
        portName: 'Port of Rotterdam',
        country: 'Netherlands',
        transitDays: 20,
        fcl20FreightUSD: 2150,
        fcl40FreightUSD: 3100,
        reefer40FreightUSD: 4200,
        lclPerCbmUSD: 85,
      },
      {
        id: 'hamburg',
        portName: 'Port of Hamburg',
        country: 'Germany',
        transitDays: 22,
        fcl20FreightUSD: 2250,
        fcl40FreightUSD: 3250,
        reefer40FreightUSD: 4350,
        lclPerCbmUSD: 88,
      },
      {
        id: 'antwerp',
        portName: 'Port of Antwerp-Bruges',
        country: 'Belgium',
        transitDays: 21,
        fcl20FreightUSD: 2200,
        fcl40FreightUSD: 3150,
        reefer40FreightUSD: 4250,
        lclPerCbmUSD: 86,
      },
      {
        id: 'felixstowe',
        portName: 'Port of Felixstowe (London Corridor)',
        country: 'United Kingdom',
        transitDays: 23,
        fcl20FreightUSD: 2350,
        fcl40FreightUSD: 3350,
        reefer40FreightUSD: 4450,
        lclPerCbmUSD: 92,
      },
    ],
  },
  {
    id: 'north-america',
    region: 'North America (East & West Coast)',
    ports: [
      {
        id: 'long-beach',
        portName: 'Port of Long Beach / Los Angeles',
        country: 'United States',
        transitDays: 28,
        fcl20FreightUSD: 2950,
        fcl40FreightUSD: 4200,
        reefer40FreightUSD: 5400,
        lclPerCbmUSD: 110,
      },
      {
        id: 'new-york',
        portName: 'Port of New York & New Jersey',
        country: 'United States',
        transitDays: 30,
        fcl20FreightUSD: 3150,
        fcl40FreightUSD: 4450,
        reefer40FreightUSD: 5650,
        lclPerCbmUSD: 118,
      },
      {
        id: 'vancouver',
        portName: 'Port of Vancouver',
        country: 'Canada',
        transitDays: 31,
        fcl20FreightUSD: 3250,
        fcl40FreightUSD: 4600,
        reefer40FreightUSD: 5800,
        lclPerCbmUSD: 122,
      },
    ],
  },
  {
    id: 'east-asia',
    region: 'East Asia & ASEAN Hubs',
    ports: [
      {
        id: 'singapore',
        portName: 'Port of Singapore',
        country: 'Singapore',
        transitDays: 14,
        fcl20FreightUSD: 1550,
        fcl40FreightUSD: 2200,
        reefer40FreightUSD: 3100,
        lclPerCbmUSD: 65,
      },
      {
        id: 'yokohama',
        portName: 'Port of Yokohama / Tokyo',
        country: 'Japan',
        transitDays: 18,
        fcl20FreightUSD: 1750,
        fcl40FreightUSD: 2500,
        reefer40FreightUSD: 3500,
        lclPerCbmUSD: 72,
      },
      {
        id: 'busan',
        portName: 'Port of Busan',
        country: 'South Korea',
        transitDays: 17,
        fcl20FreightUSD: 1680,
        fcl40FreightUSD: 2420,
        reefer40FreightUSD: 3380,
        lclPerCbmUSD: 70,
      },
      {
        id: 'shanghai',
        portName: 'Port of Shanghai',
        country: 'China',
        transitDays: 16,
        fcl20FreightUSD: 1600,
        fcl40FreightUSD: 2300,
        reefer40FreightUSD: 3200,
        lclPerCbmUSD: 68,
      },
    ],
  },
];

export interface TradeCalculationResult {
  commodity: BotanicalCommodity;
  selectedPort: DestinationRegion['ports'][0];
  selectedRegion: string;
  metricTons: number;
  totalUnits: number;
  totalGrossWeightKg: number;
  totalVolumeCbm: number;
  containerRecommendation: string;
  containersNeeded: number;
  containerUtilizationPercent: number;
  commodityValueUSD: number;
  estimatedFreightUSD: number;
  documentationAndComplianceUSD: number;
  marineInsuranceUSD: number;
  totalEstimatedCIFUSD: number;
  estimatedCostPerKgCIF: number;
  transitDays: number;
}

export function calculateTradeExport(
  commodityId: string,
  portId: string,
  metricTons: number,
  containerMode: 'auto' | '20fcl' | '40fcl' | 'reefer' | 'lcl' = 'auto',
  incoterm: 'CIF' | 'FOB' | 'CFR' = 'CIF'
): TradeCalculationResult {
  const commodity =
    BOTANICAL_COMMODITIES.find((c) => c.id === commodityId) || BOTANICAL_COMMODITIES[0];

  let selectedPort = DESTINATION_REGIONS[0].ports[0];
  let selectedRegion = DESTINATION_REGIONS[0].region;

  for (const reg of DESTINATION_REGIONS) {
    const p = reg.ports.find((port) => port.id === portId);
    if (p) {
      selectedPort = p;
      selectedRegion = reg.region;
      break;
    }
  }

  const totalKg = metricTons * 1000;
  const commodityValueUSD = totalKg * commodity.unitPricePerKg;

  // Calculate units and CBM
  // Unit weight is unitWeightKg, total units = ceil(totalKg / (unitWeightKg - tare approx))
  const netPerUnit = commodity.unitWeightKg * 0.95;
  const totalUnits = Math.ceil(totalKg / netPerUnit);
  const totalGrossWeightKg = totalUnits * commodity.unitWeightKg;
  const totalVolumeCbm = Number((totalUnits * commodity.cbmPerUnit).toFixed(2));

  // Determine container recommendation
  let containerType = containerMode;
  if (containerMode === 'auto') {
    if (commodity.requiresReefer) {
      containerType = 'reefer';
    } else if (metricTons <= 4 && totalVolumeCbm <= 10) {
      containerType = 'lcl';
    } else if (metricTons <= 18 && totalVolumeCbm <= 28) {
      containerType = '20fcl';
    } else {
      containerType = '40fcl';
    }
  }

  let estimatedFreightUSD = 0;
  let containerRecommendation = '';
  let containersNeeded = 1;
  let containerUtilizationPercent = 100;

  if (containerType === 'reefer') {
    // 40ft reefer max payload ~ 24 MT, ~ 60 CBM
    containersNeeded = Math.max(1, Math.ceil(Math.max(metricTons / 24, totalVolumeCbm / 60)));
    estimatedFreightUSD = containersNeeded * selectedPort.reefer40FreightUSD;
    containerRecommendation = `${containersNeeded}x 40ft Temperature-Controlled Reefer (+4°C Cold Chain)`;
    containerUtilizationPercent = Math.min(100, Math.round(((metricTons / (containersNeeded * 24)) * 100)));
  } else if (containerType === 'lcl') {
    estimatedFreightUSD = Math.max(250, Math.ceil(totalVolumeCbm * selectedPort.lclPerCbmUSD));
    containerRecommendation = `LCL Consolidation (${totalVolumeCbm} CBM Palletized Space)`;
    containerUtilizationPercent = 100;
    containersNeeded = 1;
  } else if (containerType === '20fcl') {
    // 20ft dry max payload ~ 18 MT, ~ 28 CBM
    containersNeeded = Math.max(1, Math.ceil(Math.max(metricTons / 18, totalVolumeCbm / 28)));
    estimatedFreightUSD = containersNeeded * selectedPort.fcl20FreightUSD;
    containerRecommendation = `${containersNeeded}x 20ft Standard Dry FCL (Max 18 MT / 28 CBM)`;
    containerUtilizationPercent = Math.min(100, Math.round(((metricTons / (containersNeeded * 18)) * 100)));
  } else {
    // 40ft dry High Cube max payload ~ 26 MT, ~ 68 CBM
    containersNeeded = Math.max(1, Math.ceil(Math.max(metricTons / 25, totalVolumeCbm / 68)));
    estimatedFreightUSD = containersNeeded * selectedPort.fcl40FreightUSD;
    containerRecommendation = `${containersNeeded}x 40ft High-Cube Dry FCL (Max 25 MT / 68 CBM)`;
    containerUtilizationPercent = Math.min(100, Math.round(((metricTons / (containersNeeded * 25)) * 100)));
  }

  // Mandatory export compliance & documentation
  // Phytosanitary Certificate ($120), Chamber Cert of Origin ($90), Port terminal handling ($140/container)
  const documentationAndComplianceUSD = 350 + (containersNeeded * 120);

  // Marine cargo insurance (0.35% of commodity value + 10% markup)
  const marineInsuranceUSD = incoterm === 'CIF' ? Math.round(commodityValueUSD * 0.0035 + 80) : 0;

  let totalEstimatedCIFUSD = commodityValueUSD + documentationAndComplianceUSD;
  if (incoterm === 'CIF' || incoterm === 'CFR') {
    totalEstimatedCIFUSD += estimatedFreightUSD;
  }
  if (incoterm === 'CIF') {
    totalEstimatedCIFUSD += marineInsuranceUSD;
  }

  const estimatedCostPerKgCIF = Number((totalEstimatedCIFUSD / totalKg).toFixed(2));

  return {
    commodity,
    selectedPort,
    selectedRegion,
    metricTons,
    totalUnits,
    totalGrossWeightKg,
    totalVolumeCbm,
    containerRecommendation,
    containersNeeded,
    containerUtilizationPercent,
    commodityValueUSD,
    estimatedFreightUSD: incoterm === 'FOB' ? 0 : estimatedFreightUSD,
    documentationAndComplianceUSD,
    marineInsuranceUSD,
    totalEstimatedCIFUSD,
    estimatedCostPerKgCIF,
    transitDays: selectedPort.transitDays,
  };
}
