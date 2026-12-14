import {
  psCaseMetrics,
  psFooter,
  psMethodBullets,
  psSocial,
  psStats,
  psUseCases,
} from "@/lib/preStressing";
import { PreStressingEmailForm } from "./EmailForm";
import { PreStressingHeader } from "./Header";

export function PreStressingHome() {
  return (
    <div id="top" className="ps">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#2a251e] focus:px-4 focus:py-2 focus:text-[#fff8ec]"
      >
        Skip to content
      </a>
      <PreStressingHeader />
      <main>
        <section className="ps-hero">
          <div className="ps-hero-copy">
            <div className="ps-hero-text">
              <div className="ps-hero-lead">
                <p className="ps-kicker">
                  Y E S A R P R E S T R E S S I N G · A Y E S A R G R O U P C O M P A N Y
                </p>
                <h1>
                  ENGINEERING STRENGTH
                  <br />
                  INTO EVERY SPAN
                </h1>
              </div>
              <p className="ps-body ps-hero-sub">
                YESAR MEP DESIGNS, INSTALLS, AND MAINTAINS THE SYSTEMS THAT KEEP
                BUILDINGS RUNNING ENGINEERED TO CODE, BUILT FOR EFFICIENCY, AND
                BACKED BY THE FULL STRENGTH OF YESAR GROUP.
              </p>
            </div>
            <div className="ps-hero-actions">
              <a href="#contact" className="ps-solid ps-solid-lg">
                EMAIL US
              </a>
              <a href="#use-cases" className="ps-line ps-line-hero">
                SEE OUR USECASES
              </a>
            </div>
          </div>
          <div className="ps-hero-art" aria-hidden>
            <div className="ps-hero-beams">
              <img src="/pre-stressing/966b9e4aff069588.png" alt="" />
            </div>
          </div>
        </section>

        <section id="about" className="ps-about-section">
          <div className="ps-about-card">
            <div className="ps-about-copy">
              <div className="ps-about-text">
                <div className="ps-about-head">
                  <p className="ps-kicker ps-kicker-light">A B O U T U S</p>
                  <h2 className="ps-h2 ps-h2-light">
                    Specialist strength for
                    <br />
                    demanding structures
                  </h2>
                </div>
                <div className="ps-about-paras">
                  <p>
                    Yesar Prestressing provides specialized prestressed concrete
                    solutions for bridges, high-rise slabs, parking structures,
                    and industrial facilities — engineered to reduce material
                    use while increasing load capacity and span length.
                  </p>
                  <p>
                    Operating within Yesar Group, our team works closely with
                    Yesar Construction and Yesar MEP to deliver fully integrated
                    structural solutions on complex builds.
                  </p>
                </div>
              </div>
              <a href="#pretension" className="ps-pill-cream">
                LEARN MORE
              </a>
            </div>
            <div className="ps-about-panels" aria-hidden>
              <div className="ps-about-panel ps-about-panel-left">
                <img src="/pre-stressing/53820f1c6b7fc7d8.png" alt="" />
              </div>
              <div className="ps-about-panel ps-about-panel-right">
                <img src="/pre-stressing/53820f1c6b7fc7d8.png" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="ps-stats-section" aria-label="Prestressing figures">
          <div className="ps-stats">
            {psStats.map((stat) => (
              <div key={stat.label} className="ps-stat-item">
                <p className="ps-stat">{stat.value}</p>
                <p className="ps-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="ps-methods">
          <article id="pretension" className="ps-method-row">
            <div className="ps-method-panels" aria-hidden>
              <div className="ps-method-panel ps-method-panel-a">
                <img src="/pre-stressing/71720dc55d782cd4.png" alt="" />
              </div>
              <div className="ps-method-panel ps-method-panel-b">
                <img src="/pre-stressing/71720dc55d782cd4.png" alt="" />
              </div>
            </div>
            <div className="ps-method-copy">
              <div className="ps-method-text">
                <div className="ps-method-head">
                  <p className="ps-kicker">METHOD 01</p>
                  <h2 className="ps-h2">Yesar Pretension</h2>
                </div>
                <p className="ps-body">
                  Strands are tensioned before the concrete is poured, then
                  released once it cures transferring the force directly into
                  the member. Ideal for factory-cast, repeatable elements.
                </p>
                <ul className="ps-bullets">
                  {psMethodBullets.map((item) => (
                    <li key={item}>
                      <img src="/pre-stressing/a48ba5e9a2f70a4b.svg" alt="" width={22} height={22} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="ps-solid ps-solid-lg">
                LEARN ABOUT PRETENSION
              </a>
            </div>
          </article>

          <article id="posttension" className="ps-method-row ps-method-row-reverse">
            <div className="ps-method-copy">
              <div className="ps-method-text">
                <div className="ps-method-head">
                  <p className="ps-kicker">METHOD 02</p>
                  <h2 className="ps-h2">Yesar Posttension</h2>
                </div>
                <p className="ps-body">
                  Strands are tensioned before the concrete is poured, then
                  released once it cures transferring the force directly into
                  the member. Ideal for factory-cast, repeatable elements.
                </p>
                <ul className="ps-bullets">
                  {psMethodBullets.map((item) => (
                    <li key={item}>
                      <img src="/pre-stressing/a48ba5e9a2f70a4b.svg" alt="" width={22} height={22} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="ps-solid ps-solid-lg">
                LEARN ABOUT PRETENSION
              </a>
            </div>
            <div className="ps-method-panels ps-method-panels-post" aria-hidden>
              <div className="ps-method-panel ps-method-panel-a">
                <img src="/pre-stressing/6daddbff33cacd05.png" alt="" />
              </div>
              <div className="ps-method-panel ps-method-panel-b">
                <img src="/pre-stressing/6daddbff33cacd05.png" alt="" />
              </div>
            </div>
          </article>
        </section>

        <section id="use-cases" className="ps-use-cases">
          <h2 className="ps-h2 ps-use-cases-title">
            Where our prestressing solutions apply
          </h2>
          <div className="ps-uc-grid">
            {psUseCases.map((item, index) => (
              <article key={`${item.label}-${index}`} className="ps-uc-card">
                <div className="ps-uc-media">
                  <img
                    src={item.image}
                    alt={item.label}
                    className={`ps-uc-img ps-uc-${item.variant}`}
                  />
                </div>
                <div className="ps-uc-pill">
                  <p>{item.label}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="case-study" className="ps-case-study">
          <div className="ps-case-media">
            <img
              src="/pre-stressing/a9178e340c7a678a.png"
              alt="Northside Bridge engineering review"
            />
          </div>
          <div className="ps-case-copy">
            <div className="ps-case-body">
              <div className="ps-case-head">
                <p className="ps-kicker">POSTTENSION · INFRASTRUCTURE</p>
                <h2 className="ps-case-title">
                  Northside Bridge: Spanning 40%
                  <br />
                  Further With 25% Less Material
                </h2>
                <p className="ps-body">
                  Strands are tensioned before the concrete is poured, then
                  released once it cures transferring the force directly into
                  the member. Ideal for factory-cast, repeatable elements.
                </p>
              </div>
              <div className="ps-case-divider" aria-hidden>
                <img src="/pre-stressing/c399e7f4280bf573.svg" alt="" />
              </div>
              <div className="ps-case-metrics">
                {psCaseMetrics.map((metric) => (
                  <div key={metric.label} className="ps-case-metric">
                    <p className="ps-case-metric-label">{metric.label}</p>
                    <p className="ps-case-metric-value">{metric.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <a href="#contact" className="ps-line ps-line-hero">
              READ FULL CASE STUDY
            </a>
          </div>
        </section>

        <section className="ps-cta-section">
          <div className="ps-cta-card">
            <div className="ps-cta-inner">
              <div className="ps-cta-text">
                <p className="ps-kicker ps-kicker-light">
                  S T A R T Y O U R P R O J E C T
                </p>
                <h2 className="ps-h2 ps-h2-light">
                  Have a structure that needs to carry more and span further?
                  Let&apos;s talk prestressing.
                </h2>
              </div>
              <a href="#contact" className="ps-pill-cream">
                GET IN TOUCH
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="ps-email-section">
          <div className="ps-email-copy">
            <h2>Email our engineering team</h2>
            <p className="ps-body">
              For technical queries, quotes, or project collaboration — reach us
              directly at [prestressing@yesargroup.com]
            </p>
          </div>
          <PreStressingEmailForm />
        </section>
      </main>

      <footer className="ps-footer">
        <div className="ps-footer-inner">
          <div className="ps-footer-top">
            <div className="ps-footer-brand">
              <div className="ps-footer-lockup">
                <img
                  src="/pre-stressing/de6bb91a56531776.svg"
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
            <div className="ps-footer-cols">
              <div>
                <p>OUR BUSINESSES</p>
                <ul>
                  {psFooter.businesses.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p>COMPANY</p>
                <ul>
                  {psFooter.company.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p>GET IN TOUCH</p>
                <ul>
                  {psFooter.touch.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p>LEGAL</p>
                <ul>
                  {psFooter.legal.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="ps-footer-base">
            <div className="ps-social">
              {psSocial.map((item) => (
                <a
                  key={item.label}
                  href="#contact"
                  aria-label={item.label}
                  className={item.boxed ? "ps-social-box" : undefined}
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
            <div className="ps-legal-row">
              <p>© 2026 Yesar Group. All rights reserved.</p>
              <p>Site Map · Accessibility</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
