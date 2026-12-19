export const brands: Record<string, string> = {
  hdfc: 'HDFC Bank',
  icici: 'ICICI Bank',
  axis: 'Axis Bank',
  sbi: 'State Bank of India',
  kotak: 'Kotak Mahindra Bank',
  indusind: 'IndusInd Bank',
  hsbc: 'HSBC India',
  idfc: 'IDFC FIRST Bank',
  yes: 'YES BANK',
  federal: 'Federal Bank',
  sbicard: 'SBI Card',
  ergo: 'HDFC ERGO',
  lombard: 'ICICI Lombard',
  tataaig: 'Tata AIG',
  star: 'Star Health',
  care: 'Care Health',
  hdfclife: 'HDFC Life',
  sbilife: 'SBI Life',
  icicipru: 'ICICI Life',
  finance: 'Cedar Finance',
};
export const loans = ['personal', 'housing', 'business', 'car'];
export const insurance = ['health', 'term', 'auto', 'bike', 'life', 'motor', 'opd', 'cyber'];
export const categories: Record<string, string> = {
  personal: 'Personal Loan',
  cards: 'Credit Cards',
  housing: 'Home Loan',
  health: 'Health Insurance',
  business: 'Business Loan',
  car: 'Car Loan',
  term: 'Term Insurance',
  score: 'Credit Score',
  auto: 'Car Insurance',
  bike: 'Bike Insurance',
  life: 'Life Protection',
  motor: 'Motor Protect',
  opd: 'OPD Plans',
  cyber: 'Cyber Insurance',
};
export const label = (c: string) => categories[c] ?? c;
export const slug = (c: string) => (c === 'score' ? 'score' : 'products/' + c);
export const topics = [
  'Cashback',
  'Travel',
  'Shopping',
  'Rewards',
  'Fuel',
  'Lifestyle',
  'Premium',
  'Lifetime free',
  'Co-branded',
  'Lounge access',
];
export const currency = (v: number) => '₹' + Math.round(v).toLocaleString('en-IN');
export const compact = (v: number) =>
  v >= 1e7
    ? '₹' + +(v / 1e7).toFixed(2) + ' Cr'
    : v >= 1e5
      ? '₹' + +(v / 1e5).toFixed(2) + ' L'
      : currency(v);
export function emi(p: number, rate: number, n: number) {
  const r = rate / 1200;
  return r ? (p * r) / (1 - (1 + r) ** -n) : p / n;
}
export function loanLimit(income: number, existing: number, rate: number, n: number) {
  return Math.max(0, income * 0.45 - existing) / emi(1, rate, n);
}
export type Product = {
  id: string;
  cat: string;
  brand: string;
  name: string;
  feature: string;
  rate: number;
  fee: number;
  limit: number;
  months: number;
  extra: string;
  tags: string[];
  join: number;
  rewards: number;
  lounge: number;
  cap: number;
};
export const products: Product[] = [];
function insert(
  cat: string,
  brand: string,
  name: string,
  feature: string,
  rate: number,
  fee: number,
  limit: number,
  months: number,
  extra: string,
  tags: string[] = [],
  join = 0,
  rewards = 0,
  lounge = 0,
  cap = 0,
) {
  const id = cat + '-' + (products.filter((p) => p.cat === cat).length + 1);
  products.push({
    id,
    cat,
    brand,
    name,
    feature,
    rate,
    fee,
    limit,
    months,
    extra,
    tags,
    join,
    rewards,
    lounge,
    cap,
  });
}
export const base: Record<string, [number, number, number, number]> = {
  personal: [500000, 36, 50000, 5000000],
  housing: [4000000, 240, 500000, 50000000],
  business: [1500000, 48, 100000, 10000000],
  car: [800000, 60, 50000, 4000000],
};
const bankOrder = ['hdfc', 'icici', 'axis', 'sbi', 'idfc', 'kotak', 'finance'];
const loanProfiles: [string, number[], number[], number[], string[]][] = [
  [
    'personal',
    [10.5, 10.85, 11.25, 10.75, 11.5, 11, 12.5],
    [1, 1.25, 0.75, 1, 1.5, 0.5, 1],
    [72, 60, 72, 84, 60, 60, 48],
    [
      'Choose your EMI date',
      'Part-payment after 12 months',
      'Fixed monthly instalments',
      'Extended repayment term',
      'Two payment dates each month to choose from',
      'Reduced processing fee',
      'Short-term borrowing',
    ],
  ],
  [
    'housing',
    [8.35, 8.6, 8.45, 8.25, 8.75, 8.5, 9.25],
    [0.5, 0.4, 0.25, 0.35, 0.5, 0.6, 0.75],
    [360, 300, 360, 360, 240, 300, 240],
    [
      'Joint applications',
      'Part-payment option',
      'Reduced processing fee',
      'Extended tenure',
      'Flexible payment dates',
      'Co-owner support',
      'Staged disbursement',
    ],
  ],
  [
    'business',
    [13, 14, 12.5, 12.75, 13.75, 14.25, 15],
    [1, 1.5, 2, 0.75, 1, 1.75, 1.5],
    [60, 48, 60, 72, 60, 48, 48],
    [
      'Working capital',
      'Equipment purchase',
      'Seasonal inventory',
      'Business expansion',
      'Supplier payments',
      'Office renovation',
      'Inventory finance',
    ],
  ],
  [
    'car',
    [9.1, 9.25, 9.4, 8.95, 9.65, 9.5, 10.5],
    [0.5, 0.7, 0.4, 0.5, 1, 0.75, 1],
    [84, 72, 84, 84, 60, 84, 72],
    [
      'Flexible down payment',
      'Dealer payment',
      'Reduced processing fee',
      'Longer repayment term',
      'Flexible instalments',
      'Fixed monthly payment',
      'Choice of payment dates',
    ],
  ],
];
export const purposes: Record<string, string[]> = {
  personal: ['Personal expenses', 'Travel', 'Wedding', 'Medical expenses', 'Debt consolidation'],
  housing: ['Home purchase', 'Construction', 'Improvement', 'Extension', 'Balance transfer', 'Top-up'],
  business: ['Working capital', 'Equipment', 'Expansion'],
  car: ['New car', 'Used car', 'Balance transfer'],
};
loanProfiles.forEach(([cat, rates, fees, terms, features]) =>
  bankOrder.forEach((b, i) => {
    insert(
      cat,
      b,
      label(cat),
      features[i],
      rates[i],
      fees[i],
      Math.round(base[cat][3] * [1, 0.8, 0.6, 0.9, 0.7, 0.5, 0.4][i]),
      terms[i],
      b === 'finance' ? 'NBFC' : 'Bank',
    );
  }),
);
type Card = [string, string, string, string, number, number, number, number, number, number];
const cards: Card[] = [
  ['hdfc', 'Everyday Blue', 'Cashback,Shopping', 'Online shopping', 5, 500, 500, 2, 0, 750],
  ['sbicard', 'Voyage', 'Travel,Premium', 'Flights and hotels', 2, 1499, 999, 5, 6, 1200],
  ['axis', 'Aura', 'Lifetime free,Rewards,Lifestyle', 'Dining and entertainment', 1, 0, 0, 3, 0, 350],
  ['icici', 'Coral Sky', 'Cashback,Lifestyle', 'Food delivery', 4, 499, 0, 2, 2, 600],
  ['idfc', 'First Miles', 'Travel,Rewards', 'Travel bookings', 2, 999, 999, 4, 4, 950],
  ['yes', 'POP Select', 'Shopping,Co-branded,Rewards', 'Online marketplaces', 3, 399, 0, 3, 0, 500],
  ['axis', 'LIC Essentials', 'Co-branded,Rewards', 'Insurance payments', 1, 0, 0, 2, 0, 500],
  ['indusind', 'Drive Plus', 'Fuel,Cashback', 'Fuel purchases', 4, 299, 299, 1, 0, 350],
  ['kotak', 'Weekend', 'Shopping,Lifestyle', 'Weekend shopping', 2, 499, 299, 4, 0, 700],
  ['hsbc', 'City Signature', 'Premium,Travel,Lifestyle', 'International travel', 2, 2499, 1999, 6, 8, 2000],
  ['federal', 'Free Spirit', 'Lifetime free,Rewards', 'Everyday spending', 1, 0, 0, 2, 0, 300],
  ['yes', 'Kiwi UPI', 'Co-branded,Cashback', 'Eligible UPI payments', 3, 0, 0, 1, 0, 500],
  ['hdfc', 'Skyline', 'Premium,Travel', 'Airport shopping', 2, 2999, 2999, 5, 10, 1500],
  ['sbicard', 'Fuel One', 'Fuel,Rewards', 'Petrol and diesel', 2, 499, 499, 4, 0, 600],
  ['icici', 'Urban Lite', 'Lifetime free,Shopping', 'Groceries', 1, 0, 0, 2, 0, 250],
  ['axis', 'Night Out', 'Lifestyle,Rewards', 'Movies and concerts', 2, 750, 500, 3, 2, 650],
];
cards.forEach(([b, n, t, f, r, a, j, pts, l, cap]) => {
  const tags = new Set(t.split(','));
  if (l) tags.add('Lounge access');
  if (!a && !j) tags.add('Lifetime free');
  insert(
    'cards',
    b,
    n,
    f,
    r,
    a,
    a > 1200 ? 75000 : a ? 35000 : 20000,
    12,
    t.split(',')[0],
    Array.from(tags),
    j,
    pts,
    l,
    cap,
  );
});
export const covers: Record<
  string,
  {
    brands: string[];
    names: string[];
    features: string[];
    limit: number;
    fees: number[];
    addon: string;
    exclusion: string;
    claim: string;
  }
> = {
  health: {
    brands: ['star', 'care', 'ergo', 'lombard'],
    names: ['Health Plus', 'Family Shield', 'Care Select', 'Health Prime'],
    features: [
      'Inpatient and daycare treatment',
      'Shared family cover',
      'Cashless hospital care',
      'Hospital and recovery costs',
    ],
    limit: 1000000,
    fees: [8450, 9390, 10200, 11250],
    addon: 'Maternity or critical illness cover',
    exclusion: 'Cosmetic treatment and waiting periods',
    claim: 'Hospital bills and discharge summary',
  },
  term: {
    brands: ['hdfclife', 'sbilife', 'icicipru'],
    names: ['Pure Term', 'Term Plus', 'Secure Term'],
    features: ['Fixed life cover', 'Premium waiver option', 'Return of premium option'],
    limit: 10000000,
    fees: [8900, 10200, 14900],
    addon: 'Accidental death or critical illness rider',
    exclusion: 'Events outside the term',
    claim: 'Nominee and benefit documents',
  },
  auto: {
    brands: ['lombard', 'ergo', 'tataaig'],
    names: ['Drive Select', 'Road Cover', 'City Drive'],
    features: ['Comprehensive cover', 'Own damage and liability', 'Cashless garage repairs'],
    limit: 700000,
    fees: [8600, 9250, 9890],
    addon: 'Zero depreciation or personal accident',
    exclusion: 'Wear and tear and mechanical failure',
    claim: 'Photos, registration and repair estimate',
  },
  bike: {
    brands: ['tataaig', 'lombard', 'ergo'],
    names: ['Ride Easy', 'Bike Plus', 'Ride Protect'],
    features: ['Bike and scooter cover', 'Personal accident option', 'EV battery option'],
    limit: 100000,
    fees: [1450, 1660, 1900],
    addon: 'Theft or EV battery cover',
    exclusion: 'Wear and tear',
    claim: 'Registration and incident report',
  },
  life: {
    brands: ['sbilife', 'icicipru', 'hdfclife'],
    names: ['Family Income', 'Life Guard', 'Life Plus'],
    features: ['Monthly family payments', 'Lump sum protection', 'Flexible payout schedule'],
    limit: 5000000,
    fees: [7850, 9020, 10300],
    addon: 'Premium waiver',
    exclusion: 'Lapsed cover',
    claim: 'Nominee and benefit documents',
  },
  motor: {
    brands: ['ergo', 'tataaig', 'lombard'],
    names: ['Motor Assist', 'Road Help', 'Rescue Plus'],
    features: ['Roadside breakdown support', 'Emergency towing', 'Accident assistance'],
    limit: 25000,
    fees: [650, 800, 1080],
    addon: 'Emergency accommodation',
    exclusion: 'Routine repairs',
    claim: 'Vehicle location and service invoice',
  },
  opd: {
    brands: ['care', 'star', 'ergo'],
    names: ['Everyday OPD', 'Outpatient Plus', 'Clinic Care'],
    features: ['Doctor visits and diagnostics', 'Pharmacy benefits', 'Preventive check-ups'],
    limit: 30000,
    fees: [1990, 2300, 2890],
    addon: 'Dental consultations',
    exclusion: 'Inpatient expenses',
    claim: 'Prescription and consultation invoice',
  },
  cyber: {
    brands: ['ergo', 'lombard', 'tataaig'],
    names: ['Digital Shield', 'Identity Plus', 'Payment Guard'],
    features: ['Online fraud and phishing', 'Identity theft and data breaches', 'Digital payment fraud'],
    limit: 500000,
    fees: [1250, 1500, 1670],
    addon: 'Device recovery support',
    exclusion: 'Prior incidents and business losses',
    claim: 'Incident report and transaction record',
  },
};
insurance.forEach((c) => {
  let v = covers[c];
  v.brands.forEach((b, i) =>
    insert(
      c,
      b,
      v.names[i],
      v.features[i],
      0,
      v.fees[i],
      v.limit,
      ['life', 'term'].includes(c) ? [240, 300, 360][i] : 12,
      v.addon,
    ),
  );
});
export const byId = (id: string) => products.find((p) => p.id === id);
export const listed = (cat: string) => products.filter((p) => p.cat === cat);
export function fields(p: Product, amount = base[p.cat]?.[0], n = base[p.cat]?.[1]) {
  const c = p.cat;
  if (loans.includes(c))
    return {
      'Monthly EMI': currency(emi(amount, p.rate, n)),
      'Annual interest': p.rate + '%',
      'Loan amount': currency(amount),
      Tenure: n + ' months',
      'Processing fee': p.fee + '% (' + currency((amount * p.fee) / 100) + ')',
      'Total interest': currency(emi(amount, p.rate, n) * n - amount),
      'Total repayment': currency(emi(amount, p.rate, n) * n),
      'Available range': compact(base[c][2]) + ' to ' + compact(p.limit),
      'Maximum tenure': p.months + ' months',
      Feature: p.feature,
    };
  if (c === 'cards')
    return {
      'Annual fee': currency(p.fee),
      'Joining fee': currency(p.join),
      Cashback: p.rate + '% on ' + p.feature.toLowerCase(),
      'Monthly limit': currency(p.cap),
      Rewards: p.rewards + ' points per ₹100',
      'Lounge access': p.lounge ? p.lounge + ' visits per year' : 'None',
      'Welcome benefit': p.join ? currency(p.join) + ' in vouchers' : '250 points',
      'Fuel waiver': p.tags.includes('Fuel') ? '1% up to ₹200/month' : 'None',
      Milestone: 'Earn ' + p.rewards * 500 + ' points on ₹2 lakh yearly spend',
      'Monthly income': currency(p.limit) + ' or more',
    };
  return {
    'Annual premium': currency(p.fee),
    'Cover amount': currency(p.limit),
    'Policy period': p.months / 12 + ' year' + (p.months === 12 ? '' : 's'),
    Included: p.feature,
    'Optional extras': p.extra,
    Exclusions: covers[c].exclusion,
    'Claim checklist': covers[c].claim,
  };
}
export const profiles = [
  {
    name: 'Aarav Mehta',
    score: 782,
    salary: 85000,
    city: 'New Delhi',
    interest: 'Cashback',
    history: [731, 742, 737, 756, 764, 782],
    onTime: 100,
    util: 18,
    age: '5 years',
    existing: 8000,
  },
  {
    name: 'Nisha Rao',
    score: 726,
    salary: 62000,
    city: 'Bengaluru',
    interest: 'Travel',
    history: [680, 687, 701, 724, 719, 726],
    onTime: 97,
    util: 32,
    age: '3 years',
    existing: 12500,
  },
  {
    name: 'Rohan Shah',
    score: 668,
    salary: 42000,
    city: 'Mumbai',
    interest: 'Lifetime free',
    history: [651, 647, 662, 660, 651, 668],
    onTime: 90,
    util: 59,
    age: '14 months',
    existing: 6000,
  },
];
export function matches(profile: number, interest: string) {
  const pr = profiles[profile],
    available = pr.salary * 0.45 - pr.existing;
  return [
    ...listed('cards')
      .filter((p) => p.limit <= pr.salary && p.tags.includes(interest))
      .slice(0, 2),
    ...listed('personal')
      .filter((p) => emi(500000, p.rate, 36) <= available)
      .sort((a, b) => a.rate - b.rate)
      .slice(0, 1),
    ...listed('health').slice(0, 1),
  ].slice(0, 3);
}
