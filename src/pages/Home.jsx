import React from "react";
import healthHiveLogo from "../assets/healthhive-logo.jpg";
import { useAppContext } from "../context/contextApi.jsx";
import PhotoSlider, { PhotoStrip } from "../components/PhotoSlider.jsx";
import "./Home.css";
import {
  IconFlame,
  IconDumbbell,
  IconScale,
  IconSalad,
  IconLocation,
  IconPill,
  IconBolt,
  IconArrowRight,
  IconArrowDown,
  IconSun,
  IconMoon,
} from "../components/Icons.jsx";

const features = [
  {
    icon: IconFlame,
    title: "Calorie Tracker",
    description: "Log every meal against a searchable food database and hold a daily target.",
  },
  {
    icon: IconDumbbell,
    title: "Workout Tracker",
    description: "Record exercises, sets, reps and load. Burn is calculated per session.",
  },
  {
    icon: IconScale,
    title: "BMI Calculator",
    description: "Get your index, category and the healthy weight range for your height.",
  },
  {
    icon: IconSalad,
    title: "Diet Planner",
    description: "Structured meal plans built around cutting, maintaining or bulking.",
  },
  {
    icon: IconLocation,
    title: "Gym Finder",
    description: "Browse nearby gyms with equipment lists, trainers, pricing and reviews.",
  },
  {
    icon: IconPill,
    title: "Protein Guide",
    description: "Dial in your daily protein target and compare whey and isolate products.",
  },
  {
    icon: IconBolt,
    title: "Creatine Guide",
    description: "Loading versus maintenance dosing, plus a side-by-side product breakdown.",
  },
];

const stats = [
  { value: "7", label: "Training & nutrition tools" },
  { value: "500+", label: "Foods in the database" },
  { value: "3", label: "Goal-based diet protocols" },
  { value: "100%", label: "Free, no card required" },
];

const protocol = [
  {
    step: "01",
    title: "Set your baseline",
    body: "Enter height, weight, age and activity level. HealthHive computes your BMI, maintenance calories and protein floor.",
  },
  {
    step: "02",
    title: "Pick your protocol",
    body: "Choose fat loss, recomposition or mass gain. Your calorie target and meal plan adjust to match the goal.",
  },
  {
    step: "03",
    title: "Log and adjust",
    body: "Track meals and sessions daily. Dashboard analytics expose what is working so you can correct course early.",
  },
];

const tickerItems = [
  "Calories",
  "Workouts",
  "Macros",
  "BMI",
  "Protein",
  "Creatine",
  "Hydration",
  "Gyms",
];

function Home({ onGetStarted, onLogin }) {
  const { theme, toggleTheme } = useAppContext();
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="landing">
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <div className="landing-brand">
            <img src={healthHiveLogo} alt="" className="landing-brand-mark" />
            <span className="landing-brand-name">HealthHive</span>
          </div>

          <nav className="landing-nav-links" aria-label="Sections">
            <button onClick={() => scrollToId("toolkit")}>Toolkit</button>
            <button onClick={() => scrollToId("protocol")}>Protocol</button>
            <button onClick={() => scrollToId("start")}>Get started</button>
          </nav>

          <div className="landing-nav-actions">
            {toggleTheme && (
              <button
                className="icon-toggle"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? <IconSun size={17} /> : <IconMoon size={17} />}
              </button>
            )}
            <button className="btn btn-ghost btn-sm" onClick={onLogin}>
              Log in
            </button>
            <button className="btn btn-primary btn-sm" onClick={onGetStarted}>
              Start free
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <PhotoSlider />
        <div className="hero-grid" aria-hidden="true"></div>

        <div className="hero-inner">
          <p className="eyebrow hero-eyebrow hero-animate-enter" style={{ animationDelay: "150ms" }}>Your personal wellness hub</p>

          <h1 className="display display-xl hero-title">
            <span className="hero-animate-enter inline" style={{ animationDelay: "600ms" }}>Train</span>{" "}
            <span className="hero-animate-enter inline" style={{ animationDelay: "1000ms" }}>hard.</span>
            <br />
            <span className="hero-animate-enter inline" style={{ animationDelay: "1400ms" }}>Eat</span>{" "}
            <span className="hero-animate-enter inline" style={{ animationDelay: "1800ms" }}>right.</span>
            <br />
            <em className="hero-animate-enter inline" style={{ animationDelay: "2200ms" }}>Live</em>{" "}
            <em className="hero-animate-enter inline" style={{ animationDelay: "2600ms" }}>strong.</em>
          </h1>

          <div className="hero-body">
            <p className="hero-animate-enter" style={{ animationDelay: "2800ms" }}>
              Calories, workouts, macros, BMI and hydration — tracked in one
              dashboard instead of five apps and a notes file. Set a goal, log the
              work, watch the numbers improve.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg hero-animate-enter" style={{ animationDelay: "3100ms" }} onClick={onGetStarted}>
                Start free
                <IconArrowRight size={16} />
              </button>
              <button className="btn btn-secondary btn-lg hero-animate-enter" style={{ animationDelay: "3300ms" }} onClick={() => scrollToId("toolkit")}>
                See the toolkit
                <IconArrowDown size={16} />
              </button>
            </div>
            <p className="hero-fineprint hero-animate-enter" style={{ animationDelay: "3600ms" }}>No card. No trial timer. Nothing to cancel.</p>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((pass) => (
            <div className="ticker-group" key={pass}>
              {tickerItems.map((item) => (
                <span className="ticker-item" key={`${pass}-${item}`}>
                  {item}
                  <span className="ticker-dot">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="stat-band">
        <div className="section-shell stat-band-inner">
          {stats.map((s) => (
            <div className="stat-band-item" key={s.label}>
              <span className="display display-md stat-band-value tnum">{s.value}</span>
              <span className="stat-band-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery-band" aria-labelledby="gallery-heading">
        <div className="section-shell">
          <div className="gallery-band-head">
            <p className="eyebrow">Where the work happens</p>
            <h2 className="display display-md" id="gallery-heading">
              Iron, concrete, <em>repetition.</em>
            </h2>
          </div>
        </div>
        <PhotoStrip />
      </section>

      <section className="section" id="toolkit">
        <div className="section-shell">
          <div className="section-head">
            <p className="eyebrow">The toolkit</p>
            <h2 className="display display-lg">
              Seven tools.
              <br />
              <span className="display-outline">One dashboard.</span>
            </h2>
            <p className="section-lede">
              Every tool feeds the same profile, so your calorie target, protein
              floor and training load always agree with each other.
            </p>
          </div>

          <div className="toolkit-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <button
                  className="tool-card"
                  key={feature.title}
                  onClick={onGetStarted}
                  style={{ "--i": index }}
                >
                  <span className="tool-card-index tnum">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="tool-card-icon">
                    <Icon size={22} />
                  </span>
                  <span className="tool-card-title">{feature.title}</span>
                  <span className="tool-card-body">{feature.description}</span>
                  <span className="tool-card-arrow">
                    <IconArrowRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="protocol">
        <div className="section-shell">
          <div className="section-head">
            <p className="eyebrow">The protocol</p>
            <h2 className="display display-lg">
              Three steps to<br />a real baseline
            </h2>
          </div>

          <ol className="protocol-list">
            {protocol.map((item) => (
              <li className="protocol-item" key={item.step}>
                <span className="display protocol-step tnum">{item.step}</span>
                <div className="protocol-copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta" id="start">
        <div className="section-shell cta-inner">
          <h2 className="display display-lg cta-title">
            Stop guessing.
            <br />
            <em>Start tracking.</em>
          </h2>
          <p className="cta-body">
            Build your profile in about a minute and get your calorie target,
            protein floor and first meal plan on the spot.
          </p>
          <div className="cta-actions">
            <button className="btn btn-primary btn-lg" onClick={onGetStarted}>
              Create your account
              <IconArrowRight size={16} />
            </button>
            <button className="btn btn-ghost btn-lg" onClick={onLogin}>
              I already have one
            </button>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="section-shell landing-footer-inner">
          <div className="landing-brand">
            <img src={healthHiveLogo} alt="" className="landing-brand-mark" />
            <span className="landing-brand-name">HealthHive</span>
          </div>
          <p className="landing-footer-tag">Train better. Eat smart. Live strong.</p>
          <p className="landing-footer-meta">HealthHive v1.0 — demo build</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
