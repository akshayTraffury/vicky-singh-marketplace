import React, { useState } from 'react';
import { ArrowDownUp, Check, Plus, X, SlidersHorizontal, Search, ChevronRight, Info } from 'lucide-react';
import {
  base,
  brands,
  byId,
  categories,
  compact,
  covers,
  currency,
  emi,
  fields,
  insurance,
  label,
  listed,
  loans,
  products,
  purposes,
  slug,
  topics,
  Product,
  profiles,
} from './catalog';
import {
  useApp,
  Offers,
  Offer,
  Link,
  Title,
  DemoNote,
  SectionTitle,
  Select,
  Logo,
  FAQ,
  CompareButton,
  BookmarkButton,
  CardFace,
  Art,
  go,
  group,
  Tabs,
} from './common';
const info: Record<string, string> = {
  personal: 'Compare EMIs and fees for travel, medical costs or other personal expenses.',
  housing: 'Explore purchase, construction, renovation and balance transfer options.',
  business: 'Compare funding for equipment, inventory or everyday business costs.',
  car: 'Compare financing for a new car, a used car or a balance transfer.',
  cards: 'Find cards by bank, fees and the benefits you use most.',
  health: 'Compare individual, family and senior health plans.',
  auto: 'Review car cover, add-ons and sample yearly premiums.',
  bike: 'Compare motorcycle, scooter and electric two-wheeler cover.',
  term: 'Compare life cover amounts, policy periods and optional riders.',
  life: 'Explore lump sum and regular income options for family protection.',
  motor: 'Compare roadside assistance, towing and breakdown services.',
  opd: 'Compare benefits for doctor visits, tests and pharmacy expenses.',
  cyber: 'Explore protection for online fraud and identity theft.',
};
const description = (c: string) =>
  loans.includes(c)
    ? 'Compare loan options'
    : c === 'cards'
      ? 'Explore credit cards'
      : 'Compare insurance plans';
const toolFor = (c: string) =>
  loans.includes(c) || ['health', 'auto', 'bike', 'term'].includes(c)
    ? c
    : c === 'cards'
      ? 'cashback'
      : c === 'life'
        ? 'term'
        : null;
function ProfileForm({ cat, submit }: any) {
  const { s } = useApp(),
    pr = profiles[s.profile],
    loan = loans.includes(cat),
    car = ['auto', 'bike'].includes(cat),
    home = cat === 'housing',
    coupled = home || cat === 'car';
  const [values, patch] = useState<Record<string, string>>({});
  function option(name: string, options: any) {
    return (
      <Select
        key={name}
        label={name}
        options={options}
        value={values[name] ?? (Array.isArray(options) ? options[0] : Object.keys(options)[0])}
        onChange={(v: string) => patch({ ...values, [name]: v })}
      />
    );
  }
  const field = (name: string, defaultValue: string) => (
    <label className="field">
      {name}
      <input value={defaultValue} readOnly />
    </label>
  );
  return (
    <form
      className="profileForm"
      onSubmit={(e) => {
        e.preventDefault();
        submit(
          Object.entries(values)
            .map(([k, v]) => k + ' · ' + v)
            .join('  /  ') || 'Default sample profile selected',
        );
      }}
    >
      <h3>Sample details</h3>
      <div className="formGrid">
        {loan && (
          <>
            {option('Loan purpose', purposes[cat])}
            {option('Employment', ['Salaried', 'Self-employed', 'Business owner'])}
            {option('Monthly income', [currency(pr.salary), '₹50,000', '₹1,00,000', '₹1,50,000'])}
            {option('Organisation', ['Private company', 'Public sector', 'Partnership', 'Proprietorship'])}
            {option('Current EMIs', [currency(pr.existing), '₹0', '₹10,000', '₹25,000'])}
            {option('Score range', ['750–900', '700–749', 'Below 700', 'Unknown'])}
          </>
        )}
        {car ? (
          <>
            {field('Sample registration', 'DL 00 XX 0000')}
            {option(
              'Make and model',
              cat === 'auto'
                ? ['Maruti Swift', 'Hyundai i20', 'Tata Nexon']
                : ['Honda Activa', 'Hero Splendor', 'Ather 450X'],
            )}
            {option('Manufacturing year', ['2026', '2025', '2024', '2023', '2022'])}
            {option('Cover type', ['Comprehensive', 'Third party', 'Own damage'])}
          </>
        ) : (
          !loan && (
            <>
              {option('Age group', ['25–34', '35–44', '45–54', '55–64', '65+'])}
              {option('People covered', ['1', '2', '3', '4', '5'])}
              {option('Cover required', [compact(covers[cat].limit), compact(covers[cat].limit * 2)])}
            </>
          )
        )}
        {option('City', [pr.city, 'Pune', 'Kolkata', 'Chennai', 'Hyderabad'])}
        {!loan && option('Existing coverage', ['No cover', 'Active', 'Expired'])}
      </div>
      <p className="fine">These details stay in the preview. The sample pricing is fixed.</p>
      <button className="btn outline">Use sample details</button>
    </form>
  );
}
function faqFor(c: string) {
  return loans.includes(c)
    ? [
        [
          'What affects the EMI?',
          'The amount, annual interest rate and number of instalments determine the displayed EMI. Upfront fees are shown separately.',
        ],
        [
          'What documents appear in the preview?',
          'A sample identity record, income proof, bank statements' +
            (c === 'housing'
              ? ' and property records'
              : c === 'car'
                ? ' and a vehicle invoice'
                : c === 'business'
                  ? ' and business accounts'
                  : '') +
            '. No upload is needed.',
        ],
        [
          'How does the demo check eligibility?',
          'The catalogue filters by amount and tenure. Use the eligibility tool for a separate income-based illustration. No lender decision is made.',
        ],
        ...(c === 'housing'
          ? [
              [
                'Are tax benefits included?',
                'No tax deductions are included. The demo shows principal and interest separately.',
              ],
            ]
          : []),
      ]
    : c === 'cards'
      ? [
          [
            'What is the difference between joining and annual fees?',
            'The joining fee is shown once, while the annual fee is a recurring cost in these examples.',
          ],
          [
            'How can I compare benefits?',
            'Select Compare on two or three cards to review fees, cashback limits, lounge access and rewards together.',
          ],
          [
            'Can I apply here?',
            'You can preview an application with a fictional profile. No information goes to a bank.',
          ],
        ]
      : [
          [
            'What is included?',
            'Open a plan to review the example benefits, optional extras and exclusions.',
          ],
          ['What does the claims preview require?', covers[c].claim + '. This demo takes no uploads.'],
          [
            'Can I purchase a policy?',
            'The numbers are sample premiums. There is no policy purchase, renewal or claim submission.',
          ],
        ];
}
export function Market({ cat, filter, tag }: any) {
  const { s, update } = useApp(),
    loan = loans.includes(cat),
    card = cat === 'cards',
    coupled = cat === 'housing' || cat === 'car';
  const [brand, setBrand] = useState(filter === 'bank' ? tag : ''),
    [benefit, setBenefit] = useState(filter === 'benefit' ? decodeURIComponent(tag) : ''),
    [sort, setSort] = useState(''),
    [maxFee, setFee] = useState(''),
    [join, setJoin] = useState(''),
    [limitRate, setRate] = useState(''),
    [query, setSearch] = useState(''),
    [company, setCompany] = useState(''),
    [show, setShow] = useState(false),
    [profile, setProfile] = useState('');
  const [a, n, min, max] = base[cat] || [],
    [amount, tenure] = s.query[cat] || [a, n];
  const [price, setPrice] = useState(Math.min(max, Math.max(min * 2, Math.round(amount * 1.25)))),
    [down, setDown] = useState(price - amount);
  const save = (am: number, t: number) => update({ query: { ...s.query, [cat]: [am, t] } });
  const all = listed(cat),
    providers = Object.fromEntries(all.map((p) => [p.brand, brands[p.brand]]));
  const list = all.filter(
    (p) =>
      (!brand || p.brand === brand) &&
      (!benefit || p.tags.includes(benefit)) &&
      (!maxFee || p.fee <= +maxFee) &&
      (!join || p.join <= +join) &&
      (!limitRate || p.rate <= +limitRate) &&
      (!company || p.extra === company) &&
      (!query ||
        (brands[p.brand] + ' ' + p.name + ' ' + p.feature + ' ' + p.tags.join(' '))
          .toLowerCase()
          .includes(query.toLowerCase().trim())) &&
      (!loan || (amount <= p.limit && tenure <= p.months)),
  );
  list.sort((p, q) =>
    sort === 'fee'
      ? p.fee - q.fee
      : sort === 'rate'
        ? p.rate - q.rate
        : sort === 'cash'
          ? q.rate - p.rate
          : sort === 'lounge'
            ? q.lounge - p.lounge
            : sort === 'term'
              ? q.months - p.months
              : sort === 'points'
                ? q.rewards - p.rewards
                : sort === 'name'
                  ? brands[p.brand].localeCompare(brands[q.brand])
                  : 0,
  );
  function reset() {
    setBrand('');
    setBenefit('');
    setSort('');
    setFee('');
    setJoin('');
    setRate('');
    setSearch('');
    setCompany('');
    setProfile('');
    if (loan) {
      save(a, n);
      setPrice(a * 1.25);
      setDown(a * 0.25);
    }
  }
  function range(
    name: string,
    value: number,
    min: number,
    max: number,
    step: number,
    change: (v: number) => void,
    unit = '',
  ) {
    return (
      <label className="range">
        <div className="between">
          {name}
          <b>{unit ? value + unit : currency(value)}</b>
        </div>
        <input
          type="range"
          aria-label={name}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
    );
  }
  const calc = toolFor(cat);
  return (
    <>
      <Title
        title={label(cat)}
        desc={info[cat]}
        back={loan ? 'Loans and cards' : card ? 'All products' : 'Insurance products'}
        to={loan ? 'loans' : card ? 'explore' : 'insurance'}
      />
      <section className="wrap space stack">
        <Tabs
          items={group(loan ? [...loans, 'cards'] : card ? ['cards', ...loans] : insurance)}
          value={cat}
          change={(k: string) => go(slug(k))}
        />
        {loan && (
          <div className="box">
            <div className="rangeGrid">
              {coupled ? (
                <>
                  {range(
                    cat === 'housing' ? 'Property price' : 'Car price',
                    price,
                    min * 2,
                    max,
                    10000,
                    (v) => {
                      const d = Math.min(down, v - min);
                      setPrice(v);
                      setDown(d);
                      save(v - d, tenure);
                    },
                  )}
                  {range('Down payment', down, 0, price - min, 10000, (v) => {
                    setDown(v);
                    save(price - v, tenure);
                  })}
                </>
              ) : (
                range('Loan amount', amount, min, max, 10000, (v) => save(v, tenure))
              )}
              {range(
                'Loan tenure',
                tenure,
                6,
                Math.max(...all.map((p) => p.months)),
                6,
                (v) => save(amount, v),
                ' months',
              )}
            </div>
            {coupled && (
              <p>
                Loan amount <b>{currency(amount)}</b>
              </p>
            )}
          </div>
        )}
        <div className="between wrapRow">
          <h2>{description(cat)}</h2>
          <div className="actions">
            {!card && (
              <button className="textlink" onClick={() => setShow(!show)}>
                {show ? 'Hide details' : loan ? 'Loan profile' : 'Plan preferences'}
              </button>
            )}
            {calc && (
              <Link className="textlink" to={'calculators/' + calc}>
                {loan ? 'EMI calculator' : card ? 'Cashback calculator' : 'Open calculator'}
              </Link>
            )}
          </div>
        </div>
        {!card && (
          <div hidden={!show}>
            <ProfileForm
              cat={cat}
              submit={(v: string) => {
                setShow(false);
                setProfile(v);
              }}
            />
          </div>
        )}
        {profile && <p className="fine">{profile}</p>}
        <div className="filters">
          {card && (
            <label className="field">
              Search cards
              <input placeholder="Card or bank" value={query} onChange={(e) => setSearch(e.target.value)} />
            </label>
          )}
          <Select
            label={card ? 'Card issuer' : loan ? 'Lender' : 'Insurer'}
            value={brand}
            options={{ '': 'All providers', ...providers }}
            onChange={setBrand}
          />
          {card && (
            <>
              <Select
                label="Benefit"
                options={{ '': 'All benefits', ...group(topics) }}
                value={benefit}
                onChange={setBenefit}
              />
              <Select
                label="Joining fee"
                value={join}
                options={{
                  '': 'Any fee',
                  '0': 'No joining fee',
                  '500': 'Up to ₹500',
                  '1000': 'Up to ₹1,000',
                }}
                onChange={setJoin}
              />
            </>
          )}
          {loan && (
            <>
              <Select
                label="Lender type"
                value={company}
                options={{ '': 'All', Bank: 'Bank', NBFC: 'NBFC' }}
                onChange={setCompany}
              />
              <Select
                label="Interest rate"
                value={limitRate}
                options={{
                  '': 'Any rate',
                  ...Object.fromEntries(
                    [...new Set(all.map((p) => p.rate))]
                      .sort((a, b) => a - b)
                      .map((r) => [r, 'Up to ' + r + '%']),
                  ),
                }}
                onChange={setRate}
              />
            </>
          )}
          <Select
            label={card ? 'Annual fee' : loan ? 'Processing fee' : 'Yearly premium'}
            value={maxFee}
            options={{
              '': 'Any cost',
              ...Object.fromEntries(
                [...new Set(all.map((p) => p.fee))]
                  .sort((a, b) => a - b)
                  .map((f) => [f, f ? 'Up to ' + (loan ? f + '%' : currency(f)) : 'Free']),
              ),
            }}
            onChange={setFee}
          />
          <Select
            label="Sort by"
            value={sort}
            options={{
              '': 'Recommended',
              ...(loan
                ? { rate: 'Lowest rate / EMI', fee: 'Lowest fee', term: 'Longest term' }
                : card
                  ? {
                      cash: 'Highest cashback',
                      fee: 'Lowest annual fee',
                      lounge: 'Most lounge visits',
                      points: 'Most points',
                    }
                  : { fee: 'Lowest premium', term: 'Longest cover' }),
              name: 'Provider A–Z',
            }}
            onChange={setSort}
          />
        </div>
        <div className="between">
          <b>
            {list.length} sample {list.length === 1 ? 'product' : 'products'}
          </b>
          <button className="textlink" onClick={reset}>
            Reset filters
          </button>
        </div>
        {list.length ? (
          <Offers items={list} />
        ) : (
          <div className="empty">
            <h3>No matches for these filters</h3>
            <p>Try a different provider{loan ? ', amount or tenure' : ' or cost range'}.</p>
            <button className="btn outline" onClick={reset}>
              Show all products
            </button>
          </div>
        )}
        <DemoNote />
        <h2>Frequently asked questions</h2>
        <FAQ rows={faqFor(cat)} />
      </section>
    </>
  );
}
export function Detail({ p }: { p: Product }) {
  const { s, open } = useApp(),
    c = p.cat,
    loan = loans.includes(c),
    card = c === 'cards';
  const [amt, n] = s.query[c] || base[c] || [];
  const values = fields(p, ...(loan && amt <= p.limit && n <= p.months ? [amt, n] : []));
  return (
    <>
      <Title title={brands[p.brand] + ' ' + p.name} back={label(c)} to={slug(c)} desc={info[c]} />
      <div className="wrap space stack">
        <div className="detailGrid">
          <div className="box detailSide">
            <div className="between">
              <Logo id={p.brand} />
              <BookmarkButton p={p} />
            </div>
            {card ? <CardFace p={p} /> : <Art cat={c} />}
            <h2>{p.name}</h2>
            <p>{p.feature}</p>
            <button className="btn primary" onClick={() => open('apply/' + p.id)}>
              Preview application
            </button>
            <CompareButton p={p} />
          </div>
          <div className="box">
            <h3>{loan ? 'Costs and repayment' : card ? 'Fees and benefits' : 'Cover and exclusions'}</h3>
            {Object.entries(values).map(([k, v]) => (
              <div key={k} className="row">
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
        <DemoNote />
        <div className="grid3">
          {[
            [
              loan ? 'Eligibility' : card ? 'Eligibility' : 'Who is covered',
              card
                ? 'Sample income of ' + currency(p.limit) + ' per month.'
                : loan
                  ? 'This sample accepts salaried and self-employed profiles. The maximum amount is ' +
                    compact(p.limit) +
                    '.'
                  : 'The person or vehicle selected in this sample ' + label(c).toLowerCase() + ' plan.',
            ],
            [
              loan || card ? 'Documents' : 'Claim assistance',
              loan || card
                ? 'The preview uses an example identity record, address proof and income statement. No upload is needed.'
                : covers[c].claim + '. No documents are collected here.',
            ],
            [
              'What to check',
              loan
                ? 'The EMI excludes the processing fee. Compare both costs before choosing.'
                : card
                  ? 'Cashback applies to ' +
                    p.feature.toLowerCase() +
                    ' and is capped at ' +
                    currency(p.cap) +
                    ' per month.'
                  : 'Check exclusions and optional extras. The yearly figure excludes add-ons.',
            ],
          ].map(([h, t]) => (
            <div className="box" key={h}>
              <h3>{h}</h3>
              <p>{t}</p>
            </div>
          ))}
        </div>
        <FAQ rows={faqFor(c)} />
        <SectionTitle title="Similar options" to={slug(c)} />
        <Offers
          items={listed(c)
            .filter((x) => x.id !== p.id)
            .slice(0, 3)}
        />
      </div>
    </>
  );
}
export function CompareBar() {
  const { s, update } = useApp();
  return (
    <div className="tray">
      <div className="wrap between">
        <span>
          <b>{s.tray.length} of 3 selected</b>
          <small>{label(byId(s.tray[0])!.cat)}</small>
        </span>
        <div className="actions">
          <button className="textlink" onClick={() => update({ tray: [] })}>
            Clear
          </button>
          <Link className="btn primary" to="compare">
            {s.tray.length === 1 ? 'Add another' : 'Compare now'}
          </Link>
        </div>
      </div>
    </div>
  );
}
export function Compare({ category }: any) {
  const { s, update, notice } = useApp(),
    [diff, setDiff] = useState(false),
    [chosen, choose] = useState('');
  const ps = s.tray.map((id) => byId(id)!),
    cat = ps[0]?.cat || category || chosen || 'personal';
  const [amt, n] = s.query[cat] || base[cat] || [],
    useQuery = ps.every((p) => amt <= p.limit && n <= p.months);
  const rows = ps.map((p) => (useQuery ? fields(p, amt, n) : fields(p)));
  return (
    <>
      <Title title="Compare products" desc="Choose up to three products from one category." />
      <section className="wrap space stack">
        {!ps.length && (
          <Select
            label="Product category"
            options={group([...loans, 'cards', ...insurance])}
            value={cat}
            onChange={choose}
          />
        )}
        {ps.length < 3 && (
          <Select
            label={'Add to comparison · ' + label(cat)}
            options={{
              '': 'Choose a product',
              ...Object.fromEntries(
                listed(cat)
                  .filter((p) => !s.tray.includes(p.id))
                  .map((p) => [p.id, brands[p.brand] + ' ' + p.name]),
              ),
            }}
            value=""
            onChange={(id: string) => id && update({ tray: [...s.tray, id] })}
          />
        )}
        {ps.length > 0 && (
          <>
            <div className="between wrapRow">
              <label className="inline">
                <input type="checkbox" checked={diff} onChange={() => setDiff(!diff)} />
                Show differences only
              </label>
              <button
                className="btn outline"
                disabled={ps.length < 2}
                onClick={() => {
                  update({ history: [s.tray, ...s.history.filter((x) => x.join() !== s.tray.join())] });
                  notice('Comparison saved to My account');
                }}
              >
                Save comparison
              </button>
            </div>
            <div className="tableScroll">
              <table>
                <thead>
                  <tr>
                    <th>{label(cat)}</th>
                    {ps.map((p) => (
                      <th key={p.id}>
                        <div className="between">
                          <Logo id={p.brand} />
                          <button
                            className="icon"
                            aria-label={'Remove ' + brands[p.brand]}
                            onClick={() => update({ tray: s.tray.filter((id) => id !== p.id) })}
                          >
                            <X size={18} />
                          </button>
                        </div>
                        <Link to={'details/' + p.id}>
                          {brands[p.brand]}
                          <small>{p.name}</small>
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(rows[0]).map((k) => {
                    const different = new Set(rows.map((r: any) => r[k])).size > 1;
                    return (
                      (!diff || different || ps.length === 1) && (
                        <tr key={k} className={different ? 'different' : ''}>
                          <th>{k}</th>
                          {rows.map((r: any, i) => (
                            <td key={i}>{r[k]}</td>
                          ))}
                        </tr>
                      )
                    );
                  })}
                </tbody>
              </table>
            </div>
            <DemoNote />
            <button className="textlink left" onClick={() => update({ tray: [] })}>
              Clear comparison
            </button>
          </>
        )}
        <Link className="textlink" to={slug(cat)}>
          Browse {label(cat).toLowerCase()} options
        </Link>
      </section>
    </>
  );
}
