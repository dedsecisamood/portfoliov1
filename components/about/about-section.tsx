import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { AboutStatement } from "./about-statement";
import { CodeSketches } from "./code-sketches";

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="section-label" data-text-reveal="copy">About me</p>
        <SectionTitle id="about-title" lines={[{ text: "Built, not" }, { text: "", accent: "hired." }]} />
        <div className="about-story">
          <AboutStatement text="I’m Siam, a founder who builds instead of waiting. I co-founded eReport, took organic campaigns past 2 million views, and built and sold a real estate brokerage, all while studying Computer Engineering. I move fast with applied AI." />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
      </div>
    </section>
  );
}
