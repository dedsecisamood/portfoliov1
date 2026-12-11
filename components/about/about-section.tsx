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
          <AboutStatement text="I am Abdullah Al Siam. I like building things that last. Some of my work is below. What I’m building next isn’t public yet." />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
      </div>
    </section>
  );
}
