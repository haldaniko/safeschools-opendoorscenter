import { useEffect, useState } from 'react';

const navItems = [
  ['#donate', 'Help make a school safer'],
  ['#approach', 'See how our approach works'],
  ['#why', 'Why Open Doors?'],
];

const donationOptions = [
  { amount: 25, description: 'Help children facing bullying regain their confidence, sense of safety and belonging.' },
  { amount: 50, description: 'Help provide individual psychological support and practical tools for a child experiencing bullying.' },
  { amount: 500, description: 'Help transform an entire school community by equipping children, parents and teachers to break the cycle of bullying.' },
];

function Navigation({ className, label, onNavigate }) {
  return (
    <nav className={className} aria-label={label}>
      {navItems.map(([href, text]) => <a key={href} href={href} onClick={onNavigate}>{text}</a>)}
    </nav>
  );
}

function DonationCard({ amount, description, onSelect }) {
  return (
    <article className="donation-card">
      <button className="amount-button" type="button" onClick={() => onSelect(amount)}>
        <span>Donate</span><strong>${amount}+</strong>
      </button>
      <p>{description}</p>
      <span className="donation-card__hint">Continue securely with PayPal</span>
    </article>
  );
}

function PayPalHostedButton({ selectedAmount }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = document.getElementById('paypal-container-DDBAX4ASJ84UW');

    if (!container || container.dataset.paypalRendered === 'true') return;
    if (!window.paypal?.HostedButtons) {
      setFailed(true);
      return;
    }

    const handleFailure = () => {
      container.dataset.paypalRendered = 'false';
      setFailed(true);
    };

    container.dataset.paypalRendered = 'true';
    try {
      Promise.resolve(
        window.paypal.HostedButtons({ hostedButtonId: 'DDBAX4ASJ84UW' }).render('#paypal-container-DDBAX4ASJ84UW'),
      ).catch(handleFailure);
    } catch {
      handleFailure();
    }
  }, []);

  return (
    <div className="paypal-checkout container" id="paypal-donate">
      <div className="paypal-checkout__copy">
        <p className="eyebrow eyebrow--yellow">Secure checkout</p>
        <h3>Complete your donation with PayPal</h3>
        <p>
          {selectedAmount
            ? `$${selectedAmount}+ is your giving guide. Please confirm the final amount in the PayPal form.`
            : 'Choose or enter your donation amount in the PayPal form.'}
        </p>
      </div>
      <div className="paypal-checkout__button">
        <div id="paypal-container-DDBAX4ASJ84UW" />
        {failed && <p role="alert">PayPal could not load. Please refresh the page or try again later.</p>}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selection, setSelection] = useState(null);

  const selectDonation = (amount) => {
    setSelection(amount);
    window.requestAnimationFrame(() => {
      document.getElementById('paypal-donate')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <a className="brand brand--header" href="#top" aria-label="Safe at School home">
          <img src="/assets/safe-at-school-logo.png" alt="Open Doors to Safe Schools" />
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((open) => !open)}>
          <span></span><span></span><span></span><span className="sr-only">Open menu</span>
        </button>
        <Navigation className={`main-nav${menuOpen ? ' is-open' : ''}`} label="Primary navigation" onNavigate={() => setMenuOpen(false)} />
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__content container">
            <div className="hero__copy">
              <p className="eyebrow">A child only gets one childhood</p>
              <h1 id="hero-title">School should<br />feel safe.<br />For every child.</h1>
              <p className="hero__lead">For a child who has already lost everything familiar, bullying turns school into another place of fear.</p>
              <p>While politicians debate Ukraine’s tomorrow, children are struggling to get through today. Political decisions can take years.</p>
              <p>Help us work with children, parents, teachers and schools to stop bullying so that every child can learn without fear.</p>
            </div>
            <aside className="hero__action" aria-label="Donation call to action">
              <p>Support a tested anti-bullying approach developed through FSCOD’s direct work with children, families and schools in Bulgaria.</p>
              <div className="donation-icon" aria-hidden="true">
                <span>○</span><span>○</span><span>○</span>
                <svg viewBox="0 0 90 76"><path d="M11 24 45 10l34 14v38L45 75 11 62Z" /><path d="m11 24 34 14 34-14M45 38v37M27 16l34 14" /><path d="M28 48c0-9 13-10 17-2 4-8 17-7 17 2 0 8-17 17-17 17S28 56 28 48Z" /></svg>
              </div>
              <a className="text-cta" href="#donate">Donate today</a>
            </aside>
          </div>
        </section>

        <section className="why section section--navy" id="why" aria-labelledby="why-title">
          <div className="container section-topbar">
            <img className="section-logo" src="/assets/safe-at-school-logo-white.svg" alt="Open Doors to Safe Schools" />
            <Navigation className="section-nav" label="Section navigation" />
          </div>
          <div className="container why__grid">
            <img className="why__image" src="/assets/classroom-program.jpg" alt="Children learning together in a bright classroom" />
            <div className="why__copy">
              <p className="eyebrow eyebrow--yellow">Protection begins with belonging</p>
              <h2 id="why-title">Why<br />Open Doors?</h2>
              <p>Foundation Situational Center Open Doors was created in 2022 in response to the displacement caused by the war in Ukraine. What began as emergency assistance evolved into long-term work in education, mental health, integration and child protection.</p>
              <p>Working directly inside communities and schools showed us something important: getting a child into school is only the first step. A child also has to feel safe enough to stay, learn, make friends and belong.</p>
              <p className="accent-copy">FSCOD has a documented history of UNICEF-supported educational programs, anti-bullying activities and school partnerships. That is the work behind Safe at School.</p>
            </div>
          </div>
        </section>

        <section className="impact" aria-label="Our impact">
          <div className="container impact__grid">
            <article><strong>480+</strong><span>Children reached through<br />anti-bullying activities</span></article>
            <article><strong>10</strong><span>Schools supported through<br />educational mediation</span></article>
            <article><strong>120+</strong><span>Individual psychological support consultations in response to reported bullying</span></article>
          </div>
        </section>

        <section className="donate" id="donate" aria-labelledby="donate-title">
          <div className="container donate__intro">
            <div><p className="eyebrow">We know how to help</p><h2 id="donate-title">Help us reach<br />the next child.</h2></div>
            <p>Your gift supports FSCOD’s anti-bullying and school-inclusion work in Bulgaria.</p>
          </div>
          <div className="donation-panel">
            <div className="donation-grid" role="group" aria-label="Choose a donation amount">
              {donationOptions.map((option) => <DonationCard key={option.amount} {...option} onSelect={selectDonation} />)}
            </div>
            <PayPalHostedButton selectedAmount={selection} />
          </div>
          <div className="join-bar">
            <div className="container join-bar__inner">
              <a className="join-button" href="mailto:info@opendoorscenter.eu?subject=Safe%20at%20School%20support">Join us</a>
              <p>Become part / ambassador / activist</p>
            </div>
          </div>
        </section>

        <section className="approach section section--navy" id="approach" aria-labelledby="approach-title">
          <div className="container"><img className="section-logo" src="/assets/safe-at-school-logo-white.svg" alt="Open Doors to Safe Schools" /></div>
          <div className="container approach__grid">
            <div className="approach__copy">
              <p className="eyebrow eyebrow--yellow">Change needs the whole community</p>
              <h2 id="approach-title">Our synergistic<br />approach:</h2>
              <p>We build our interventions around the roles and responsibilities that students, parents, teachers, and the school environment play in the cycle of bullying behavior.</p>
            </div>
            <div className="approach-map" aria-label="School, students, parents and teachers working together">
              <div className="role role--school">School</div><div className="role role--students">Students</div><div className="role role--teachers">Teachers</div><div className="role role--parents">Parents</div>
              <div className="approach-map__center" aria-hidden="true"><svg viewBox="0 0 160 130"><rect x="12" y="18" width="136" height="94" rx="8" /><circle cx="59" cy="49" r="11" /><path d="m24 98 37-34 25 21 17-17 35 30Z" /></svg></div>
              <span className="flow flow--top">→</span><span className="flow flow--right">↓</span><span className="flow flow--bottom">←</span><span className="flow flow--left">↑</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <a className="footer-logo" href="#top" aria-label="Back to top"><img src="/assets/safe-at-school-logo-white.svg" alt="Open Doors to Safe Schools" /></a>
          <p>Every child deserves a school where they can belong.</p>
          <a href="mailto:info@opendoorscenter.eu">info@opendoorscenter.eu</a>
        </div>
      </footer>

    </>
  );
}

export default App;
