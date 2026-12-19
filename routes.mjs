import { mkdirSync, writeFileSync } from 'node:fs';
import { products } from './src/catalog.ts';
export const routes = {
  'personal-loans': 'products/personal',
  'home-loans': 'products/housing',
  'car-loans': 'products/car',
  'business-loans': 'products/business',
  'credit-cards': 'products/cards',
  'credit-score': 'score',
  insurance: 'insurance',
};
for (const [p, t] of Object.entries(routes)) {
  if (!t.startsWith('products/')) continue;
  const cat = t.split('/')[1];
  routes[p + '/compare'] = 'compare/' + cat;
  routes[p + '/calculator'] = 'calculators/' + (cat === 'cards' ? 'cashback' : cat);
  for (const product of products.filter((x) => x.cat === cat)) {
    routes[p + '/details/' + product.id] = 'details/' + product.id;
    routes[p + '/bank/' + product.brand] = t + '/bank/' + product.brand;
  }
}
for (const [k, v] of Object.entries({
  car: 'auto',
  bike: 'bike',
  health: 'health',
  term: 'term',
  'life-protection': 'life',
  'motor-protect': 'motor',
  opd: 'opd',
  cyber: 'cyber',
}))
  routes['insurance/' + k] = 'products/' + v;
for (const [k, v] of Object.entries({
  'personal-loan': 'personal',
  'home-loan': 'housing',
  'car-loan': 'car',
  'business-loan': 'business',
  'credit-card-rewards': 'rewards',
  'health-insurance': 'health',
  'term-insurance': 'term',
  cashback: 'cashback',
  eligibility: 'eligibility',
  interest: 'interest',
  repayment: 'repayment',
}))
  routes['calculators/' + k] = 'calculators/' + v;
for (const page of [
  'loans',
  'login',
  'dashboard',
  'dashboard/enquiries',
  'dashboard/profile',
  'calculators',
  'compare',
  'about',
  'contact',
  'blog',
  'faq',
  'privacy-policy',
  'terms-and-conditions',
  'disclaimer',
])
  routes[page] = page;
routes['dashboard/saved-products'] = 'dashboard/saved';
for (const p of products) routes['details/' + p.id] = 'details/' + p.id;
for (const [from, to] of Object.entries(routes)) {
  mkdirSync('dist/' + from, { recursive: true });
  const target = '/#/' + to;
  writeFileSync(
    'dist/' + from + '/index.html',
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Vicky Singh Financial Services</title><script>location.replace(' +
      JSON.stringify(target) +
      ')</script><a href="' +
      target +
      '">Continue</a></html>',
  );
}
console.log('Static entry links:', Object.keys(routes).length);
