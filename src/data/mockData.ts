export type ServiceCategory = 'screening' | 'confirmatory' | 'hybrid';

export interface TestingService {
  id: string;
  code: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortDesc: string;
  turnaround: string;
  priceBdt: number;
  sampleRequirement: string;
  parameters: string[];
  methodologyNote: string;
}

export type AssayStatus = 'Within Limit' | 'Elevated' | 'Flagged';

export interface LabTestRow {
  parameter: string;
  method: string;
  result: string;
  unit: string;
  referenceLimit: string;
  status: AssayStatus;
}

export interface CustodyStep {
  step: string;
  timestamp: string;
  location: string;
  completed: boolean;
}

export interface DigitalLabReport {
  sampleId: string;
  sampleType: string;
  sampleSource: string;
  testingDate: string;
  serviceCategory: string;
  verificationStatus: string;
  partnerLabLabel: string;
  summaryNote: string;
  overallStatus: AssayStatus;
  testsPerformed: LabTestRow[];
  custodyTrail: CustodyStep[];
}

export interface AwarenessArticle {
  id: string;
  category: 'Adulteration Science' | 'Why Testing Matters' | 'Storage & Hygiene' | 'Consumer Guide';
  title: string;
  readTime: string;
  summary: string;
  keyPoints: string[];
  scientificCaveat?: string;
}

export interface CustomerSampleRecord {
  sampleId: string;
  serviceId: string;
  serviceName: string;
  sampleType: string;
  collectionMethod: 'Doorstep Cold-Chain Pickup' | 'Collection Hub Drop-off';
  zone: string;
  bookedDate: string;
  stageIndex: number; // 0: Booked, 1: Collected, 2: In Partner Lab, 3: Report Ready
  statusLabel: 'Booked' | 'Sample Collected' | 'In Partner Lab' | 'Report Ready';
  overallResult?: AssayStatus;
  amountBdt: number;
  paymentMethod: string;
  transactionId: string;
  reportData?: DigitalLabReport;
}

export interface BusinessPackage {
  id: string;
  name: string;
  audience: string;
  monthlyPriceBdt: number;
  includedScreenings: number;
  includedConfirmatory: number;
  turnaroundTarget: string;
  features: string[];
}

export interface BusinessBatchRecord {
  batchId: string;
  sampleId: string;
  productName: string;
  supplierLot: string;
  branch: string;
  panelName: string;
  submittedDate: string;
  status: 'Queued' | 'In Partner Lab' | 'Report Ready';
  result?: AssayStatus;
  reportId?: string;
}

export const TESTING_SERVICES: TestingService[] = [
  {
    id: 'milk-screening',
    code: 'FSB-SCR-01',
    title: 'Milk Quality Screening',
    category: 'screening',
    categoryLabel: 'Rapid Screening Service',
    shortDesc:
      'Preliminary biochemical and physical indicator screening for raw, pasteurized, and loose vendor milk samples.',
    turnaround: '6–12 hours',
    priceBdt: 650,
    sampleRequirement: '200 mL chilled sealed container',
    parameters: [
      'Fat & Solids-Not-Fat (SNF) indicator',
      'Urea & added starch screening',
      'Neutralizer & detergent indicator',
      'Formalin preliminary spot assay',
    ],
    methodologyNote:
      'Rapid colorimetric & lactometric screening. Positive flags are recommended for confirmatory laboratory assay.',
  },
  {
    id: 'spice-screening',
    code: 'FSB-SCR-02',
    title: 'Spice Adulteration Screening',
    category: 'screening',
    categoryLabel: 'Rapid Screening Service',
    shortDesc:
      'Targeted dye, filler, and moisture screening for turmeric, chili, coriander, and cumin powders.',
    turnaround: '12–24 hours',
    priceBdt: 750,
    sampleRequirement: '100 g dry airtight pouch',
    parameters: [
      'Metanil yellow & Sudan dye screen',
      'Added brick powder / insoluble ash check',
      'Starch & sawdust filler check',
      'Moisture & fungal risk indicator',
    ],
    methodologyNote:
      'Spectrophotometric and solvent-partition screening to rapidly identify non-permitted synthetic colorant indicators.',
  },
  {
    id: 'water-testing',
    code: 'FSB-LAB-03',
    title: 'Drinking Water Quality Testing',
    category: 'confirmatory',
    categoryLabel: 'Confirmatory Laboratory Testing',
    shortDesc:
      'Quantitative microbiological and physicochemical testing for household tap, filtered, jar, and tube-well water.',
    turnaround: '48–72 hours',
    priceBdt: 1850,
    sampleRequirement: '500 mL sterile collection bottle',
    parameters: [
      'Total Coliforms & E. coli (CFU/100 mL)',
      'Arsenic (As) & Iron (Fe) trace levels',
      'pH, Total Dissolved Solids (TDS) & Turbidity',
      'Residual chlorine & hardness profile',
    ],
    methodologyNote:
      'Performed at a qualified partner laboratory using membrane filtration and atomic/spectrometric reference methods.',
  },
  {
    id: 'contamination-testing',
    code: 'FSB-LAB-04',
    title: 'Food Contamination Testing',
    category: 'confirmatory',
    categoryLabel: 'Confirmatory Laboratory Testing',
    shortDesc:
      'Confirmatory pathogen, mycotoxin, and heavy-metal trace analysis for cooked meals, grains, fish, and produce.',
    turnaround: '72–96 hours',
    priceBdt: 3200,
    sampleRequirement: '250 g chilled sterile sample bag',
    parameters: [
      'Salmonella spp. & Staphylococcus aureus',
      'Total Plate Count & Yeast/Mold',
      'Lead (Pb) & Cadmium (Cd) trace screen',
      'Aflatoxin B1/Total (grains & nuts)',
    ],
    methodologyNote:
      'Full chain-of-custody laboratory culture and instrumental quantification conducted by partner analytical facilities.',
  },
  {
    id: 'general-assessment',
    code: 'FSB-HYB-05',
    title: 'General Food Quality Assessment',
    category: 'hybrid',
    categoryLabel: 'Combined Screening & Lab Panel',
    shortDesc:
      'Comprehensive multi-parameter quality evaluation designed for restaurants, packaged foods, and bulk grocery lots.',
    turnaround: '48–72 hours',
    priceBdt: 2450,
    sampleRequirement: '300 g original or sealed lot',
    parameters: [
      'Peroxide value & oil rancidity index',
      'Preservative & artificial sweetener screen',
      'Basic microbial hygiene indicator',
      'Moisture, ash & labeling alignment review',
    ],
    methodologyNote:
      'Combines rapid triage indicators with confirmatory partner laboratory quantification for commercial QA decisions.',
  },
];

export const DEMO_LAB_REPORTS: DigitalLabReport[] = [
  {
    sampleId: 'FSB-2026-0418',
    sampleType: 'Pasteurized Cow Milk (250 mL Sealed Pouch)',
    sampleSource: 'Household Sample · Dhanmondi Zone (Demo)',
    testingDate: '2026-11-24',
    serviceCategory: 'Rapid Screening + Partner Lab Check',
    verificationStatus: 'Partner Lab Verified (Demo Record)',
    partnerLabLabel: 'Partner Analytical Lab A — Dhaka Network (Prototype)',
    summaryNote:
      'All screened indicator parameters fell within illustrative reference ranges for this demo sample. No synthetic urea, starch, or detergent markers were observed.',
    overallStatus: 'Within Limit',
    testsPerformed: [
      {
        parameter: 'Milk Fat Content',
        method: 'Gerber / Lactometric Screen',
        result: '3.65',
        unit: '% w/v',
        referenceLimit: '≥ 3.50 %',
        status: 'Within Limit',
      },
      {
        parameter: 'Solids-Not-Fat (SNF)',
        method: 'Lactometric Calculation',
        result: '8.72',
        unit: '% w/v',
        referenceLimit: '≥ 8.50 %',
        status: 'Within Limit',
      },
      {
        parameter: 'Added Urea Indicator',
        method: 'DMAB Colorimetric Assay',
        result: 'Not Detected',
        unit: 'Qualitative',
        referenceLimit: 'Absent',
        status: 'Within Limit',
      },
      {
        parameter: 'Formalin / Detergent Marker',
        method: 'Enzymatic & Chromotropic Screen',
        result: 'Not Detected',
        unit: 'Qualitative',
        referenceLimit: 'Absent',
        status: 'Within Limit',
      },
      {
        parameter: 'Acidity (as Lactic Acid)',
        method: 'Titrimetric Assay',
        result: '0.14',
        unit: '%',
        referenceLimit: '0.12 – 0.16 %',
        status: 'Within Limit',
      },
    ],
    custodyTrail: [
      {
        step: 'Order Logged & Barcode Assigned',
        timestamp: '2026-11-23 09:15 BDT',
        location: 'FoodSafe BD Portal',
        completed: true,
      },
      {
        step: 'Sealed Cold-Chain Sample Pickup',
        timestamp: '2026-11-23 11:40 BDT',
        location: 'Dhanmondi Road 27',
        completed: true,
      },
      {
        step: 'Partner Laboratory Intake & Assay',
        timestamp: '2026-11-23 14:20 BDT',
        location: 'Partner Lab A (Demo)',
        completed: true,
      },
      {
        step: 'Digital Report Published',
        timestamp: '2026-11-24 10:05 BDT',
        location: 'Customer Dashboard',
        completed: true,
      },
    ],
  },
  {
    sampleId: 'FSB-2026-0421',
    sampleType: 'Loose Ground Turmeric Powder (100 g)',
    sampleSource: 'Retail Market Sample · Mirpur Zone (Demo)',
    testingDate: '2026-11-25',
    serviceCategory: 'Rapid Screening Service',
    verificationStatus: 'Screening Flagged — Confirmatory Lab Recommended (Demo)',
    partnerLabLabel: 'FoodSafe Screening Unit + Partner Lab B (Prototype)',
    summaryNote:
      'DEMO DATA: Screening assay indicated non-permitted yellow dye response and elevated acid-insoluble ash. Confirmatory HPLC/ICP-MS testing is advised before regulatory action.',
    overallStatus: 'Flagged',
    testsPerformed: [
      {
        parameter: 'Metanil Yellow Dye Screen',
        method: 'Acid-Solvent Partition Assay',
        result: 'Positive Signal',
        unit: 'Qualitative',
        referenceLimit: 'Must Be Absent',
        status: 'Flagged',
      },
      {
        parameter: 'Added Starch Filler',
        method: 'Iodine Microscopy Screen',
        result: 'Trace Detected',
        unit: 'Qualitative',
        referenceLimit: 'Absent',
        status: 'Elevated',
      },
      {
        parameter: 'Acid-Insoluble Ash',
        method: 'Gravimetric Lab Assay',
        result: '2.40',
        unit: '% w/w',
        referenceLimit: '≤ 1.50 %',
        status: 'Flagged',
      },
      {
        parameter: 'Moisture Content',
        method: 'Loss on Drying (105°C)',
        result: '9.80',
        unit: '%',
        referenceLimit: '≤ 12.0 %',
        status: 'Within Limit',
      },
    ],
    custodyTrail: [
      {
        step: 'Sample Dropped Off at Hub',
        timestamp: '2026-11-24 13:10 BDT',
        location: 'Mirpur-10 Hub (Demo)',
        completed: true,
      },
      {
        step: 'Tamper Seal Verified',
        timestamp: '2026-11-24 15:00 BDT',
        location: 'Logistics Transit',
        completed: true,
      },
      {
        step: 'Screening Assay Completed',
        timestamp: '2026-11-25 09:45 BDT',
        location: 'Partner Lab B (Demo)',
        completed: true,
      },
      {
        step: 'Digital Advisory Issued',
        timestamp: '2026-11-25 11:30 BDT',
        location: 'FoodSafe BD Portal',
        completed: true,
      },
    ],
  },
  {
    sampleId: 'FSB-2026-0429',
    sampleType: 'Commercial Jar Drinking Water (500 mL)',
    sampleSource: 'Restaurant Kitchen · Banani Zone (Demo)',
    testingDate: '2026-11-26',
    serviceCategory: 'Confirmatory Laboratory Testing',
    verificationStatus: 'Partner Lab Verified (Demo Record)',
    partnerLabLabel: 'Partner Analytical Lab C — Microbiology Unit (Prototype)',
    summaryNote:
      'DEMO DATA: Heavy-metal arsenic and pH met illustrative drinking water limits, while total coliform count was slightly elevated—indicating jar sanitization review is needed.',
    overallStatus: 'Elevated',
    testsPerformed: [
      {
        parameter: 'pH at 25°C',
        method: 'Electrometric pH Meter',
        result: '7.18',
        unit: 'pH units',
        referenceLimit: '6.50 – 8.50',
        status: 'Within Limit',
      },
      {
        parameter: 'Total Dissolved Solids (TDS)',
        method: 'Gravimetric / Conductivity',
        result: '142',
        unit: 'mg/L',
        referenceLimit: '≤ 500 mg/L',
        status: 'Within Limit',
      },
      {
        parameter: 'Arsenic (As)',
        method: 'AAS / Hydride Generation',
        result: '< 0.005',
        unit: 'mg/L',
        referenceLimit: '≤ 0.05 mg/L (BD)',
        status: 'Within Limit',
      },
      {
        parameter: 'Total Coliform Count',
        method: 'Membrane Filtration',
        result: '4',
        unit: 'CFU/100 mL',
        referenceLimit: '0 CFU/100 mL',
        status: 'Elevated',
      },
      {
        parameter: 'Escherichia coli',
        method: 'Membrane Filtration (Chromogenic)',
        result: '0',
        unit: 'CFU/100 mL',
        referenceLimit: '0 CFU/100 mL',
        status: 'Within Limit',
      },
    ],
    custodyTrail: [
      {
        step: 'Sterile Bottle Dispatched & Collected',
        timestamp: '2026-11-24 08:30 BDT',
        location: 'Banani Road 11',
        completed: true,
      },
      {
        step: 'Chilled Microbiology Intake (< 4h)',
        timestamp: '2026-11-24 11:15 BDT',
        location: 'Partner Lab C (Demo)',
        completed: true,
      },
      {
        step: '48h Incubation & Plate Enumeration',
        timestamp: '2026-11-26 11:20 BDT',
        location: 'Partner Lab C (Demo)',
        completed: true,
      },
      {
        step: 'Verified Digital Report Uploaded',
        timestamp: '2026-11-26 15:10 BDT',
        location: 'Business Dashboard',
        completed: true,
      },
    ],
  },
];

export const AWARENESS_ARTICLES: AwarenessArticle[] = [
  {
    id: 'identify-adulteration',
    category: 'Adulteration Science',
    title: 'How to Identify Possible Food Adulteration—And Why Lab Verification Matters',
    readTime: '4 min read',
    summary:
      'Visual cues such as unnatural spice brightness, chalky milk sediment, or rancid oil odor can signal risk, yet modern chemical and microbial contaminants are invisible to the naked eye.',
    keyPoints: [
      'Unusually neon or fluorescent-looking turmeric or chili powder can sometimes indicate synthetic azo dyes, though natural varieties also vary in hue.',
      'Floating froth, soapy feel, or bitter aftertaste in milk may warrant further screening, but urea, formalin, and bacterial loads require chemical or microbiological assays.',
      'Grains or nuts showing visible clumping or musty odor carry higher aflatoxin risk under humid monsoon storage.',
    ],
    scientificCaveat:
      'Important Scientific Note: Visual inspection or common home-based kitchen tricks cannot reliably detect all forms of adulteration, heavy metals, pesticide residues, or pathogens. Only validated screening and laboratory testing can confirm food safety.',
  },
  {
    id: 'why-testing-matters',
    category: 'Why Testing Matters',
    title: 'The Hidden Cost of Unverified Supply Chains in Urban Bangladesh',
    readTime: '5 min read',
    summary:
      'Low-dose cumulative exposure to industrial dyes, arsenic, and microbial contamination impacts child nutrition, gut health, and restaurant brand trust.',
    keyPoints: [
      'Routine batch screening helps restaurants catch contaminated water jars or adulterated bulk spices before meals reach diners.',
      'Households gain objective evidence rather than relying on rumors or brand packaging alone.',
      'Transparent digital testing records enable ethical local suppliers to differentiate safe produce in competitive markets.',
    ],
  },
  {
    id: 'storage-hygiene',
    category: 'Storage & Hygiene',
    title: 'Practical Cold-Chain & Dry-Goods Storage Standards for Home & Kitchens',
    readTime: '4 min read',
    summary:
      'Even uncontaminated food deteriorates rapidly in humid climates without disciplined temperature control, moisture barriers, and cross-contamination separation.',
    keyPoints: [
      'Keep raw milk and cooked proteins below 4°C and avoid repeated freeze-thaw cycles.',
      'Store ground spices in airtight, opaque glass or food-grade containers away from stove steam to limit mold growth.',
      'Sanitize commercial drinking water dispensers weekly to prevent biofilm coliform buildup even when source water is clean.',
    ],
  },
  {
    id: 'screening-vs-lab',
    category: 'Consumer Guide',
    title: 'Rapid Screening vs. Confirmatory Laboratory Testing: Choosing the Right Assay',
    readTime: '3 min read',
    summary:
      'Understanding when a quick 12-hour enzymatic or colorimetric screen is sufficient versus when quantitative partner lab analysis is necessary.',
    keyPoints: [
      'Rapid Screening is ideal for affordable routine checks on milk solids, synthetic spice dyes, and basic adulterant markers.',
      'Confirmatory Lab Testing provides precise quantitative measurements (e.g., CFU/100 mL, mg/kg) required for water microbiology, heavy metals, and commercial compliance.',
      'FoodSafe BD routes flagged screening results directly into optional confirmatory testing workflows.',
    ],
  },
];

export const INITIAL_CUSTOMER_SAMPLES: CustomerSampleRecord[] = [
  {
    sampleId: 'FSB-2026-0418',
    serviceId: 'milk-screening',
    serviceName: 'Milk Quality Screening',
    sampleType: 'Pasteurized Cow Milk (250 mL)',
    collectionMethod: 'Doorstep Cold-Chain Pickup',
    zone: 'Dhanmondi, Dhaka',
    bookedDate: '2026-11-23',
    stageIndex: 3,
    statusLabel: 'Report Ready',
    overallResult: 'Within Limit',
    amountBdt: 650,
    paymentMethod: 'bKash (Demo)',
    transactionId: 'TXN-BK-884120',
    reportData: DEMO_LAB_REPORTS[0],
  },
  {
    sampleId: 'FSB-2026-0421',
    serviceId: 'spice-screening',
    serviceName: 'Spice Adulteration Screening',
    sampleType: 'Loose Ground Turmeric (100 g)',
    collectionMethod: 'Collection Hub Drop-off',
    zone: 'Mirpur-10, Dhaka',
    bookedDate: '2026-11-24',
    stageIndex: 3,
    statusLabel: 'Report Ready',
    overallResult: 'Flagged',
    amountBdt: 750,
    paymentMethod: 'Nagad (Demo)',
    transactionId: 'TXN-NG-552091',
    reportData: DEMO_LAB_REPORTS[1],
  },
  {
    sampleId: 'FSB-2026-0435',
    serviceId: 'water-testing',
    serviceName: 'Drinking Water Quality Testing',
    sampleType: 'Kitchen Filter Water (500 mL)',
    collectionMethod: 'Doorstep Cold-Chain Pickup',
    zone: 'Uttara Sector 7, Dhaka',
    bookedDate: '2026-11-27',
    stageIndex: 2,
    statusLabel: 'In Partner Lab',
    amountBdt: 1850,
    paymentMethod: 'Card (Demo)',
    transactionId: 'TXN-CD-910443',
  },
];

export const BUSINESS_PACKAGES: BusinessPackage[] = [
  {
    id: 'cafe-starter',
    name: 'Cafe & Bakery Starter',
    audience: 'For single-outlet cafes & cloud kitchens',
    monthlyPriceBdt: 4500,
    includedScreenings: 4,
    includedConfirmatory: 1,
    turnaroundTarget: '24–48h Priority',
    features: [
      '4 rapid milk/spice/oil screening tests per month',
      '1 monthly drinking water microbiology test',
      'Doorstep cold-chain pickup included (Dhaka)',
      'Digital report vault for internal QA',
    ],
  },
  {
    id: 'restaurant-standard',
    name: 'Restaurant & Catering Standard',
    audience: 'For multi-shift restaurants & institutional kitchens',
    monthlyPriceBdt: 11000,
    includedScreenings: 8,
    includedConfirmatory: 3,
    turnaroundTarget: '12–48h Priority',
    features: [
      '8 monthly rapid ingredient screening checks',
      '3 confirmatory water or pathogen panels per month',
      'Multi-branch sample tracking & hygiene checklist',
      'Quarterly food safety SOP consultation call',
    ],
  },
  {
    id: 'manufacturer-pro',
    name: 'Manufacturer & Supplier Pro',
    audience: 'For packaged food brands, groceries & bulk suppliers',
    monthlyPriceBdt: 26000,
    includedScreenings: 16,
    includedConfirmatory: 8,
    turnaroundTarget: 'Dedicated SLA',
    features: [
      '16 rapid raw-material screening assays monthly',
      '8 confirmatory contamination/nutritional panels',
      'Batch-level digital verification archive & QR export',
      'Dedicated food safety specialist consultation',
    ],
  },
];

export const INITIAL_BUSINESS_BATCHES: BusinessBatchRecord[] = [
  {
    batchId: 'DHK-LOT-901',
    sampleId: 'FSB-2026-0429',
    productName: 'Commercial Jar Drinking Water',
    supplierLot: 'AquaPure-J24',
    branch: 'Banani Flagship Kitchen',
    panelName: 'Drinking Water Quality Testing',
    submittedDate: '2026-11-24',
    status: 'Report Ready',
    result: 'Elevated',
    reportId: 'FSB-2026-0429',
  },
  {
    batchId: 'DHK-LOT-904',
    sampleId: 'FSB-2026-0432',
    productName: 'Bulk Mustard Oil (Cold-Pressed)',
    supplierLot: 'Pabna-Mill-18',
    branch: 'Gulshan Central Commissary',
    panelName: 'General Food Quality Assessment',
    submittedDate: '2026-11-25',
    status: 'Report Ready',
    result: 'Within Limit',
    reportId: 'FSB-2026-0418',
  },
  {
    batchId: 'DHK-LOT-909',
    sampleId: 'FSB-2026-0438',
    productName: 'Chili & Turmeric Spice Blend',
    supplierLot: 'Bogura-SP-07',
    branch: 'Dhanmondi Outlet',
    panelName: 'Spice Adulteration Screening',
    submittedDate: '2026-11-27',
    status: 'In Partner Lab',
  },
];

export const BUSINESS_MODEL_STREAMS = [
  {
    index: '01',
    title: 'Individual Food Testing Fees',
    audience: 'Households & Everyday Consumers',
    description:
      'Accessible pay-per-sample pricing for rapid screening (৳650–৳750) and confirmatory laboratory panels (৳1,850–৳3,200).',
  },
  {
    index: '02',
    title: 'Monthly Restaurant Testing Packages',
    audience: 'Restaurants, Cafes & Cloud Kitchens',
    description:
      'Predictable monthly subscription tiers combining routine ingredient screening, water microbiology, and doorstep sample logistics.',
  },
  {
    index: '03',
    title: 'Corporate Testing Partnerships',
    audience: 'Manufacturers, Grocers & Processors',
    description:
      'Volume batch-testing agreements supporting incoming raw material verification and finished-lot quality assurance.',
  },
  {
    index: '04',
    title: 'Food Safety Consultation',
    audience: 'Hospitality & SME Food Producers',
    description:
      'Structured advisory on cold-chain handling, kitchen hygiene protocols, corrective actions, and supplier onboarding standards.',
  },
  {
    index: '05',
    title: 'Premium Business Accounts',
    audience: 'Multi-Branch Brands & Suppliers',
    description:
      'Centralized digital report vaults, multi-outlet compliance analytics, and customer-facing transparency QR records.',
  },
];

export const FUTURE_ROADMAP = [
  {
    index: '01',
    title: 'Wider Laboratory Partnerships',
    detail:
      'Interconnecting university biotechnology departments and qualified regional laboratories across Bangladesh through a standardized digital dispatch layer.',
  },
  {
    index: '02',
    title: 'Advanced Analytical Testing',
    detail:
      'Expanding access to LC-MS/MS pesticide residue profiling, antibiotic residue detection in poultry/aquaculture, and rapid biosensor strips.',
  },
  {
    index: '03',
    title: 'Food Traceability Solutions',
    detail:
      'Linking farm-gate harvest lots, millers, and cold-storage handlers to verifiable batch identifiers so buyers can trace origin and test history.',
  },
  {
    index: '04',
    title: 'Digital Food Safety Records',
    detail:
      'Longitudinal digital safety ledgers enabling restaurants, grocery retailers, and food brands to share transparent compliance history with consumers.',
  },
  {
    index: '05',
    title: 'Expansion Across Bangladesh',
    detail:
      'Scaling sample collection hubs and mobile cold-chain pickups from Dhaka to Chattogram, Sylhet, Rajshahi, Khulna, and district agricultural centers.',
  },
];
