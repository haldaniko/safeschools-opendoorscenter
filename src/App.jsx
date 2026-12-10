import { useState } from 'react';

const paypalDonationUrl = 'https://www.paypal.com/ncp/payment/DDBAX4ASJ84UW';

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

function DonationCard({ amount, description }) {
  const [monthly, setMonthly] = useState(false);

  return (
    <article className="donation-card">
      <a
        className="amount-button"
        href={paypalDonationUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Donate $${amount} or more${monthly ? ' monthly' : ''} with PayPal`}
      >
        <span>Donate</span><strong>${amount}+</strong>
      </a>
      <p>{description}</p>
      <label>
        <input type="checkbox" checked={monthly} onChange={(event) => setMonthly(event.target.checked)} />
        <span>
          <b>Monthly</b>
          Help keep support available when the next child needs it.
          <small>Confirm monthly giving in PayPal.</small>
        </span>
      </label>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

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
                <img src="/assets/hand-heart.svg" alt="" />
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
              {donationOptions.map((option) => <DonationCard key={option.amount} {...option} />)}
            </div>
          </div>
          <div className="join-bar">
            <div className="container join-bar__inner">
              <a className="join-button" href={paypalDonationUrl} target="_blank" rel="noopener noreferrer">Join us</a>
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
              <img className="approach-map__art" src="/assets/anti-bullying-community-cycle.png" alt="School, students, parents and teachers connected around a school community" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <a className="footer-logo" href="#top" aria-label="Back to top"><img src="/assets/safe-at-school-logo-white.svg" alt="Open Doors to Safe Schools" /></a>
          <p>Every child deserves a school where they can belong.</p>
          <div className="footer-contact">
            <a href="mailto:info@opendoorscenter.eu">info@opendoorscenter.eu</a>
            <a
              className="vision-network-badge"
              href="https://network.unitedvision.fi/foundation-situational-center-open-doors"
              title="See what Vision Network verified"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://network.unitedvision.fi/assets/img/verified-on-vision-network.svg"
                width="220"
                height="56"
                alt="Verified organisation on Vision Network"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </footer>

    </>
  );
}

export default App;
