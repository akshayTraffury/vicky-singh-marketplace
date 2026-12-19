import React, { useState } from 'react';
import {
  ChevronRight,
  Check,
  ShieldCheck,
  LockKeyhole,
  Wifi,
  BatteryFull,
  Signal,
  ChevronLeft,
  HeartPulse,
  Shield,
  Car,
  Bike,
  HeartHandshake,
  CarFront,
  Stethoscope,
  ShieldCheck as Safe,
  Calculator,
  UserRound,
  Clock,
  ChartNoAxesCombined,
  SlidersHorizontal,
} from 'lucide-react';
import {
  App,
  Art,
  CategoryGrid,
  DemoNote,
  FAQ,
  group,
  Link,
  Logo,
  Offers,
  SectionTitle,
  Select,
  Tabs,
  Title,
  useApp,
} from './common';
import {
  categories,
  profiles,
  brands,
  listed,
  loans,
  insurance,
  slug,
  label,
  matches,
  topics,
  currency,
  compact,
  covers,
} from './catalog';
import { GuideCards, faqs } from './support';
import { CalculatorBox } from './tools';
export function Gauge({ score }: { score: number }) {
  let a = Math.PI * (1 - (score - 300) / 600);
  return (
    <div className="gauge">
      <svg viewBox="0 0 240 145" aria-hidden="true">
        {['#fa625b', '#ff9a3b', '#f6ce43', '#91cc52', '#15ad7d'].map((color, i) => (
          <path
            key={i}
            d="M15 120 A105 105 0 0 1 225 120"
            pathLength="100"
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeDasharray="19.2 100"
            strokeDashoffset={-20 * i}
          />
        ))}
        <circle
          cx={120 + Math.cos(a) * 105}
          cy={120 - Math.sin(a) * 105}
          r="9"
          fill="#132d50"
          stroke="white"
          strokeWidth="4"
        />
        <text x="5" y="139">
          300
        </text>
        <text x="210" y="139">
          900
        </text>
      </svg>
      <div>
        <strong>{score}</strong>
        <span style={{ color: score < 700 ? '#a56100' : '#08815c' }}>
          {score >= 760 ? 'Excellent' : score >= 700 ? 'Good' : 'Fair'}
        </span>
      </div>
    </div>
  );
}
function Trend({ history }: { history: number[] }) {
  const bottom = Math.min(...history) - 6,
    high = Math.max(...history) + 5;
  const points = history.map((v, i) => [10 + i * 64, 90 - (80 * (v - bottom)) / (high - bottom)]);
  const d = 'M' + points.map((a) => a.join(' ')).join(' L'),
    id = React.useId();
  return (
    <>
      <svg
        viewBox="0 0 340 95"
        role="img"
        aria-label={'Monthly scores, July to December ' + history.join(', ')}
        className="trend"
      >
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0" stopColor="#2277ff" stopOpacity=".24" />
            <stop offset="1" stopColor="#2277ff" stopOpacity=".01" />
          </linearGradient>
        </defs>
        <path d={d + ' L330 94 L10 94Z'} fill={'url(#' + id + ')'} />
        <path d={d} stroke="#2675eb" strokeWidth="3" fill="none" />
        {points.map(([x, y], i) => (
          <circle key={x} cy={y} cx={x} r="4" fill="#fff" stroke="#2675eb" strokeWidth="2.5">
            <title>{history[i]}</title>
          </circle>
        ))}
      </svg>
      <div className="months">
        {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((k) => (
          <span key={k}>{k}</span>
        ))}
      </div>
    </>
  );
}
export function Phone() {
  const { s } = useApp(),
    pr = profiles[s.profile];
  return (
    <div className="hand" aria-hidden="true">
      <img src="/hand.webp" alt="" />
      <div className="screen">
        <div className="status">
          <b>9:41</b>
          <i />
          <div>
            <Signal />
            <Wifi />
            <BatteryFull />
          </div>
        </div>
        <div className="phTitle">
          <ChevronLeft />
          Credit score
          <ShieldCheck />
        </div>
        <div className="phPanel">
          <Gauge score={pr.score} />
          <div className="phChange">+{pr.score - pr.history[4]} points this month</div>
        </div>
        <div className="phPanel historyPanel">
          <Trend history={pr.history} />
        </div>
        <div className="phPanel phoneFacts">
          <div className="between">
            On-time payments <b>{pr.onTime}%</b>
          </div>
          <div className="between">
            Credit used <b>{pr.util}%</b>
          </div>
        </div>
        <div className="homeIndicator" />
      </div>
    </div>
  );
}
const slides = [
  [
    'Check your ',
    'credit score',
    'Get a free credit report and find loans and cards that match your profile.',
    'Check score for free',
    'score',
    'Demo · No PAN required',
  ],
  [
    'Find a ',
    'personal loan',
    'Compare interest rates, fees and monthly EMIs for the same loan amount.',
    'Compare personal loans',
    'products/personal',
    'Sample offers only',
  ],
  [
    'Choose a ',
    'credit card',
    'Compare cashback, lounge access and annual fees for the way you spend.',
    'Explore credit cards',
    'products/cards',
    'Sample cards and benefits',
  ],
];
function Hero() {
  const [slide, set] = useState(0);
  const [a, b, desc, cta, to, note] = slides[slide];
  return (
    <section className="hero">
      <div className="wrap heroIn">
        <div className="bannerText" key={slide}>
          <h1>
            {a}
            <em>{b}</em>
          </h1>
          <p>{desc}</p>
          <Link className="btn primary big" to={to}>
            {cta}
          </Link>
          <span className="hint">
            <LockKeyhole size={14} />
            {note}
          </span>
        </div>
        {!slide ? <Phone /> : <div className={'heroPic photo' + (slide === 1 ? 3 : 1)} />}
        <div className="dots">
          {slides.map((s, i) => (
            <button key={i} aria-label={s[0] + s[1]} aria-pressed={slide === i} onClick={() => set(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
const icons = [HeartPulse, Shield, Car, Bike, HeartHandshake, CarFront, Stethoscope, Safe];
export function InsuranceGrid() {
  return (
    <div className="insGrid">
      {insurance.map((c, i) => {
        const Icon = icons[i];
        return (
          <Link to={slug(c)} className="insItem" key={c}>
            <span className="ic">
              <Icon strokeWidth={1.8} />
            </span>
            <span>
              {label(c)}
              <small>Cover up to {compact(covers[c].limit)}</small>
            </span>
            <ChevronRight size={17} />
          </Link>
        );
      })}
    </div>
  );
}
export function Featured() {
  const [cat, set] = useState('personal');
  return (
    <>
      <SectionTitle title="Loans and cards" to={slug(cat)} action="View all offers" />
      <Tabs items={group(['personal', 'cards', 'housing', 'business', 'car'])} value={cat} change={set} />
      <Offers items={listed(cat).slice(0, 3)} />
      <DemoNote />
    </>
  );
}
export function Home() {
  const { s, open } = useApp();
  return (
    <>
      <Hero />
      <section className="wrap recommended">
        <SectionTitle title="Recommended products" to="explore" action="View all products" />
        <CategoryGrid items={Object.keys(categories).slice(0, 8)} />
      </section>
      <section className="wash">
        <div className="wrap space">
          <Featured />
        </div>
      </section>
      <section className="wrap space">
        <SectionTitle title="Insurance products" to="insurance" action="Explore insurance" />
        <InsuranceGrid />
        <DemoNote />
      </section>
      <section className="wash">
        <div className="wrap space">
          <SectionTitle title="EMI calculator" to="calculators" action="All calculators" />
          <CalculatorBox compactMode />
        </div>
      </section>
      <section className="wrap space">
        <SectionTitle title="Browse credit cards by bank" to="products/cards" action="All credit cards" />
        <div className="banks">
          {Array.from(new Set(listed('cards').map((p) => p.brand))).map((k) => (
            <Link to={'products/cards/bank/' + k} key={k}>
              <Logo id={k} />
              {brands[k]}
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap space slim">
        <SectionTitle title="Financial guides" to="blog" action="All guides" />
        <GuideCards />
      </section>
      <section className="wrap space slim">
        <SectionTitle title="Frequently asked questions" to="faq" action="All FAQs" />
        <FAQ rows={faqs.slice(0, 4)} />
      </section>
      <section className="wrap callout">
        <div>
          <h2>Need help comparing options?</h2>
          <p>Choose a convenient time for a callback.</p>
        </div>
        <Link to="contact" className="btn primary">
          Talk to an expert
        </Link>
      </section>
    </>
  );
}
export function Directory({ section }: any) {
  return (
    <>
      <Title
        title={
          section === 'insurance'
            ? 'Insurance products'
            : section === 'loans'
              ? 'Loans and cards'
              : 'All products'
        }
        desc="Choose a category to compare sample offers and see how the costs add up."
      />
      <div className="wrap space stack">
        {section !== 'insurance' && (
          <>
            <CategoryGrid items={Object.keys(categories).slice(0, 8)} />
            <Featured />
          </>
        )}
        {section !== 'loans' && (
          <>
            <h2>Choose your cover</h2>
            <InsuranceGrid />
            <DemoNote />
          </>
        )}
        <Link to="calculators" className="textlink">
          Explore financial calculators
        </Link>
      </div>
    </>
  );
}
export function Score() {
  const { s, update } = useApp(),
    pr = profiles[s.profile];
  const scored = matches(s.profile, s.interest);
  return (
    <>
      <Title
        title="Free credit score"
        desc="This sample report uses fictional profiles. No credit bureau is contacted."
      />
      <div className="wrap space stack">
        <div className="profileRow">
          <div>
            <h2>{pr.name}</h2>
            <p>{pr.city} · Updated 1 Dec 2026</p>
          </div>
          <Select
            label="Sample profile"
            value={s.profile}
            options={Object.fromEntries(profiles.map((p, i) => [i, p.name]))}
            onChange={(v: string) => update({ profile: +v, interest: profiles[+v].interest })}
          />
        </div>
        <div className="grid3">
          <div className="box scoreBox">
            <h3>Credit score</h3>
            <Gauge score={pr.score} />
            <span className="positive">+{pr.score - pr.history[4]} points since November</span>
          </div>
          <div className="box scoreBox">
            <h3>6-month history</h3>
            <Trend history={pr.history} />
            <small>July – December 2026</small>
          </div>
          <div className="box">
            <h3>Credit profile</h3>
            {[
              ['On-time payments', pr.onTime + '%'],
              ['Credit used', pr.util + '%'],
              ['Credit history', pr.age],
              ['Recent enquiries', s.profile + 1],
            ].map(([k, v]) => (
              <div key={k} className="row">
                <span>{k}</span>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="profileRow">
          <div>
            <h2>Recommended products</h2>
            <p>
              Sample matches for {currency(pr.salary)} monthly income and {currency(pr.existing)} in existing
              EMIs.
            </p>
          </div>
          <Select
            label="Card preference"
            options={topics}
            value={s.interest}
            onChange={(interest: string) => update({ interest })}
          />
        </div>
        {!scored.some((p) => p.cat === 'cards') && (
          <p>No card meets this income and preference combination. Try another preference.</p>
        )}
        <Offers items={scored} />
        <DemoNote />
        <FAQ
          rows={[
            [
              'How are these matches selected?',
              'The demo filters cards by the selected benefit and sample income. A ₹5 lakh loan appears if the 36-month EMI fits the sample budget of 45% of income after existing EMIs. The health plan is the lowest annual premium in the demo. These rules do not predict approval.',
            ],
            [
              'What does a credit report show?',
              'A report can include payment history, credit utilisation, credit age and recent enquiries. The score here is a fixed example for each profile.',
            ],
            [
              'Will this affect my credit score?',
              'No. Switching profiles only changes the sample data displayed here.',
            ],
          ]}
        />
        <div>
          <h3>Credit bureaus in India</h3>
          <div className="bureaus">
            {Object.entries({
              cibil: 'TransUnion CIBIL',
              experian: 'Experian',
              equifax: 'Equifax',
              crif: 'CRIF High Mark',
            }).map(([k, v]) => (
              <span key={k}>
                <Logo id={k} />
                {v}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
