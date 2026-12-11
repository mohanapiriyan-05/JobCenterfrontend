import { useState } from "react";

/**
 * Creative JOB CENTER PLUS homepage hero.
 * Drop-in React component; no external images or extra packages required.
 * Keeps the onSearch({ keyword, location }) callback contract.
 */
export default function Hero({ onSearch = () => {} }) {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("Kilinochchi, Sri Lanka");
  const [searchMessage, setSearchMessage] = useState("");

  function runSearch(nextKeyword = keyword) {
    const searchData = { keyword: nextKeyword.trim(), location: location.trim() };
    onSearch(searchData);
    setSearchMessage(`Searching for ${searchData.keyword || "all jobs"} in ${searchData.location || "all locations"}. Connect your vacancies database to display live results.`);
    if (typeof document !== "undefined") {
      const reducedMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("jcp-search")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  }

  const waVacancies = "https://wa.me/94760602121?text=" + encodeURIComponent("Hello JOB CENTER PLUS, please share the latest available job vacancies and application details.");
  const waEmployers = "https://wa.me/94760602121?text=" + encodeURIComponent("Hello JOB CENTER PLUS, our organization would like to discuss recruitment support and employment opportunities.");

  return (
    <section className="jcp-creative" aria-label="JOB CENTER PLUS employment services">
      <style>{styles}</style>
      <div className="jcp-c-shell">
        <header className="jcp-c-header">
          <a className="jcp-c-brand" href="#jcp-home" aria-label="JOB CENTER PLUS homepage">
            <span className="jcp-c-mark" aria-hidden="true"><svg viewBox="0 0 44 44" fill="none"><rect width="44" height="44" rx="14" fill="currentColor"/><path d="M13 29V14h16M21 14v16h10" stroke="#F4F7EE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><circle cx="31" cy="13" r="3" fill="#D4F36B"/></svg></span>
            <span className="jcp-c-wordmark">JOB CENTER <b>PLUS</b><small>KILINOCHCHI · SRI LANKA</small></span>
          </a>
          <nav className="jcp-c-nav" aria-label="Main navigation"><a href="#jcp-services">What we do</a><a href="#jcp-search">Find a job</a><a className="jcp-c-nav-cta" href="https://wa.me/94760602121" target="_blank" rel="noopener noreferrer">Talk to our team <span>↗</span></a></nav>
        </header>

        <section className="jcp-c-event" aria-label="Job Fair 2026 completed event">
          <div className="jcp-c-event-stamp"><span className="jcp-c-event-dot"/> EVENT RECAP <i>·</i> JOB FAIR 2026</div>
          <div className="jcp-c-event-main"><div><h2>One community.<br/><em>More possibilities.</em></h2><p>Thank you to the job seekers, employers, volunteers and supporters who joined us in Kilinochchi.</p></div><div className="jcp-c-event-date"><strong>18</strong><span><b>OCTOBER</b><small>2026 · COMPLETED</small></span></div></div>
          <div className="jcp-c-event-footer"><span>CO-OPERATIVE HALL · KILINOCHCHI</span><span>THE EVENT HAS ENDED — OUR WORK CONTINUES <b>↗</b></span></div>
        </section>

        <main id="jcp-home" className="jcp-c-hero">
          <div className="jcp-c-copy">
            <div className="jcp-c-eyebrow"><span/> A BETTER WAY TO FIND YOUR NEXT STEP</div>
            <h1>Your future<br/>isn’t <span>one-size-</span><br/><em>fits-all.</em></h1>
            <p className="jcp-c-intro">Find opportunities that fit your skills, your goals and your life. We help job seekers connect with employers and take confident steps towards work.</p>
            <div className="jcp-c-hero-actions"><a className="jcp-c-primary" href="#jcp-search">Explore opportunities <span>↗</span></a><a className="jcp-c-text-link" href={waVacancies} target="_blank" rel="noopener noreferrer">Ask about vacancies <span>↗</span></a></div>
            <div className="jcp-c-trust"><span className="jcp-c-trust-mark">✳</span><span><b>Community-focused support</b><small>A charitable initiative by Kili People</small></span></div>
          </div>
          <div className="jcp-c-art" aria-label="Illustrated career journey">
            <div className="jcp-c-art-grid"/><div className="jcp-c-sun"/><div className="jcp-c-orbit jcp-c-orbit-a"/><div className="jcp-c-orbit jcp-c-orbit-b"/>
            <div className="jcp-c-big-number">01<span>/ NEXT STEP</span></div>
            <div className="jcp-c-float jcp-c-float-top"><span className="jcp-c-float-ico">↗</span><div><small>YOUR JOURNEY</small><b>Starts with a search</b></div></div>
            <div className="jcp-c-profile-card"><div className="jcp-c-profile-head"><span>CAREER MATCH</span><span className="jcp-c-live-dot" aria-hidden="true"/> <span className="jcp-c-profile-menu">•••</span></div><div className="jcp-c-profile-title">Your skills.<br/><em>Your next move.</em></div><p>Small steps can lead to big change.</p><div className="jcp-c-match-row"><span className="jcp-c-match-icon">⌕</span><div><b>Discover opportunities</b><small>Start with the role you want</small></div><strong>01</strong></div><div className="jcp-c-match-row"><span className="jcp-c-match-icon jcp-c-match-icon-lime">↗</span><div><b>Connect with employers</b><small>Find the right next step</small></div><strong>02</strong></div><div className="jcp-c-profile-bottom"><span/><b>KEEP MOVING FORWARD</b><span>✳</span></div></div>
            <div className="jcp-c-float jcp-c-float-bottom"><div className="jcp-c-mini-avatars"><i>J</i><i>+</i><i>↗</i></div><div><b>People first.</b><small>Possibilities always.</small></div></div>
            <div className="jcp-c-side-note">ROOTED IN KILINOCHCHI <span>✳</span></div>
          </div>
        </main>

        <section id="jcp-search" className="jcp-c-search-wrap" aria-label="Search job opportunities">
          <div className="jcp-c-search-head"><div><span>LET’S FIND YOUR FIT</span><h2>What are you looking for?</h2></div><p>Search by job role and location.</p></div>
          <form className="jcp-c-search" role="search" aria-label="Search jobs" onSubmit={(event) => { event.preventDefault(); runSearch(); }}>
            <label className="jcp-c-field"><span className="jcp-c-field-icon">⌕</span><span className="jcp-c-field-copy"><small>JOB TITLE OR KEYWORD</small><input name="keyword" type="search" placeholder="e.g. Sales, Accounts, Driver" value={keyword} onChange={(event) => setKeyword(event.target.value)}/></span></label>
            <label className="jcp-c-field jcp-c-location"><span className="jcp-c-field-icon">⌖</span><span className="jcp-c-field-copy"><small>PREFERRED LOCATION</small><input name="location" type="text" placeholder="City or country" value={location} onChange={(event) => setLocation(event.target.value)}/></span></label>
            <button className="jcp-c-search-btn" type="submit">Search jobs <span>↗</span></button>
          </form>
          <div className="jcp-c-popular"><span>POPULAR SEARCHES</span>{["Sales", "Accounts", "Driver", "Typing"].map((term) => <button type="button" key={term} onClick={() => { setKeyword(term); runSearch(term); }}>{term} <span>↗</span></button>)}</div>
        </section>

        <section id="jcp-services" className="jcp-c-services" aria-label="JOB CENTER PLUS services">
          <div className="jcp-c-section-title"><div><span>HOW WE CAN HELP</span><h2>Make your next move count.</h2></div><p>Whether you’re looking for work or looking for talent, let’s take the next step together.</p></div>
          <div className="jcp-c-service-grid">
            <a className="jcp-c-service jcp-c-service-blue" href={waVacancies} target="_blank" rel="noopener noreferrer"><div className="jcp-c-service-top"><span>01 / JOB SEEKERS</span><i>↗</i></div><div className="jcp-c-service-icon">⌕</div><h3>Your next opportunity.</h3><p>Ask about current vacancies and the steps to apply.</p><b>Explore opportunities <span>↗</span></b></a>
            <a className="jcp-c-service jcp-c-service-lime" href={waEmployers} target="_blank" rel="noopener noreferrer"><div className="jcp-c-service-top"><span>02 / EMPLOYERS</span><i>↗</i></div><div className="jcp-c-service-icon">↗</div><h3>Meet your next hire.</h3><p>Talk to us about recruitment needs and local talent.</p><b>Connect with our team <span>↗</span></b></a>
            <div className="jcp-c-service jcp-c-service-cream"><div className="jcp-c-service-top"><span>03 / OUR PURPOSE</span><i>✳</i></div><div className="jcp-c-service-icon">✳</div><h3>People before everything.</h3><p>Building pathways to opportunity through community-focused support.</p><b>Kili People initiative</b></div>
          </div>
        </section>
        <footer className="jcp-c-footer"><div className="jcp-c-footer-brand"><span className="jcp-c-footer-mark">+</span><span><b>JOB CENTER PLUS</b><small>A charitable initiative by Kili People</small></span></div><p>Connecting people. Creating possibilities.</p><a href="https://wa.me/94760602121" target="_blank" rel="noopener noreferrer">076 060 2121 <span>↗</span></a></footer>
      </div>
    </section>
  );
}

const styles = `
.jcp-creative{--navy:#102b36;
--navy2:#163c46;
--blue:#2f6674;
--lime:#d4f36b;
--paper:#f5f4ee;
--muted:#647781;
isolation:isolate;
overflow:hidden;
background:var(--paper);
color:var(--navy);
