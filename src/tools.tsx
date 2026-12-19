import React, { useState } from 'react';
import { base, currency, emi, loanLimit, label } from './catalog';
import { Link, Title, Select, Tabs, group, DemoNote } from './common';
type Input = [string, number, number, number, number, string?];
export const tools: Record<string, string> = {
  personal: 'Personal loan EMI',
  housing: 'Home loan EMI',
  car: 'Car loan EMI',
  business: 'Business loan EMI',
  eligibility: 'Loan eligibility',
  interest: 'Loan interest',
  repayment: 'Loan repayment',
  health: 'Health cover',
  term: 'Term life cover',
  auto: 'Car insurance premium',
  bike: 'Bike insurance premium',
  rewards: 'Credit card rewards',
  cashback: 'Cashback',
  annual: 'Annual fee vs benefits',
};
const income: Input = ['Monthly income', 80000, 10000, 500000, 1000],
  rate: Input = ['Annual interest rate', 10.5, 0, 30, 0.05, '%'],
  months: Input = ['Tenure', 36, 6, 120, 1, 'months'],
  principal: Input = ['Loan amount', 500000, 10000, 10000000, 10000],
  spend: Input = ['Eligible monthly spend', 25000, 0, 300000, 500],
  annual: Input = ['Annual fee', 999, 0, 20000, 1],
  cash: Input = ['Cashback rate', 5, 0, 20, 0.5, '%'],
  cap: Input = ['Monthly cashback cap', 750, 0, 10000, 50];
function config(k: string): Input[] {
  if (base[k]) {
    const [p, n, min, max] = base[k],
      r = k === 'housing' ? 8.35 : k === 'car' ? 9.1 : k === 'business' ? 13 : 10.5;
    const item: Input[] = ['housing', 'car'].includes(k)
      ? [
          [k === 'housing' ? 'Property price' : 'Vehicle price', p * 1.25, min * 2, max, 10000],
          ['Down payment', p * 0.25, 0, max, 10000],
        ]
      : [['Loan amount', p, min, max, 10000]];
    return [
      ...item,
      ['Annual interest rate', r, 0, 30, 0.05, '%'],
      ['Tenure', n, 6, k === 'housing' ? 360 : k === 'car' ? 84 : 120, 1, 'months'],
    ];
  }
  const all: Record<string, Input[]> = {
    eligibility: [income, ['Existing monthly EMIs', 10000, 0, 200000, 1000], rate, months],
    interest: [principal, rate, months],
    repayment: [principal, rate, months, ['Extra monthly payment', 3000, 0, 50000, 500]],
    health: [
      ['Budget per person', 500000, 50000, 2500000, 50000],
      ['People covered', 3, 1, 8, 1, 'people'],
      ['Extra reserve', 100000, 0, 1500000, 10000],
    ],
    term: [
      ['Annual family expenses', 600000, 100000, 5000000, 50000],
      ['Years of support', 15, 1, 40, 1, 'years'],
      ['Outstanding debts', 2000000, 0, 20000000, 50000],
      ['Available savings', 1000000, 0, 20000000, 50000],
    ],
    rewards: [spend, ['Points per ₹100', 2, 1, 10, 1, 'pts'], ['Rupees per point', 0.5, 0.1, 2, 0.05]],
    cashback: [spend, cash, cap],
    annual: [spend, cash, cap, annual],
  };
  if (k === 'bike' || k === 'auto')
    return [
      ['Vehicle value', k === 'bike' ? 80000 : 700000, 10000, k === 'bike' ? 600000 : 4000000, 10000],
      ['Illustrative premium rate', 1.5, 0.25, 8, 0.05, '%'],
      ['Add-ons', 500, 0, 20000, 100],
    ];
  return all[k];
}
export function CalculatorBox({ initial = 'personal', compactMode = false }: any) {
  const [key, set] = useState(initial);
  return (
    <div className="box calculator">
      {compactMode && <Tabs items={group(['personal', 'housing', 'car'])} change={set} value={key} />}
      <Calc key={key} k={key} />
    </div>
  );
}
function Calc({ k }: { k: string }) {
  const inputs = config(k),
    [v, set] = useState<number[]>(inputs.map((i) => i[1]));
  const [a, b, c, d] = v;
  let name = '',
    result = 0,
    rows: [string, string][] = [],
    explain = '';
  if (k === 'eligibility') {
    name = 'Estimated loan amount';
    result = loanLimit(a, b, c, d);
    rows = [['Available for EMI', currency(Math.max(0, a * 0.45 - b))]];
    explain = 'This illustration budgets 45% of monthly income for total EMIs.';
  } else if (k === 'term' || k === 'health') {
    const term = k === 'term';
    name = 'Illustrative cover';
    result = term ? Math.max(0, a * b + c - d) : a * b + c;
    explain = term
      ? 'Expenses over the selected period plus debts, less savings. Inflation and investment returns are excluded.'
      : 'The per-person budget is multiplied by household size, then the reserve is added.';
  } else if (k === 'auto' || k === 'bike') {
    name = 'Sample yearly premium';
    result = (a * b) / 100 + c;
    rows = [
      ['Base premium', currency((a * b) / 100)],
      ['Add-ons', currency(c)],
    ];
    explain = 'Vehicle value multiplied by the selected rate, plus add-ons. This is a simplified example.';
  } else if (k === 'rewards') {
    name = 'Annual reward value';
    result = Math.floor(a / 100) * b * 12 * c;
    rows = [['Points per year', String(Math.floor(a / 100) * b * 12)]];
    explain = 'Only complete ₹100 spending blocks earn points in this example.';
  } else if (k === 'annual' || k === 'cashback') {
    const monthly = Math.min((a * b) / 100, c);
    name = k === 'annual' ? 'Net yearly benefit' : 'Monthly cashback';
    result = k === 'annual' ? monthly * 12 - d : monthly;
    rows = [
      ['Annual cashback', currency(monthly * 12)],
      ['Annual fee', currency(d || 0)],
    ];
    explain = 'The monthly cap applies before the annual fee is deducted.';
  } else {
    const coupled = k === 'housing' || k === 'car';
    const p = coupled ? a - b : a,
      r = coupled ? c : b,
      n = coupled ? d : c;
    const payment = emi(p, r, n),
      extra = k === 'repayment' ? d : 0;
    let outstanding = p,
      interest = 0,
      elapsed = 0;
    while (outstanding > 0.001 && elapsed < n) {
      const cost = (outstanding * r) / 1200;
      interest += cost;
      outstanding -= payment + extra - cost;
      elapsed++;
    }
    name = k === 'interest' ? 'Total interest' : 'Monthly EMI' + (extra ? ' + extra' : '');
    result = k === 'interest' ? interest : payment + extra;
    rows = [
      ['Principal', currency(p)],
      k === 'interest' ? ['Monthly EMI', currency(payment)] : ['Total interest', currency(interest)],
      ['Total repayment', currency(p + interest)],
    ];
    if (k === 'repayment')
      rows.push(
        ['Payoff period', elapsed + ' months'],
        ['Interest saved', currency(Math.max(0, payment * n - p - interest))],
      );
    explain = 'Monthly reducing balance at a fixed rate. Processing fees and taxes are excluded.';
  }
  return (
    <>
      <div className="calcBody">
        <div className="ranges">
          {inputs.map(([title, def, min, max, step, unit], i) => {
            if (i === 1 && (k === 'housing' || k === 'car')) max = a - 10000;
            return (
              <label key={title}>
                <span className="between">
                  {title}
                  <b>{unit ? v[i] + (unit === '%' ? '' : ' ') + unit : currency(v[i])}</b>
                </span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={v[i]}
                  onChange={(e) => {
                    const next = v.slice();
                    next[i] = Number(e.target.value);
                    if (['housing', 'car'].includes(k)) next[1] = Math.min(next[1], next[0] - 10000);
                    set(next);
                  }}
                />
              </label>
            );
          })}
        </div>
        <div className="calcRes" aria-live="polite">
          <small>{name}</small>
          <h2>
            {result < 0 ? '−' : ''}
            {currency(Math.abs(result))}
          </h2>
          {rows.map(([key, val]) => (
            <div key={key} className="row">
              <span>{key}</span>
              <b>{val}</b>
            </div>
          ))}
          <button className="textlink" onClick={() => set(inputs.map((i) => i[1]))}>
            Reset values
          </button>
        </div>
      </div>
      <p className="fine">{explain} Sample estimates only.</p>
    </>
  );
}
export function ToolsPage({ id }: any) {
  const k = tools[id] ? id : 'personal';
  return (
    <>
      <Title title="Financial calculators" desc="Change the sample values to see how the estimates work." />
      <div className="wrap space toolsPage">
        <aside>
          {Object.entries(tools).map(([id, t]) => (
            <Link key={id} className={id === k ? 'selected' : ''} to={'calculators/' + id}>
              {t}
            </Link>
          ))}
        </aside>
        <div className="stack">
          <div className="toolMobile">
            <Select
              label="Choose a calculator"
              options={tools}
              value={k}
              onChange={(id: string) => (location.hash = '/calculators/' + id)}
            />
          </div>
          <h2>{tools[k]} calculator</h2>
          <CalculatorBox key={k} initial={k} />
          <Link
            to={
              'products/' +
              (base[k] || ['health', 'term', 'auto', 'bike'].includes(k)
                ? k
                : ['annual', 'cashback', 'rewards'].includes(k)
                  ? 'cards'
                  : 'personal')
            }
            className="textlink"
          >
            Compare related products
          </Link>
        </div>
      </div>
    </>
  );
}
