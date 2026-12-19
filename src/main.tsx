import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ChevronDown,
  Search,
  Headset,
  Menu,
  X,
  UserRound,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { App, AppState, defaultState, Link, links, go, Brand, Select, Dialog, useApp, Logo } from './common';
import {
  byId,
  brands,
  categories,
  insurance,
  label,
  loans,
  products,
  profiles,
  slug,
  topics,
  listed,
} from './catalog';
import { Home, Score, Directory } from './home';
import { Account, Contact, InfoPage } from './support';
import { Market, Detail, Compare, CompareBar } from './market';
import { ToolsPage, tools } from './tools';
import './style.css';
const nav: Record<string, [string, string][]> = {
  Loans: loans.map((k) => [label(k), slug(k)]),
  'Credit Cards': [
    ['All credit cards', 'products/cards'],
    ...topics
      .slice(0, 7)
      .map((k) => [k + ' cards', 'products/cards/benefit/' + encodeURIComponent(k)] as [string, string]),
  ],
  Insurance: insurance.map((k) => [label(k), slug(k)]),
  Calculators: [
    ['All calculators', 'calculators'],
    ...['personal', 'housing', 'car', 'eligibility', 'rewards', 'cashback', 'health'].map(
      (k) => [tools[k], 'calculators/' + k] as [string, string],
    ),
  ],
};
function Header() {
  const { s, open } = useApp(),
    [menu, set] = useState(''),
    [mobile, toggle] = useState(false);
  function close() {
    set('');
    toggle(false);
  }
  useEffect(() => {
    function away(e: any) {
      if (!e.composedPath().includes(document.querySelector('header'))) close();
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
    }
    document.addEventListener('click', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('click', away);
      document.removeEventListener('keydown', key);
    };
  }, []);
  return (
    <header
      onClick={(e) => {
        if ((e.target as Element).closest('a')) {
          close();
          if ((e.target as Element).closest('a')?.hash === location.hash) window.scrollTo(0, 0);
        }
      }}
    >
      <div className="wrap nav">
        <Brand />
        <nav className={mobile ? 'show' : ''}>
          <Link to="score">Credit Score</Link>
          {Object.entries(nav).map(([k, items]) => (
            <div className="navGroup" key={k}>
              <button aria-expanded={menu === k} onClick={() => set(menu === k ? '' : k)}>
                {k}
                <ChevronDown size={15} />
              </button>
              {menu === k && (
                <div className="menu">
                  {items.map(([t, p]) => (
                    <Link key={p} to={p}>
                      {t}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link to="contact" className="mobileOnly">
            Talk to an expert
          </Link>
          <Link to="dashboard" className="mobileOnly">
            My account
          </Link>
        </nav>
        <div className="actions navActions">
          <button
            className="icon"
            aria-label="Search"
            onClick={() => {
              close();
              open('search');
            }}
          >
            <Search size={21} />
          </button>
          <Link className="expert" to="contact">
            <Headset size={19} />
            Talk to Expert
          </Link>
          <button
            className="btn outline login"
            onClick={() => {
              close();
              s.logged ? go('dashboard') : open('login');
            }}
          >
            {s.logged ? 'My account' : 'Sign in'}
          </button>
          <button
            className="icon mobileOnly"
            onClick={() => {
              toggle(!mobile);
              set('');
            }}
            aria-expanded={mobile}
            aria-label="Menu"
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Brand />
            <p>A financial marketplace demo for India.</p>
          </div>
          {Object.entries({
            Products: ['score', 'products/personal', 'products/cards', 'insurance', 'compare'],
            Resources: ['calculators', 'blog', 'faq', 'contact'],
            Company: ['about', 'privacy-policy', 'terms-and-conditions', 'disclaimer'],
          }).map(([t, arr]) => (
            <div key={t}>
              <h3>{t}</h3>
              {arr.map((k) => (
                <Link key={k} to={k}>
                  {k === 'compare' ? 'Compare products' : links[k]}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <p className="fine">
          © 2026 Vicky Singh Financial Services · Client demo. Rates, scores, premiums and products are
          illustrative. Brand names and logos belong to their owners. No affiliation or endorsement is
          implied.
        </p>
      </div>
    </footer>
  );
}
function Modal({ panel }: { panel: string }) {
  const { s, open, update } = useApp(),
    [kind, id] = panel.split('/'),
    p = byId(id);
  const [q, set] = useState(''),
    [step, next] = useState(0),
    [profile, choose] = useState(s.profile),
    pr = profiles[profile];
  const close = () => {
    open('');
    if (location.hash === '#/login') go('');
  };
  const opts: Record<string, string> = Object.fromEntries(profiles.map((p, i) => [i, p.name]));
  function profileField() {
    return (
      <Select label="Sample profile" options={opts} value={profile} onChange={(v: string) => choose(+v)} />
    );
  }
  if (kind === 'search') {
    const list = [
      ...Object.entries(links),
      ...Object.entries(tools).map(([k, t]) => ['calculators/' + k, t + ' calculator']),
      ...products.map((p) => ['details/' + p.id, brands[p.brand] + ' · ' + p.name + ' · ' + label(p.cat)]),
    ].filter(([, name]) => name.toLowerCase().includes(q.trim().toLowerCase()));
    return (
      <Dialog title="Search" close={close}>
        <input
          type="search"
          autoFocus
          aria-label="Search products"
          placeholder="Try HDFC, cashback or home loan"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
        <div className="searchList">
          {list.slice(0, 40).map(([to, t]) => (
            <Link key={to} to={to} onClick={close}>
              {t}
              <ChevronRight size={16} />
            </Link>
          ))}
          {!list.length && <p>No matches. Try another bank or product.</p>}
        </div>
      </Dialog>
    );
  }
  if (kind === 'login')
    return (
      <Dialog title="Sign in to the demo" close={close}>
        <div className="stack">
          <p>Use a fictional profile to view a credit report, save products and preview applications.</p>
          {profileField()}
          <button
            className="btn primary"
            onClick={() => {
              update({ profile, logged: true, interest: pr.interest });
              close();
              go('dashboard');
            }}
          >
            Continue as {pr.name}
          </button>
        </div>
      </Dialog>
    );
  if (kind === 'apply' && p)
    return (
      <Dialog title={['Preview application', 'Review enquiry', 'Enquiry saved'][step]} close={close}>
        <div className="stack">
          <div className="provider">
            <Logo id={p.brand} />
            <strong>
              {brands[p.brand]} · {p.name}
            </strong>
          </div>
          {step === 0 ? (
            <>
              {profileField()}
              <p>No real details or documents are required. This preview stays in your browser.</p>
              <button className="btn primary" onClick={() => next(1)}>
                Review details
              </button>
            </>
          ) : step === 1 ? (
            <>
              <p>
                {pr.name} · {pr.city}
                <br />
                Sample contact · +91 98••• ••210
              </p>
              <form
                className="stack"
                onSubmit={(e) => {
                  e.preventDefault();
                  update({
                    profile,
                    logged: true,
                    interest: pr.interest,
                    requests: [
                      { name: brands[p.brand] + ' ' + p.name, reason: 'Application preview' },
                      ...s.requests,
                    ],
                  });
                  next(2);
                }}
              >
                <label className="inline">
                  <input type="checkbox" required />I understand this is a demo only.
                </label>
                <div className="between">
                  <button type="button" className="textlink" onClick={() => next(0)}>
                    Back
                  </button>
                  <button className="btn primary">Save demo enquiry</button>
                </div>
              </form>
            </>
          ) : (
            <>
              <CheckCircle2 color="green" size={36} />
              <p>Your sample enquiry is in My account. No provider was contacted.</p>
              <Link to="dashboard/enquiries" className="btn primary" onClick={close}>
                View enquiries
              </Link>
            </>
          )}
        </div>
      </Dialog>
    );
  const limit = kind === 'limit',
    reset = kind === 'reset';
  return (
    <Dialog
      title={limit ? 'Comparison full' : reset ? 'Reset this demo?' : 'Start a new comparison?'}
      close={close}
    >
      <div className="stack">
        <p>
          {limit
            ? 'You can compare three products. Remove one to add another.'
            : reset
              ? 'This will clear the bookmarks, comparisons and sample requests saved on this browser.'
              : 'Only products in one category can be compared. This will replace the current selection.'}
        </p>
        <button
          className="btn primary"
          onClick={() => {
            if (limit) go('compare');
            else if (reset) {
              update(defaultState);
              go('');
            } else update({ tray: [id] });
            close();
          }}
        >
          {limit ? 'Review selection' : reset ? 'Reset demo' : 'Replace selection'}
        </button>
      </div>
    </Dialog>
  );
}
function View({ path }: { path: string }) {
  const [page, id, k, tag] = path.split('/');
  if (!page) return <Home />;
  if (page === 'score') return <Score />;
  if (['insurance', 'loans', 'explore'].includes(page)) return <Directory section={page} />;
  if (page === 'products' && listed(id).length) return <Market cat={id} filter={k} tag={tag} />;
  if (page === 'details' && byId(id)) return <Detail p={byId(id)!} />;
  if (page === 'calculators') return <ToolsPage id={id} />;
  if (page === 'compare') return <Compare category={id} />;
  if (page === 'login') return <Home />;
  if (page === 'dashboard') return <Account id={id} />;
  if (page === 'contact') return <Contact />;
  if (links[page]) return <InfoPage page={page} id={id} />;
  return <Directory section="explore" />;
}
const storage = 'vicky-demo-v2';
const current = () => location.hash.replace(/^#\/?/, '').split('?')[0];
function Root() {
  const [path, route] = useState(current),
    [s, save] = useState<AppState>(() => {
      try {
        return { ...defaultState, ...JSON.parse(localStorage.getItem(storage) || '{}') };
      } catch {
        return defaultState;
      }
    });
  const [panel, open] = useState(''),
    [message, notice] = useState('');
  const update = (patch: Partial<AppState>) => save((old) => ({ ...old, ...patch }));
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify(s));
    } catch {}
  }, [s]);
  useEffect(() => {
    if (message) {
      const t = setTimeout(() => notice(''), 2400);
      return () => clearTimeout(t);
    }
  }, [message]);
  useEffect(() => {
    function change() {
      route(current());
      open('');
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    document.title =
      (links[path] || links[path.split('/')[0]] || 'Credit score, loans, cards and insurance') +
      ' | Vicky Singh';
    if (path === 'login') open('login');
    if (path.startsWith('dashboard') && !s.logged) update({ logged: true });
  }, [path]);
  const tray = !!s.tray.length && !path.startsWith('compare');
  return (
    <App.Provider value={{ s, update, open, notice }}>
      <Header key={path} />
      <main key={'page' + path}>
        <View path={path} />
      </main>
      <Footer />
      {tray && (
        <>
          <div className="traySpace" />
          <CompareBar />
        </>
      )}
      {panel && <Modal key={panel} panel={panel} />}
      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}
    </App.Provider>
  );
}
createRoot(document.getElementById('root')!).render(<Root />);
