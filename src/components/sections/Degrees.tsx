"use client";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { graduation } from "@/content/certifications";
import { useI18n } from "@/i18n/I18nProvider";

const docs = graduation.flatMap(({ image, ...doc }) =>
  image ? [{ ...doc, image, src: image.src + "?v=2" }] : [],
);

/**
 * The degrees always fit in a single row. With room to spare each one grows on hover;
 * on phones the row becomes a set of thumbnails for a larger viewer.
 */
export function Degrees() {
  const { l, locale } = useI18n();
  const es = locale === "es";
  const [active, setActive] = useState(0);
  const current = docs[active];
  const open = es ? "Ver documento de " : "View document for ";

  return (
    <section className="degrees" aria-labelledby="graduation">
      <h3 id="graduation">{es ? "Títulos y distinciones" : "Degrees and honors"}</h3>

      <ul className="degreeRow">
        {docs.map((d) => (
          <li key={d.id} style={{ "--ratio": d.image.width / d.image.height } as CSSProperties}>
            <a href={d.src} target="_blank" rel="noreferrer" aria-label={open + l(d.title)}>
              <Image src={d.src} unoptimized alt="" width={d.image.width} height={d.image.height} />
            </a>
            <strong>{l(d.title)}</strong>
            <small>{l(d.issuer)}</small>
          </li>
        ))}
      </ul>

      <div className="degreeViewer">
        <a
          className="degreeStage"
          href={current.src}
          target="_blank"
          rel="noreferrer"
          aria-label={open + l(current.title)}
        >
          <Image
            key={current.id}
            src={current.src}
            unoptimized
            alt=""
            width={current.image.width}
            height={current.image.height}
          />
        </a>
        <div className="degreeCaption" aria-live="polite">
          <strong>{l(current.title)}</strong>
          <small>{l(current.issuer)}</small>
        </div>
        <div className="degreeThumbs" role="group" aria-labelledby="graduation">
          {docs.map((d, i) => (
            <button
              key={d.id}
              type="button"
              aria-label={l(d.title)}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <Image src={d.src} unoptimized alt="" width={d.image.width} height={d.image.height} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
