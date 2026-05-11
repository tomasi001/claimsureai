import ContactForm from '@/components/ContactForm';

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <div className="logo">Claim<span>Sure</span>AI</div>
        <div>
          <a href="#problem">The Problem</a>
          <a href="#solution">How We Help</a>
          <a href="#how">How It Works</a>
          <a href="#contact" className="nav-cta">Free Review</a>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <h1>Get paid correctly for the work your <span>radiologists</span> are already doing</h1>
        <p>ClaimSureAI catches Medicare billing errors before they cost you, reconciles every payment, and recovers revenue your practice is losing.</p>
        <a href="#contact" className="hero-cta">Get Your Free Review</a>
        <div className="hero-sub">No cost. No commitment. We analyse your data and show you what we find.</div>
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stat">
          <div className="stat-num">$5.3B</div>
          <div className="stat-label">Medicare imaging benefits paid annually</div>
        </div>
        <div className="stat">
          <div className="stat-num">10–15%</div>
          <div className="stat-label">Typical radiology claim rejection rate</div>
        </div>
        <div className="stat">
          <div className="stat-num">$45K–$210K</div>
          <div className="stat-label">Annual revenue lost per practice</div>
        </div>
      </div>

      {/* PROBLEM */}
      <div className="problem" id="problem">
        <h2>The revenue you&apos;re losing is invisible</h2>
        <p>Australian radiology practices lose tens of thousands of dollars every year through rejected claims, under-coded studies, and payment gaps. Most practices don&apos;t know the money is missing because no one has time to check every claim against the MBS fee schedule line by line.</p>
        <p>The MBS is too complex — with thousands of item numbers, modifiers, eligibility rules, and request form requirements — and billing teams are too stretched to catch everything. That&apos;s where we come in.</p>
      </div>

      {/* THREE LAYERS */}
      <div className="layers" id="solution">
        <h2>Three layers of billing protection</h2>
        <div className="layers-sub">We slot in alongside your existing workflow — no disruption, no system changes, no extra work for your team.</div>
        <div className="layers-grid">
          <div className="layer-card">
            <div className="layer-icon">✓</div>
            <h3>Pre-Submission Validation</h3>
            <p>We check every claim before it goes to Medicare — catching wrong item numbers, missing modifiers, MRI eligibility errors, and incomplete referral data before they become rejections. Your clean claim rate goes up and your billing team spends less time on rework.</p>
          </div>
          <div className="layer-card">
            <div className="layer-icon">$</div>
            <h3>Payment Reconciliation</h3>
            <p>We compare what Medicare paid against what you billed. Underpayments, partial payments, and claims that were processed but never paid are flagged and recovered. Most practices never check — and that&apos;s where the biggest gaps hide.</p>
          </div>
          <div className="layer-card">
            <div className="layer-icon">↻</div>
            <h3>Rejection Recovery</h3>
            <p>Anything that does get rejected, we handle the rework and resubmission. Revenue that would otherwise be written off or expire at the 2-year Medicare deadline is recovered without burdening your billing team.</p>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="how" id="how">
        <h2>How it works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <div className="step-content">
              <h3>Export your rejection data</h3>
              <p>Your billing team pulls a CSV from your Practice Management System or HPOS. Takes about 5 minutes.</p>
            </div>
          </div>
          <div className="step-line"></div>
          <div className="step">
            <div className="step-num">2</div>
            <div className="step-content">
              <h3>We analyse everything</h3>
              <p>We categorise every rejection, cross-reference against the MBS fee schedule, reconcile payments, and calculate exactly how much recoverable revenue you have.</p>
            </div>
          </div>
          <div className="step-line"></div>
          <div className="step">
            <div className="step-num">3</div>
            <div className="step-content">
              <h3>See your results</h3>
              <p>You get a clear report showing where you&apos;re losing money, how much is recoverable, and the top issues to fix. If we find nothing, you&apos;ve lost nothing.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <h2>Find out what you&apos;re missing</h2>
        <p>Our free one-month review shows you exactly where revenue is leaking. No cost, no obligation — just your data and the truth.</p>
        <a href="#contact" className="cta-btn">Request Your Free Review</a>
      </div>

      {/* CONTACT */}
      <div className="contact" id="contact">
        <h2>Get in touch</h2>
        <p>Leave your details and we&apos;ll be in touch within 24 hours to get started.</p>
        <ContactForm />
      </div>

      {/* FOOTER */}
      <footer>
        <div>ClaimSureAI Pty Ltd &nbsp;|&nbsp; ABN 62 913 093 728 &nbsp;|&nbsp; Sydney, Australia</div>
        <div style={{ marginTop: '8px' }}>
          <a href="#">Privacy Policy</a> &nbsp;|&nbsp; <a href="mailto:claimsureai@gmail.com">claimsureai@gmail.com</a>
        </div>
        <div className="footer-line">&copy; 2026 ClaimSureAI Pty Ltd. All rights reserved.</div>
      </footer>
    </>
  );
}
