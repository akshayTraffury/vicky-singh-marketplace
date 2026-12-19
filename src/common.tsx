import React, { createContext, useContext, useEffect, useState } from 'react';
import { Bookmark, Check, ChevronDown, ChevronRight, Landmark, Plus, X, ShieldCheck } from 'lucide-react';
import {
  Product,
  base,
  brands,
  categories,
  compact,
  currency,
  emi,
  fields,
  insurance,
  label,
  loans,
  profiles,
  slug,
} from './catalog';
export const links: Record<string, string> = {
  ...Object.fromEntries(Object.keys(categories).map((c) => [slug(c), label(c)])),
  insurance: 'Insurance products',
  loans: 'Loans and cards',
  calculators: 'Financial calculators',
  about: 'About us',
  contact: 'Talk to an expert',
  blog: 'Guides',
  faq: 'FAQs',
  dashboard: 'My account',
  'dashboard/saved': 'Saved products',
  'dashboard/enquiries': 'Enquiries',
  'dashboard/profile': 'Profile',
  'privacy-policy': 'Privacy',
  disclaimer: 'Disclaimer',
  'terms-and-conditions': 'Terms of use',
};
export const go = (path: string) => {
  if (location.hash === '#/' + path) {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('hashchange'));
  } else location.hash = '/' + path;
};
export const defaultState = {
  profile: 0,
  logged: false,
  saved: [] as string[],
  tray: [] as string[],
  history: [] as string[][],
  requests: [] as { name: string; reason: string }[],
  query: {} as Record<string, [number, number]>,
  interest: profiles[0].interest,
};
export type AppState = typeof defaultState;
export const App = createContext<{
  s: AppState;
  update: (patch: Partial<AppState>) => void;
  open: (panel: string) => void;
  notice: (message: string) => void;
}>(null!);
export const useApp = () => useContext(App);
export function Link({
  to,
  children,
  className = '',
  ...rest
}: {
  to: string;
  children?: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <a href={'#/' + to} className={className} {...rest}>
      {children ?? links[to]}
    </a>
  );
}
export function Brand() {
  return (
    <Link to="" className="brand" aria-label="Vicky Singh home">
      <img width="40" height="36" src="/vs.svg" alt="" />
      <span>
        Vicky Singh<small>FINANCIAL SERVICES</small>
      </span>
    </Link>
  );
}
export function Logo({ id }: { id: string }) {
  let ext = 'ergo federal hdfc hsbc icici idfc indusind lombard sbilife tataaig yes'.split(' ').includes(id)
    ? 'jpeg'
    : 'png';
  return id === 'finance' ? (
    <Landmark color="#0866bd" size={34} />
  ) : (
    <img
      className={'logo logo-' + id}
      src={(window as any).__logos?.[id] || '/logos/' + id + '.' + ext}
      alt=""
    />
  );
}
export function Art({ cat }: { cat: string }) {
  let i = Object.keys(categories).indexOf(cat);
  if (i >= 8) i = cat === 'auto' || cat === 'motor' ? 5 : cat === 'opd' ? 3 : 6;
  return (
    <span
      className="art"
      aria-hidden="true"
      style={{ backgroundPosition: ((i % 4) * 100) / 3 + '% ' + (i < 4 ? 0 : 100) + '%' }}
    />
  );
}
export function CategoryGrid({ items }: { items: string[] }) {
  return (
    <div className="choices">
      {items.map((c) => (
        <Link className="choice" to={slug(c)} key={c}>
          <Art cat={c} />
          {label(c)}
        </Link>
      ))}
    </div>
  );
}
export function Title({ title, desc, back = 'Home', to = '', children }: any) {
  return (
    <div className="pageIntro">
      <div className="wrap">
        <div className="crumb">
          <Link to={to}>{back}</Link>
          <ChevronRight size={15} />
          {title}
        </div>
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
        {children}
      </div>
    </div>
  );
}
export function SectionTitle({ title, to, action, children }: any) {
  return (
    <div className="between heading">
      <h2>{title}</h2>
      {to ? (
        <Link className="textlink" to={to}>
          {action || 'View all'}
        </Link>
      ) : (
        children
      )}
    </div>
  );
}
export function Tabs({ items, value, change }: any) {
  const ref = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = ref.current,
      active = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (list && active) {
      const x = active.getBoundingClientRect(),
        bounds = list.getBoundingClientRect();
      if (x.right > bounds.right || x.left < bounds.left) list.scrollLeft += x.left - bounds.left - 14;
    }
  }, [value]);
  return (
    <div ref={ref} className="tabs">
      {Object.entries(items).map(([k, v]: any) => (
        <button key={k} onClick={() => change(k)} aria-pressed={value === k}>
          {v}
        </button>
      ))}
    </div>
  );
}
export const group = (keys: string[]) => Object.fromEntries(keys.map((k) => [k, label(k)]));
export function Select({ label, options, value, onChange, ...rest }: any) {
  return (
    <label className="field">
      {label}
      <span className="select">
        <select value={value} onChange={(e) => onChange(e.target.value)} {...rest}>
          {(Array.isArray(options) ? options.map((v) => [v, v]) : Object.entries(options)).map(
            ([k, v]: any) => (
              <option key={k} value={k}>
                {v}
              </option>
            ),
          )}
        </select>
        <ChevronDown size={16} />
      </span>
    </label>
  );
}
export function FAQ({ rows }: any) {
  return (
    <div className="faqs">
      {rows.map(([q, a]: string[]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronDown size={19} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function DemoNote() {
  return (
    <span className="note">
      <ShieldCheck size={16} />
      Sample figures only. Brand names and logos do not imply endorsement.
    </span>
  );
}
export function CardFace({ p }: { p: Product }) {
  return (
    <div className={'plastic type' + (+p.id.split('-')[1] % 5)} aria-hidden="true">
      <span>{p.name}</span>
      <b />
      <small>•••• &nbsp; •••• &nbsp; 4208</small>
    </div>
  );
}
export function BookmarkButton({ p }: { p: Product }) {
  const { s, update, notice } = useApp();
  const saved = s.saved.includes(p.id);
  return (
    <button
      aria-label={(saved ? 'Remove saved ' : 'Save ') + p.name}
      aria-pressed={saved}
      className="icon bookmark"
      onClick={() => {
        update({ saved: saved ? s.saved.filter((id) => id !== p.id) : [...s.saved, p.id] });
        notice(saved ? 'Removed from saved products' : 'Saved to My account');
      }}
    >
      <Bookmark size={20} fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}
export function CompareButton({ p }: { p: Product }) {
  const { s, update, open } = useApp();
  const on = s.tray.includes(p.id);
  return (
    <button
      className="compareAction"
      aria-pressed={on}
      onClick={() => {
        if (on) return update({ tray: s.tray.filter((id) => id !== p.id) });
        if (s.tray.length && !s.tray[0].startsWith(p.cat + '-')) return open('replace/' + p.id);
        if (s.tray.length >= 3) return open('limit');
        update({ tray: [...s.tray, p.id] });
      }}
    >
      <span>{on && <Check size={14} />}</span>
      {on ? 'Added' : 'Compare'}
    </button>
  );
}
export function Offer({ p }: { p: Product }) {
  const { s } = useApp(),
    c = p.cat,
    card = c === 'cards',
    loan = loans.includes(c);
  const [amount, n] = s.query[c] || base[c] || [];
  const valid = loan && amount <= p.limit && n <= p.months;
  const values = loan
    ? [
        [p.rate + '% p.a.', 'Interest rate'],
        [currency(emi(valid ? amount : base[c][0], p.rate, valid ? n : base[c][1])), 'Monthly EMI'],
      ]
    : card
      ? [
          [currency(p.fee), 'Annual fee'],
          [p.rate + '%', 'Cashback'],
        ]
      : [
          [compact(p.limit), 'Cover amount'],
          [currency(p.fee), 'Yearly premium'],
        ];
  return (
    <article className="offer">
      <div className="offerHead">
        <Link className="provider" to={'details/' + p.id}>
          <Logo id={p.brand} />
          <div>
            <strong>{brands[p.brand]}</strong>
            <small>{p.name}</small>
          </div>
        </Link>
        <BookmarkButton p={p} />
      </div>
      {card && (
        <Link aria-label={'View ' + p.name + ' card'} className="cardArt" to={'details/' + p.id}>
          <CardFace p={p} />
        </Link>
      )}
      <div className="metrics">
        {values.map(([v, k]) => (
          <div key={k}>
            <small>{k}</small>
            <strong>{v}</strong>
          </div>
        ))}
      </div>
      {loan && (
        <small className="basis">
          For {currency(valid ? amount : base[c][0])} over {valid ? n : base[c][1]} months
        </small>
      )}
      <p className="benefit">
        <Check size={16} />
        {card ? 'Earn on ' + p.feature.toLowerCase() : p.feature}
      </p>
      <div className="between">
        <CompareButton p={p} />
        <Link className="btn outline" to={'details/' + p.id}>
          View details
        </Link>
      </div>
    </article>
  );
}
export function Offers({ items }: any) {
  return (
    <div className="grid3">
      {items.map((p: Product) => (
        <Offer key={p.id} p={p} />
      ))}
    </div>
  );
}
export function Dialog({ children, close, title }: any) {
  const ref = React.useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog">
        <div className="between heading">
          <h2>{title}</h2>
          <button className="icon" onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
