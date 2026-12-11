import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { AboutStatement } from "./about-statement";
import { CodeSketches } from "./code-sketches";

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="section-label" data-text-reveal="copy">About</p>
        <SectionTitle id="about-title" lines={[{ text: "Built, not" }, { text: "", accent: "hired." }]} />
        <div className="about-story">
          <AboutStatement text="I’m Siam. I don’t look for jobs. I build companies. I built a real estate brokerage and sold it. I took a content studio past 2 million views. Now I’m building eReport: one health record for every patient in Bangladesh. I build with AI, and I move first." />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
      </div>
    </section>
  );
}
