import Image from "next/image";
import { recognition } from "../../content/portfolio";
import { SectionTitle } from "../shared/section-title";

export function RecognitionSection() {
  const { photo, items } = recognition;
  return (
    <section className="recognition wrap" id="recognition" aria-labelledby="recognition-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Recognition</p>
        <SectionTitle id="recognition-title" lines={[{ text: "On the record", accent: "." }]} />
      </header>

      <div className="recognition-body">
        <a className="recognition-photo" href={photo.full} target="_blank" rel="noreferrer" aria-label="Open the Golden Future Summit photo">
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 760px) 78vw, 360px" />
          <span className="recognition-caption">Golden Future Summit, champion team</span>
        </a>

        <ol className="recognition-list">
          {items.map(({ result, event, note }) => (
            <li key={event}>
              <p className="recognition-result">{result}</p>
              <h3>{event}</h3>
              {note && <p className="recognition-note">{note}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
