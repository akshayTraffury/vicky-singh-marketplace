import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  Phone,
  Headphones,
  Mail,
  Bookmark,
  MessageSquare,
  Users,
  Clock,
  LogOut,
  CheckCircle2,
} from 'lucide-react';
import { byId, brands, categories, profiles, products, label, currency, slug } from './catalog';
import {
  Title,
  FAQ,
  Link,
  links,
  Offers,
  go,
  Tabs,
  SectionTitle,
  useApp,
  Select,
  Dialog,
  Logo,
} from './common';
export const faqs = [
  [
    'How do I check my credit score?',
    'Select Check score for free and choose a sample profile. You can review the score, six-month history and suggested products without entering a PAN or phone number.',
  ],
  [
    'How do I compare loans or credit cards?',
    'Choose a product type and select Compare on two or three offers. Open Compare now to see the costs side by side. Use Show differences only to hide matching rows.',
  ],
  [
    'Are the interest rates and premiums live?',
    'All costs, rewards and scores are examples. Provider names and logos identify the brands shown in the demonstration. No live quotes or eligibility decisions are available.',
  ],
  [
    'Can I save a product for later?',
    'Select the bookmark on a product. Open My account and choose Saved products to see it again on this browser.',
  ],
  [
    'What happens when I preview an application?',
    'The demo creates a local enquiry for the sample account. No bank, insurer or credit bureau receives the request.',
  ],
  [
    'How can I speak to an expert?',
    'The Talk to an expert form demonstrates how a callback or support request would work. This preview does not place calls or send emails.',
  ],
  [
    'How do I remove demo data?',
    'Open My account, go to Profile and choose Reset demo to clear local selections and sample requests.',
  ],
];
const articles = [
  [
    'Loans',
    'What changes when a loan lasts longer?',
    0,
    'Start with a fixed loan amount. In the EMI calculator, change only the tenure. A longer term spreads the principal over more instalments. Watch how the monthly payment falls while total interest rises at a positive rate.',
    'Now compare two lenders for the same period. Look at the processing fee separately because it is excluded from the EMI in this demo.',
  ],
  [
    'Credit cards',
    'How much cashback can you actually earn?',
    1,
    'A sample card returns 5% on eligible purchases, capped at ₹750 per month. At ₹10,000 of monthly spend, the reward is ₹500. At ₹20,000, the cap limits it to ₹750.',
    'Enter the spend that qualifies for the benefit. Compare twelve months of capped rewards with the annual fee, leaving out one-time welcome gifts.',
  ],
  [
    'Insurance',
    'What to look for beyond the premium',
    2,
    'Start with the people or property covered. Then put two examples with the same cover amount side by side. A premium alone does not tell you which events are included.',
    'Open the exclusions, optional extras and claims checklist. In the demo, optional extras are listed separately from the sample premium.',
  ],
  [
    'Credit score',
    'Read a credit report in three steps',
    3,
    'Check the report date and the selected name first. Look at payment history and the share of credit used, then review the accounts and enquiries.',
    'In the sample report, compare the latest score with the previous month. The chart shows historical values and does not predict the next score.',
  ],
  [
    'Personal finance',
    'Keep fixed costs in view',
    0,
    'List monthly commitments such as rent, existing EMIs, insurance and utilities. Keep annual costs separate so the timing of each payment is clear.',
    'For a simple monthly illustration, divide an annual premium by twelve. Keep the actual renewal date in mind when comparing it with monthly expenses.',
  ],
  [
    'Financial planning',
    'Plan for the down payment',
    3,
    'In the home loan calculator, set the property value first. Increase the down payment to see how the financed amount changes.',
    'Keep the rate and tenure fixed so that you can see the effect of the down payment alone. The calculator leaves out purchase and registration expenses.',
  ],
  [
    'Tax awareness',
    'Reading a repayment statement',
    1,
    'A repayment summary separates principal from interest. The calculator shows these totals so that you can see how much of the repayment goes to each.',
    'These figures are illustrations, with no tax deduction built in. Tax treatment depends on the year, the rules that apply and individual circumstances.',
  ],
] as const;
export function GuideCards({ all = false, skip = -1 }: any) {
  return (
    <div className="grid3">
      {articles
        .map(([cat, t, i], n) =>
          n === skip ? null : (
            <Link to={'blog/' + n} className="guide" key={n}>
              <div className={'photo photo' + i} />
              <small>{cat}</small>
              <h3>{t}</h3>
            </Link>
          ),
        )
        .filter(Boolean)
        .slice(0, all ? articles.length : 3)}
    </div>
  );
}
export function InfoPage({ page, id }: any) {
  const article = page === 'blog' && id !== undefined && articles[+id];
  const text: any = {
    'privacy-policy': [
      'How the demo uses data',
      'Product bookmarks, comparisons, a fictional profile selection and sample enquiry labels are stored in this browser when storage is available. No form is submitted to a provider. Use Reset demo under Profile to remove these selections.',
    ],
    'terms-and-conditions': [
      'Using this preview',
      'Explore fictional product terms, sample scores and simulated applications for demonstration purposes. No payment, account opening, policy issuance or financial transaction takes place.',
    ],
    disclaimer: [
      'Illustrative information',
      'All figures and sample products are fictional. The marks belong to the named providers. Their inclusion does not imply approval or a commercial relationship. This demonstration provides no financial advice, underwriting decisions or quotations.',
    ],
    about: [
      'Vicky Singh Financial Services',
      'Compare sample loans, cards and insurance plans using the same figures across providers. You can explore a credit report, save interesting options and try the enquiry process with a fictional profile.',
    ],
  };
  return (
    <>
      <Title title={article ? article[1] : links[page]} />
      <div className="wrap space stack">
        {page === 'faq' ? (
          <FAQ rows={faqs} />
        ) : article ? (
          <>
            <article className="article">
              <div className={'photo photo' + article[2]} />
              <small>{article[0]} · Vicky Singh editorial demo · Dec 2026 · 1 min read</small>
              <p>{article[3]}</p>
              <p>{article[4]}</p>
            </article>
            <SectionTitle title="Related guides" to="blog" />
            <GuideCards skip={+id} />
          </>
        ) : page === 'blog' ? (
          <GuideCards all />
        ) : (
          <>
            <h2>{text[page][0]}</h2>
            <p className="measure">{text[page][1]}</p>
            <Link className="textlink" to="explore">
              Explore all products
            </Link>
          </>
        )}
        <Link className="textlink" to="contact">
          Contact support
        </Link>
      </div>
    </>
  );
}
export function Contact() {
  const { s, update } = useApp(),
    [mode, setMode] = useState('Callback'),
    [cat, setCat] = useState('personal'),
    [time, setTime] = useState('10 am – 12 pm'),
    [success, setSuccess] = useState(false),
    pr = profiles[s.profile];
  return (
    <>
      <Title
        title="Talk to an expert"
        desc="Preview a callback, email or support enquiry using sample contact details."
      />
      <div className="wrap space detailGrid">
        <aside className="box">
          <h3>How can we help?</h3>
          {[Phone, Mail, MessageSquare].map((Icon, i) => {
            const name = ['Callback', 'Email', 'Enquiry'][i];
            return (
              <button
                key={name}
                className={'option ' + (mode === name ? 'selected' : '')}
                onClick={() => {
                  setMode(name);
                  setSuccess(false);
                }}
              >
                <Icon size={20} />
                {name}
              </button>
            );
          })}
          <p className="fine">Demo only. No messages or phone calls are sent.</p>
          <Link className="textlink" to="faq">
            Browse FAQs
          </Link>
        </aside>
        {success ? (
          <div className="box stack">
            <CheckCircle2 size={36} color="green" />
            <h2>Sample request saved</h2>
            <p>
              {mode} · {label(cat)}
              {mode === 'Callback' ? ' · ' + time : ''}
            </p>
            <Link className="textlink" to="dashboard/enquiries">
              View requests
            </Link>
            <button className="textlink left" onClick={() => setSuccess(false)}>
              Start another request
            </button>
          </div>
        ) : (
          <form
            className="box stack"
            onSubmit={(e) => {
              e.preventDefault();
              update({
                requests: [
                  { name: label(cat), reason: mode + (mode === 'Callback' ? ' · ' + time : '') },
                  ...s.requests,
                ],
              });
              setSuccess(true);
            }}
          >
            <h2>
              {mode === 'Callback'
                ? 'Request a callback'
                : mode === 'Email'
                  ? 'Email support'
                  : 'Product enquiry'}
            </h2>
            <div className="formGrid">
              <label className="field">
                Sample name
                <input value={pr.name} readOnly />
              </label>
              <label className="field">
                Sample phone
                <input readOnly value="+91 98••• ••210" />
              </label>
              <label className="field">
                Sample email
                <input readOnly value={pr.name.split(' ')[0].toLowerCase() + '@example.com'} />
              </label>
              <Select label="Interested in" options={categories} value={cat} onChange={setCat} />
              {mode === 'Callback' && (
                <Select
                  label="Preferred time"
                  value={time}
                  onChange={setTime}
                  options={['10 am – 12 pm', '12 pm – 3 pm', '3 pm – 6 pm']}
                />
              )}
            </div>
            <label className="field">
              Message
              <textarea
                minLength={5}
                maxLength={240}
                required
                defaultValue="I would like help comparing the available options."
              />
            </label>
            <small>Use sample information only. The message is discarded after preview.</small>
            <button className="btn primary left">Save demo request</button>
          </form>
        )}
      </div>
    </>
  );
}
export function Account({ id = 'overview' }: any) {
  const { s, open, update, notice } = useApp(),
    pr = profiles[s.profile];
  const tabs = {
    overview: 'Overview',
    saved: 'Saved products',
    comparisons: 'Comparisons',
    enquiries: 'Enquiries',
    profile: 'Profile',
  };
  return (
    <>
      <Title title="My account" desc={pr.name + ' · Demo profile'} />
      <div className="wrap space stack">
        <Tabs items={tabs} value={id} change={(v: string) => go('dashboard/' + v)} />
        {id === 'overview' && (
          <>
            <div className="grid3">
              {[
                ['Credit score', pr.score, 'score'],
                ['Saved products', s.saved.length, 'dashboard/saved'],
                ['Enquiries', s.requests.length, 'dashboard/enquiries'],
              ].map(([k, n, t]) => (
                <Link key={k} to={String(t)} className="box stat">
                  {k}
                  <h2>{n}</h2>
                </Link>
              ))}
            </div>
            <h3>Recent activity</h3>
            <div className="box">
              <p>
                {s.requests[0]
                  ? s.requests[0].name + ' · ' + s.requests[0].reason
                  : 'No sample requests yet.'}
              </p>
              <p>
                {s.history.length
                  ? s.history.length + ' saved comparisons'
                  : 'Compare two products to save your first comparison.'}
              </p>
              <Link className="textlink" to="contact">
                Contact support
              </Link>
            </div>
          </>
        )}
        {id === 'saved' &&
          (s.saved.length ? (
            <Offers items={s.saved.map(byId)} />
          ) : (
            <p>No products saved. Select the bookmark on a product to save it here.</p>
          ))}
        {id === 'comparisons' &&
          (s.history.length ? (
            s.history.map((ids, i) => (
              <div className="box between wrapRow" key={i}>
                <b>
                  {label(byId(ids[0])!.cat)} · {ids.map((id) => brands[byId(id)!.brand]).join(', ')}
                </b>
                <button
                  className="textlink"
                  onClick={() => {
                    update({ tray: ids });
                    go('compare');
                  }}
                >
                  Open comparison
                </button>
                <button
                  className="textlink"
                  onClick={() => update({ history: s.history.filter((_, j) => j !== i) })}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <p>No saved comparisons yet.</p>
          ))}
        {id === 'enquiries' && (
          <>
            {!s.requests.length && <p>No requests yet. Choose a product to preview an application.</p>}
            {s.requests.map((r, i) => (
              <div key={i} className="box">
                <h3>{r.name}</h3>
                <p>{r.reason} · Enquiry received</p>
                {r.reason === 'Application preview' && (
                  <ol className="steps">
                    {['Enquiry received', 'Under review', 'Documents pending', 'Processing', 'Completed'].map(
                      (x) => (
                        <li key={x}>{x}</li>
                      ),
                    )}
                  </ol>
                )}
                <small>Illustrative status only. Nothing was submitted.</small>
              </div>
            ))}
          </>
        )}
        {id === 'profile' && (
          <div className="box stack">
            <Select
              label="Change demo profile"
              options={Object.fromEntries(profiles.map((p, i) => [i, p.name]))}
              value={s.profile}
              onChange={(v: string) => update({ profile: +v, interest: profiles[+v].interest })}
            />
            <p>
              {pr.city} · {currency(pr.salary)} per month
            </p>
            <button className="textlink left" onClick={() => open('reset')}>
              Reset demo
            </button>
          </div>
        )}
        <div className="between">
          <Link className="textlink" to="explore">
            Browse products
          </Link>
          <button
            className="textlink"
            onClick={() => {
              update({ logged: false });
              go('');
              notice('Signed out of the demo');
            }}
          >
            Sign out
          </button>
        </div>
      </div>
    </>
  );
}
