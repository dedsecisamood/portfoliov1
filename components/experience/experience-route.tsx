import type { CSSProperties } from "react";
import { experience } from "../../content/portfolio";
import { experiencePath, experiencePathSize, experienceWaypoints } from "./experience-path";
import { SectionTitle } from "../shared/section-title";

const { width, height } = experiencePathSize;
const route = experiencePath(width, height);

const skillIcons = {
  Strategy: { color: "#a2352b", art: <><circle cx="12" cy="12" r="9.5" /><circle cx="12" cy="12" r="5.5" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></> },
  "SaaS model": { color: "#2268ad", art: <path d="M7 18.5h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6-1.3A4.7 4.7 0 0 0 7 18.5Z" /> },
  Pitching: { color: "#172330", art: <path d="M3 4h18M5 4v10h14V4M12 14v4m-4 3 4-3 4 3M9 11l2.5-2.5 2 2L16 8" /> },
  "Team lead": { color: "#087d9a", art: <><circle cx="9" cy="8" r="3" /><path d="M3 19.5c0-3.3 2.7-5.2 6-5.2s6 1.9 6 5.2" /><circle cx="17" cy="9" r="2.4" /><path d="M16.5 14.3c2.7 0 4.5 1.5 4.5 4.2" /></> },
  CRM: { color: "#64508a", art: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="9" cy="11" r="2.2" /><path d="M5.6 16.2c.6-1.6 1.9-2.4 3.4-2.4s2.8.8 3.4 2.4M14.5 10h4m-4 3.2h4" /></> },
  Sales: { color: "#087e72", art: <path d="m3 17 6-6 4 4 8-8m-6 0h6v6" /> },
  Content: { color: "#a2352b", art: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" /></> },
  Ads: { color: "#c68b13", art: <path d="M4 10v4h3l7 4V6l-7 4H4Zm14-1.5a4.5 4.5 0 0 1 0 7M7.5 14l1.5 5h2.2l-1.2-5" /> },
  Websites: { color: "#31678d", art: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18" /><circle cx="6.2" cy="6.5" r=".6" fill="currentColor" /><circle cx="8.6" cy="6.5" r=".6" fill="currentColor" /></> },
};

export function ExperienceRoute() {
  return (
    <section className="experience wrap" id="experience" aria-labelledby="experience-title">
      <header>
        <p className="section-label" data-text-reveal="copy">What I have built</p>
        <SectionTitle id="experience-title" lines={[{ text: "Experience", accent: "." }]} />
      </header>

      <div className="experience-map">
        <svg className="experience-map-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="experience-route-mask">
              <path className="experience-route-reveal" d={route} />
            </mask>
            <clipPath id="experience-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={route} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={route} vectorEffect="non-scaling-stroke" mask="url(#experience-route-mask)" />
        </svg>
        <div className="experience-plane" aria-hidden="true">
          <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#fffdf3" d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z" />
            <path fill="none" d="M26.3 15.3v1.4" />
          </svg>
        </div>

        <ol className="experience-stops">
          {experience.map(({ period, title, place, detail, skills }, index) => (
            <li
              className="experience-stop"
              data-flight-stop
              key={title}
              style={{ "--stop-offset": 1 - experienceWaypoints[index].x / width } as CSSProperties}
            >
              <span className="experience-waypoint" aria-hidden="true" />
              <article className="experience-entry">
                <p className="experience-period">{period}</p>
                <h3 aria-label={title}>
                  {title.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-place">{place}</p>
                <p className="experience-detail">{detail}</p>
                <ul className="experience-skills" aria-label="Skills">
                  {skills.map((name, skillIndex) => (
                    <li key={name} style={{ "--skill-index": skillIndex } as CSSProperties}>
                      <span className="experience-skill">
                        <svg style={{ color: skillIcons[name].color }} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          {skillIcons[name].art}
                        </svg>
                        <span>{name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
