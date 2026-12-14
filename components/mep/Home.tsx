import {
  mepFooter,
  mepServices,
  mepSocial,
  mepStats,
} from "@/lib/mep";
import { MepContact } from "./Contact";
import { MepHeader } from "./Header";
import { MepProjects } from "./Projects";

export function MepHome() {
  return (
    <div id="top" className="mep">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#15110f] focus:px-4 focus:py-2 focus:text-[#fff8ec]"
      >
        Skip to content
      </a>
      <MepHeader />
      <main>
        <section className="mep-hero">
          <div className="mep-hero-stage" aria-hidden>
            <div className="mep-hero-card" />
            <img
              src="/mep/f4eecfc5de8d8001.png"
              alt=""
              width={519}
              height={502}
              className="mep-hero-coil"
            />
            <div className="mep-hero-pipe-wrap">
              <div className="mep-hero-pipe-rot">
                <div className="mep-hero-pipe-box">
                  <img src="/mep/3c87ec3ad8c8876b.png" alt="" />
                </div>
              </div>
            </div>
            <img
              src="/mep/c6dbf293210f6ed1.png"
              alt=""
              width={217}
              height={149}
              className="mep-hero-tape"
            />
            <div className="mep-hero-edge-mask" />
          </div>
          <div className="mep-hero-accent-top" aria-hidden>
            <img src="/mep/502df24e8433e9db.png" alt="" />
          </div>
          <div className="mep-hero-accent-bot" aria-hidden>
            <img src="/mep/502df24e8433e9db.png" alt="" />
          </div>

          <div className="mep-hero-copy">
            <div className="mep-hero-text">
              <div className="mep-hero-lead">
                <p className="mep-kicker">
                  Y E S A R M E P · A Y E S A R G R O U P C O M P A N Y
                </p>
                <h1>MECHANICAL. ELECTRICAL. PLUMBING. DONE RIGHT.</h1>
              </div>
              <p className="mep-body mep-hero-sub">
                YESAR MEP DESIGNS, INSTALLS, AND MAINTAINS THE SYSTEMS THAT KEEP
                BUILDINGS RUNNING ENGINEERED TO CODE, BUILT FOR EFFICIENCY, AND
                BACKED BY THE FULL STRENGTH OF YESAR GROUP.
              </p>
            </div>
            <div className="mep-hero-actions">
              <a href="#contact" className="mep-solid mep-solid-lg">
                REQUEST A QUOTE
              </a>
              <a href="#projects" className="mep-line mep-line-hero">
                VIEW OUR PROJECTS
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="mep-about">
          <div className="mep-about-copy">
            <div className="mep-about-text">
              <div className="mep-about-head">
                <p className="mep-kicker">A B O U T U S</p>
                <h2 className="mep-h2 mep-h2-tight">
                  Bridging suppliers and markets, reliably
                </h2>
              </div>
              <div className="mep-about-paras">
                <p className="mep-body">
                  Yesar Trading manages the sourcing, import, and distribution of
                  goods that keep industries and households running — from raw
                  materials to finished consumer products.
                </p>
                <p className="mep-body">
                  Every project is backed by the full strength of Yesar Group—
                  giving our clients access to in-house engineering,
                  manufacturing, and logistics support that most contractors
                  simply don&apos;t have.
                </p>
              </div>
            </div>
            <a href="#services" className="mep-line">
              LEARN MORE
            </a>
          </div>
          <div className="mep-about-media">
            <img
              src="/mep/de2c7417aa95f43d.png"
              alt="MEP engineer inspecting overhead building piping"
              width={730}
              height={487}
            />
          </div>
        </section>

        <section className="mep-stats-bar" aria-label="MEP figures">
          <div className="mep-stats">
            {mepStats.map((stat) => (
              <div key={stat.label} className="mep-stat-item">
                <p className="mep-stat">{stat.value}</p>
                <p className="mep-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="mep-services">
          <div className="mep-services-head">
            <h2 className="mep-h2">
              Full-scope MEP, from design
              <br />
              to maintenance
            </h2>
            <a href="#contact" className="mep-line">
              VIEW ALL SERVICES
            </a>
          </div>
          <div className="mep-services-grid">
            {mepServices.map((service) => (
              <article key={service.index} className="mep-service-card">
                <div className="mep-service-head">
                  <p className="mep-service-index">{service.index}</p>
                  <h3 className="mep-service-title">{service.title}</h3>
                </div>
                <p className="mep-body">{service.body}</p>
              </article>
            ))}
          </div>
        </section>

        <MepProjects />

        <MepContact />
      </main>

      <footer className="mep-footer">
        <div className="mep-footer-inner">
          <div className="mep-footer-top">
            <div className="mep-footer-brand">
              <div className="mep-footer-lockup">
                <img
                  src="/mep/45e8140c748ff0e9.svg"
                  alt=""
                  width={49.104}
                  height={42.436}
                />
                <span>
                  <strong>YESAR</strong>
                  BUSINESS GROUP
                </span>
              </div>
              <p>
                One line group descriptor — reinforcing the multi-business
                identity one final time before the visitor leaves the page.
              </p>
            </div>
            <div className="mep-footer-cols">
              <div>
                <p>OUR BUSINESSES</p>
                <ul>
                  {mepFooter.businesses.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p>COMPANY</p>
                <ul>
                  {mepFooter.company.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p>GET IN TOUCH</p>
                <ul>
                  {mepFooter.touch.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p>LEGAL</p>
                <ul>
                  {mepFooter.legal.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mep-footer-base">
            <div className="mep-social">
              {mepSocial.map((item) => (
                <a
                  key={item.label}
                  href="#contact"
                  aria-label={item.label}
                  className={item.boxed ? "mep-social-box" : undefined}
                >
                  <img
                    src={item.src}
                    alt=""
                    width={item.boxed ? 16 : 32}
                    height={item.boxed ? 16 : 32}
                  />
                </a>
              ))}
            </div>
            <div className="mep-legal-row">
              <p>© 2026 Yesar Group. All rights reserved.</p>
              <p>Site Map · Accessibility</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
