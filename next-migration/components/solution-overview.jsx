import Link from "next/link";
import { Localized } from "@/components/localized";
import { getLocale, translateText } from "@/lib/i18n/server";
import { meta as asrsMeta } from "@/content/solutions/asrs.mdx";
import { meta as materialHandlingMeta } from "@/content/solutions/material-handling.mdx";
import { meta as pickingMeta } from "@/content/solutions/picking.mdx";
import { meta as softwareMeta } from "@/content/solutions/software.mdx";
import "./solution-overview.css";

const SOLUTION_DEFAULTS = [
  ["asrs", asrsMeta],
  ["material-handling", materialHandlingMeta],
  ["picking", pickingMeta],
  ["software", softwareMeta]
];

const SOLUTION_IMAGES = {
  asrs: "/assets/images/asrs-hero-1-1.webp",
  "material-handling": "/downloads/material-handling-hero-wide.png",
  picking: "/downloads/picking-hero-wide.png",
  software: "/assets/images/software-card-1.webp"
};

const CAPABILITY_DESCRIPTIONS = [
  "Review load types, order volumes, travel routes and available floor space.",
  "Compare layout options and estimate storage and transfer capacity against the target workload.",
  "Define task signals, equipment handoffs and the systems that exchange status data.",
  "Confirm equipment specifications and build the approved system configuration.",
  "Install equipment and check routes, stations and safety zones on site.",
  "Test the operating sequence, train users and hand over the agreed performance checks."
];

export default function SolutionOverview({ page }) {
  const locale = getLocale();
  const cmsCards = new Map((page.data.cards || []).map((card) => [card.slug, card]));
  const cards = SOLUTION_DEFAULTS.map(([slug, meta]) => {
    const cmsCard = cmsCards.get(slug);
    return {
      slug,
      title: translateText(meta.title, locale),
      summary: translateText(meta.summary, locale),
      ...cmsCard,
      metrics: cmsCard?.metrics || []
    };
  });
  const capabilities = page.data.capabilities || [];

  return (
    <Localized><main className="solution-editorial">
      <nav aria-label="Breadcrumb" className="solution-editorial-breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Solutions</span>
      </nav>

      <section className="solution-editorial-intro" aria-labelledby="solution-editorial-title">
        <div className="solution-editorial-intro-copy">
          <h1 id="solution-editorial-title">{page.data.title}</h1>
          <p>{page.data.summary}</p>
          <p>Each project starts with the current workflow and site constraints, then moves through layout review, interface planning, installation and commissioning.</p>
        </div>
        <div className="solution-editorial-flow">
          <div
            className="solution-editorial-video"
            data-lite-youtube="0wC9z_BRhcs"
            data-embed-url="https://www.youtube-nocookie.com/embed/0wC9z_BRhcs?autoplay=1&rel=0"
          >
            <button type="button" aria-label="Play Warehouse automation solutions video">
              <img alt="" src="/downloads/home-video-poster-optimized.jpg" />
              <span className="solution-editorial-video-shade" aria-hidden="true" />
              <span className="solution-editorial-video-play" aria-hidden="true">
                <svg fill="currentColor" viewBox="0 0 24 24"><path d="M8 6.5v11l9-5.5-9-5.5Z" /></svg>
              </span>
            </button>
            <noscript>
              <a href="https://www.youtube.com/watch?v=0wC9z_BRhcs" target="_blank" rel="noreferrer">Watch the warehouse automation solutions video on YouTube</a>
            </noscript>
          </div>
        </div>
      </section>

      <section className="solution-editorial-diagram" aria-labelledby="solution-editorial-diagram-title">
        <h2 id="solution-editorial-diagram-title">How the Systems Work Together</h2>
        <p>Storage equipment, mobile robots, conveyors and software exchange tasks and status at defined handoff points. The design depends on load types, order volume and the existing facility layout.</p>
        <a
          aria-label="Smart logistics solutions system diagram"
          href="/downloads/home-smart-logistics-solutions.webp"
          rel="noopener noreferrer"
          target="_blank"
        >
          <img
            alt="Smart logistics solutions system diagram"
            decoding="async"
            height="605"
            loading="lazy"
            src="/downloads/home-smart-logistics-solutions.webp"
            width="1400"
          />
        </a>
      </section>

      <section className="solution-editorial-systems" aria-labelledby="solution-editorial-systems-title">
        <div className="solution-editorial-section-head">
          <h2 id="solution-editorial-systems-title">Explore Warehouse Solutions</h2>
          <p>Storage, Transport, Picking and Control</p>
        </div>
        <nav className="solution-editorial-tabs" aria-label="Solution Areas">
          {cards.map((card) => (
            <a href={`#solution-${card.slug}`} key={card.slug}>{card.title}</a>
          ))}
        </nav>
        <div className="solution-editorial-system-list">
          {cards.map((card) => (
            <article className="solution-editorial-system" id={`solution-${card.slug}`} key={card.slug}>
              <div className="solution-editorial-system-media">
                <img alt={card.title} loading="lazy" src={SOLUTION_IMAGES[card.slug] || "/downloads/solutions-hero-asrs-wide.png"} />
              </div>
              <div className="solution-editorial-system-copy">
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
                {card.metrics?.length ? (
                  <div className="solution-editorial-system-facts">
                    {card.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label}>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
                <Link prefetch={false} href={`/solutions/${card.slug}`}>
                  Explore Solution <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="solution-editorial-process" aria-labelledby="solution-editorial-process-title">
        <div className="solution-editorial-section-head">
          <h2 id="solution-editorial-process-title">From Assessment to Go Live</h2>
        </div>
        <ol>
          {capabilities.map((capability, index) => (
            <li key={capability}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{capability}</h3>
              <p>{CAPABILITY_DESCRIPTIONS[index] || capability}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="solution-editorial-contact">
        <div>
          <h2>{translateText("Get in touch", locale)}</h2>
          <p>{translateText("Discuss your warehouse automation project with our team.", locale)}</p>
          <Link href="/contact">{translateText("Speak With An Expert", locale)}</Link>
        </div>
      </section>
    </main></Localized>
  );
}
