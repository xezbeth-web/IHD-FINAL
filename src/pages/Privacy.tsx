import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Scene from '../components/Scene';
import { PageHero, delay } from '../components/ui';
import { breadcrumbs, graph, webPage } from '../lib/schema';
import { Seo } from '../lib/seo';
import { SITE, addressLines } from '../lib/site';

const TITLE = 'Privacy Policy | IHD Philippines';
const DESCRIPTION =
  'How IHD Philippines collects, uses and protects personal information sent through ihd-mnl.com, and your rights under the Data Privacy Act of 2012.';
const PATH = '/privacy';

/** Update whenever the policy text changes. */
const LAST_UPDATED = { iso: '2026-12-03', display: 'December 3, 2026' };

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="policy-link">
    {children}
  </a>
);

const Bullets = ({ items }: { items: ReactNode[] }) => (
  <ul className="space-y-2.5">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3">
        <span className="mt-[0.7em] h-1 w-1 shrink-0 bg-signal" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

// The policy describes what this site actually does. If the contact form, hosting, analytics or
// any embedded third-party service changes, update the matching section and LAST_UPDATED.
const sections: { id: string; title: string; body: ReactNode }[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          This website, ihd-mnl.com, is operated by {SITE.legalName} (“IHD”, “we”, “us”), a technology consultancy
          based in {SITE.address.city}, {SITE.address.region}, {SITE.address.country}. IHD is the personal information
          controller for the information described in this policy.
        </p>
        <p>
          We handle personal information in line with Republic Act No. 10173, the Data Privacy Act of 2012, and its
          implementing rules and regulations.
        </p>
      </>
    )
  },
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    body: (
      <>
        <p>
          You can read every page of this site without giving us any personal information. We collect it only when
          you choose to contact us.
        </p>
        <p>When you send a project brief through the contact form, we receive:</p>
        <Bullets
          items={[
            'Your name and email address',
            'Your company or project name, if you provide it',
            'Your phone or Viber number, if you provide it',
            'The discipline you select and the contents of your message',
            'The address of the page the form was sent from'
          ]}
        />
        <p>
          If you email or call us instead, we receive your email address or phone number and whatever you choose to
          tell us.
        </p>
        <p>
          Please do not include sensitive personal information — such as government ID numbers, or health or financial
          details — in a brief. We do not need it to respond to an enquiry.
        </p>
      </>
    )
  },
  {
    id: 'how-we-use-it',
    title: 'How we use your information',
    body: (
      <>
        <p>We use the information you send us to:</p>
        <Bullets
          items={[
            'Reply to your enquiry and route it to the relevant discipline lead',
            'Understand your project and prepare advice or a proposal you have asked for',
            'Keep a record of our correspondence with you',
            'Protect the contact form against spam and abuse'
          ]}
        />
        <p>
          We process this information because you asked us to respond, and because we have a legitimate interest in
          running and securing our practice. We do not sell your personal information, and we do not use it for
          advertising.
        </p>
      </>
    )
  },
  {
    id: 'cookies-and-storage',
    title: 'Cookies and browser storage',
    body: (
      <>
        <p>This site does not run analytics, advertising or social media tracking, and IHD sets no cookies of its own.</p>
        <p>We store two small entries in your browser. Neither identifies you, and neither is sent to us:</p>
        <Bullets
          items={[
            'A session entry that remembers the opening animation has already played, so it shows only once per visit. It is cleared when you close the tab.',
            'After you send the contact form, the time it was sent, kept on your device so the form cannot be submitted repeatedly within a minute.'
          ]}
        />
        <p>
          The contact form is protected by Google reCAPTCHA. It loads only once you start filling in the form, and it
          may set cookies and collect device and usage information to tell people from bots. That information is
          handled by Google under its own policy (see below).
        </p>
      </>
    )
  },
  {
    id: 'service-providers',
    title: 'Service providers',
    body: (
      <>
        <p>We rely on a small number of providers to run this site. Each receives only what it needs to do its job:</p>
        <Bullets
          items={[
            <>
              <strong>EmailJS</strong> delivers contact form submissions to our inbox.{' '}
              <External href="https://www.emailjs.com/legal/privacy-policy/">EmailJS privacy policy</External>
            </>,
            <>
              <strong>Google reCAPTCHA</strong> checks that a form submission comes from a person.{' '}
              <External href="https://policies.google.com/privacy">Google privacy policy</External>
            </>,
            <>
              <strong>GitHub Pages</strong> hosts this website. Like any web host, GitHub logs visitors’ IP addresses
              and request details for security purposes.{' '}
              <External href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
                GitHub privacy statement
              </External>
            </>
          ]}
        />
        <p>
          These providers may process information on servers outside the Philippines. Beyond them, we share personal
          information only when the law requires it.
        </p>
        <p>
          This site links to other websites, including our social media pages and Google Maps. Their privacy practices
          are their own, and this policy does not cover them.
        </p>
      </>
    )
  },
  {
    id: 'retention-and-security',
    title: 'Retention and security',
    body: (
      <>
        <p>
          We keep enquiry correspondence only for as long as it is needed for the purpose you sent it, for an
          engagement that follows from it, or to meet legal and record-keeping obligations. You can ask us to delete
          it sooner.
        </p>
        <p>
          This site is served over an encrypted (HTTPS) connection, and access to our inbox and records is limited to
          the people who need it. No method of transmission or storage is completely secure, so we cannot guarantee
          absolute security.
        </p>
      </>
    )
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>Under the Data Privacy Act of 2012, you have the right to:</p>
        <Bullets
          items={[
            'Be informed about how your personal information is processed',
            'Access the personal information we hold about you',
            'Object to its processing, or withdraw consent you have given',
            'Have inaccurate or incomplete information corrected',
            'Have your information erased or blocked',
            'Obtain a copy of your information in a commonly used electronic format',
            'Be indemnified for damages caused by inaccurate, unlawfully obtained or unauthorised use of your information',
            'Lodge a complaint with the National Privacy Commission'
          ]}
        />
        <p>
          To exercise any of these rights, contact us using the details below. We may need to confirm your identity
          before acting on a request. You can also reach the{' '}
          <External href="https://privacy.gov.ph">National Privacy Commission</External> directly.
        </p>
      </>
    )
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy when the site or our practices change. The current version is always published on
        this page, with the date it was last updated shown at the top.
      </p>
    )
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <>
        <p>For questions about this policy, or to make a request about your personal information:</p>
        <dl className="divide-y divide-white/10 border-y border-white/10">
          <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="label pt-1">Email</dt>
            <dd>
              <a href={`mailto:${SITE.email}?subject=Privacy%20request`} className="policy-link">
                {SITE.email}
              </a>
            </dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="label pt-1">Phone</dt>
            <dd>
              <a href={`tel:${SITE.phoneE164}`} className="policy-link">
                {SITE.phoneDisplay}
              </a>
            </dd>
          </div>
          <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="label pt-1">Office</dt>
            <dd>
              {SITE.legalName}
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        <p>
          For anything else, use the <Link to="/contact" className="policy-link">contact page</Link>.
        </p>
      </>
    )
  }
];

const Privacy = () => (
  <>
    <Seo
      title={TITLE}
      description={DESCRIPTION}
      path={PATH}
      jsonLd={graph(
        webPage('WebPage', PATH, TITLE, DESCRIPTION, { dateModified: LAST_UPDATED.iso }),
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: PATH }
        ])
      )}
    />

    <PageHero
      eyebrow="Legal"
      trail={[
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: PATH }
      ]}
      title="Privacy Policy"
      lead="What personal information this website collects, why we collect it, who helps us process it, and the rights you have over it."
      compact
      stack={false}
    >
      <p className="label mt-8">
        Last updated <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.display}</time>
      </p>
    </PageHero>

    {/* A long reading page: no full-viewport fit and no stacking, just an ordinary scrolling section. */}
    <Scene tone="alt" full={false} stack={false} aria-label="Privacy policy">
      <div className="container-site grid gap-12 pb-24 pt-16 md:pt-20 lg:grid-cols-12 lg:gap-x-16">
        <nav aria-label="On this page" className="hidden lg:col-span-4 lg:block" data-rv style={delay(100)}>
          <div className="sticky top-28">
            <p className="label mb-5 text-ink-secondary">On this page</p>
            <ol className="border-l border-white/10">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px flex gap-4 border-l border-transparent py-2 pl-5 text-sm font-light text-ink-secondary transition-colors hover:border-signal hover:text-ink"
                  >
                    <span className="font-mono text-[11px] leading-[1.9] text-ink-muted">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="max-w-2xl lg:col-span-8" data-rv style={delay(200)}>
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-heading`}
              className="scroll-mt-28 border-t border-white/10 py-10 first:border-t-0 first:pt-0 last:pb-0"
            >
              <p className="mb-3 font-mono text-xs text-signal">{String(i + 1).padStart(2, '0')}</p>
              <h2 id={`${s.id}-heading`} className="mb-6 font-display text-2xl font-light tracking-tight text-ink md:text-[1.75rem]">
                {s.title}
              </h2>
              <div className="policy-body">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </Scene>
  </>
);

export default Privacy;
