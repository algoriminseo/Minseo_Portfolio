import Image from "next/image";
import mobisLogo from "../assets/mobis-logo.png";
import portrait from "../assets/portrait.jpg";
import { projects, technologyLogos } from "./projects";
import ScrollEffects from "./scroll-effects";
import PortfolioIntro from "./portfolio-intro";

export default function Home() {
  return (
    <>
      <PortfolioIntro />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="header">
        <ScrollEffects />
        <div className="shell header-inner">
          <a className="wordmark" href="#top">Minseo Kim<span aria-hidden="true">.</span></a>
          <nav aria-label="Main navigation">
            <a href="#about">About Me</a>
            <a href="#work">Work</a>
            <a href="https://github.com/algoriminseo">GitHub</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero shell" id="about" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">About Me</p>
            <h1 id="hero-title">Minseo <em>Kim</em></h1>
            <p className="hero-role">MES Administrator at Hyundai MOBIS MNAe</p>
            <p className="hero-intro">Based in Montgomery, Alabama, I support manufacturing execution systems, troubleshoot production issues, and build tools for battery production teams. I studied computer science at Stony Brook University.</p>
            <p className="hero-contact">Email : 
              <a href="mailto:minseohappy07@gmail.com">minseohappy07@gmail.com</a>
            </p>
            <a className="pill" href="#work">View selected work</a>
          </div>
          <div className="hero-media">
            <div className="portrait">
              <Image src={portrait} alt="Portrait of Minseo Kim" loading="eager" fetchPriority="high" />
            </div>
            <div className="mobis-logo">
              <Image src={mobisLogo} alt="Hyundai MOBIS logo" />
            </div>
          </div>
        </section>

        <section className="work shell" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 className="eyebrow" id="work-title">Selected work</h2>
            <span className="section-line" aria-hidden="true"></span>
          </div>

          {projects.map((project, index) => (
            <article className="project" id={project.id} key={project.id} aria-labelledby={`${project.id}-title`}>
              <div className="project-copy">
                <div className="project-heading">
                  <p className="eyebrow">{project.category}</p>
                  <h3 id={`${project.id}-title`}>{project.title}</h3>
                </div>
                <div className="project-reveal">
                  <div className="project-reveal-clip">
                    <div className="project-reveal-content">
                      <div className="project-details">
                        <p className="project-description">{project.description}</p>
                        <h4>What I built</h4>
                        <ul className="project-contributions">
                          {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                        </ul>
                      </div>
                      <ul className="stack" aria-label="Technology stack">
                        {project.stack.map((technology) => (
                          <li key={technology}>
                            <span className="stack-logo">
                              <Image src={technologyLogos[technology]} alt="" width={40} height={40} />
                            </span>
                            <span>{technology}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <figure className="project-figure">
                <a
                  className={`project-image ${project.id}-image`}
                  href={project.image.src}
                  aria-label={`Open the full-size ${project.title} screenshot`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </a>
                {project.caption && <figcaption>{project.caption}</figcaption>}
              </figure>
            </article>
          ))}
        </section>
      </main>

      <footer>
        <div className="shell footer-inner">
          <span>Minseo Kim</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}

