import type { CSSProperties } from "react";

const lines = ["HE4RT8REAK"];
// Alternate the drop direction so the name lands like a scattered stack.
const starts = [-0.32, 0.21, -0.17, 0.31, -0.23, 0.18, -0.27, 0.24];

export function HeroTitle() {
  let index = 0;
  return (
    <div className="hero-title-layers">
      <h1 className="hero-heading" id="hero-title" data-text-reveal="replay">
        <span className="hero-name" aria-hidden="true">
          {lines.map((line, lineIndex) => (
            <span className="hero-line" key={lineIndex}>
              {[...line].map((letter, letterIndex) => {
                if (letter === " ") return <span className="hero-space" key={letterIndex} />;
                const order = index++;
                const style = {
                  "--letter-start": `${starts[order % starts.length]}em`,
                  "--letter-delay": `${order * 55}ms`,
                } as CSSProperties;
                return <span className="hero-letter" key={letterIndex} style={style}>{letter}</span>;
              })}
            </span>
          ))}
        </span>
        <span className="sr-only">he4rt8reak, Abdullah Al Siam</span>
      </h1>
    </div>
  );
}
