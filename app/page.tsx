import Image from "next/image";
import mobisLogo from "../assets/mobis-logo.png";
import portrait from "../assets/portrait.jpg";
import { projects, technologyIcons } from "./projects";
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
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="https://github.com/algoriminseo">GitHub</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">MES Administrator</p>
            <h1 id="hero-title">Minseo <em>Kim</em></h1>
            <p className="hero-intro">I support battery manufacturing systems at Hyundai MOBIS MNAe in Montgomery, Alabama.</p>
            <a className="pill" href="#work">Explore the work</a>
          </div>
          <div className="portrait">
            <Image src={portrait} alt="Portrait of Minseo Kim" loading="eager" fetchPriority="high" />
          </div>
        </section>

        <section className="work shell" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 className="eyebrow" id="work-title">Selected work</h2>
            <span className="section-line" aria-hidden="true"></span>
          </div>

          {projects.map((project, index) => (
            <article className="project" id={project.id} key={project.id} aria-labelledby={`${project.id}-title`}>
              <div className="project-copy" data-reveal>
                <p className="eyebrow">{project.category}</p>
                <h3 id={`${project.id}-title`}>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="stack" aria-label="Technology stack">
                  {project.stack.map((technology) => {
                    const icon = technologyIcons[technology];
                    return (
                      <li key={technology}>
                        <svg aria-hidden="true" className="stack-icon" viewBox="0 0 24 24">
                          <path d={icon.path} fill={`#${icon.hex}`} />
                        </svg>
                        {technology}
                      </li>
                    );
                  })}
                </ul>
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

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="shell about-inner" data-reveal>
            <div>
              <p className="eyebrow">About</p>
              <h2 id="about-title">Hi, I&apos;m Minseo.</h2>
            </div>
            <div className="about-copy">
              <p>I studied computer science at Stony Brook University. At Hyundai MOBIS MNAe, I support manufacturing execution systems, troubleshoot production issues, and build tools for battery production teams.</p>
              <a className="pill" href="https://github.com/algoriminseo">Find me on GitHub</a>
            </div>
            <div className="mobis-logo">
              <Image src={mobisLogo} alt="Hyundai MOBIS logo" />
            </div>
          </div>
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

