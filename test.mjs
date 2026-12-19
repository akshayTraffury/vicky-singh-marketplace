import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import {
  brands,
  products,
  base,
  byId,
  emi,
  listed,
  matches,
  profiles,
  fields,
  loanLimit,
} from './src/catalog.ts';
const logos = readdirSync('public/logos').map((n) => n.split('.')[0]);
assert.equal(products.length, 69);
assert.equal(new Set(products.map((p) => p.id)).size, 69);
for (const p of products) {
  assert.equal(byId(p.id), p);
  assert.ok(brands[p.brand]);
  assert.ok(logos.includes(p.brand) || p.brand === 'finance');
  const details = Object.values(fields(p)).join(' ');
  assert.ok(!/undefined|NaN|Infinity/.test(details));
  if (base[p.cat]) {
    assert.ok(base[p.cat][0] <= p.limit);
    assert.ok(base[p.cat][1] <= p.months);
  }
}
assert.equal(Math.round(emi(500000, 10.5, 36)), 16251);
assert.equal(emi(120000, 0, 12), 10000);
assert.ok(emi(4500000, 8.5, 240) > emi(4000000, 8.5, 240));
assert.equal(loanLimit(60000, 30000, 11, 24), 0);
assert.equal(loanLimit(80000, 10000, 0, 24), 624000);
assert.equal(listed('cards').filter((p) => p.tags.includes('Cashback')).length, 4);
assert.equal(
  listed('cards')
    .filter((p) => p.tags.includes('Lifetime free'))
    .every((p) => p.join === 0 && p.fee === 0),
  true,
);
profiles.forEach((pr, i) => {
  const picks = matches(i, pr.interest);
  assert.ok(picks.find((p) => p.cat === 'cards'));
  assert.ok(picks.every((p) => p.cat !== 'cards' || (p.limit <= pr.salary && p.tags.includes(pr.interest))));
  assert.equal(pr.history.at(-1), pr.score);
});
console.log('All product, asset, recommendation and arithmetic checks passed.');
