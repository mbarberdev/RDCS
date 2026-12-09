import Image from "next/image";
import { progress, type Block, type ImageAsset, type TextPart } from "@/content/site";
import styles from "./Progress.module.css";

function Figure({ image, sizes }: { image: ImageAsset; sizes: string }) {
  return (
    <figure className={styles.figure}>
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt}
        sizes={sizes}
      />
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}

function Text({ parts }: { parts: TextPart[] }) {
  return (
    <p>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <a key={i} href={part.href} target="_blank" rel="noreferrer">
            {part.label}
          </a>
        ),
      )}
    </p>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "heading":
      return <h4 className={styles.subheading}>{block.text}</h4>;
    case "paragraph":
      return <Text parts={block.text} />;
    case "figure":
      return (
        <div className={block.size === "narrow" ? styles.narrow : styles.wide}>
          <Figure
            image={block.image}
            sizes={block.size === "narrow" ? "(min-width: 48rem) 34rem, 100vw" : "(min-width: 66rem) 66rem, 100vw"}
          />
        </div>
      );
    case "figures":
      return (
        <div className={`${styles.wide} ${styles.pair}`}>
          {block.images.map((image) => (
            <Figure key={image.src} image={image} sizes="(min-width: 48rem) 33rem, 100vw" />
          ))}
        </div>
      );
    case "table":
      return (
        <div className={`${styles.tableWrap} ${block.columns.length > 3 ? styles.wideTable : ""}`}>
          <table className={styles.table}>
            <caption>{block.caption}</caption>
            <thead>
              <tr>
                {block.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={i}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {block.note && <p className={styles.note}>{block.note}</p>}
        </div>
      );
  }
}

export function Progress() {
  const { firstVisionTest, phase3 } = progress;

  return (
    <section
      id={progress.id}
      className={`container ${styles.section}`}
      aria-labelledby="progress-heading"
    >
      <div className={styles.text}>
        <h2 id="progress-heading">{progress.title}</h2>
        {progress.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className={styles.goal}>
        <span className={styles.date}>{progress.goal.date}</span>
        {progress.goal.label}
      </p>

      <article className={styles.update} aria-labelledby="update-nov-heading">
        <div className={styles.text}>
          <p className={styles.updateDate}>{firstVisionTest.date}</p>
          <h3 id="update-nov-heading">{firstVisionTest.title}</h3>
          {firstVisionTest.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.figures}>
          {firstVisionTest.images.map((image) => (
            <Figure key={image.src} image={image} sizes="(min-width: 60rem) 40vw, 100vw" />
          ))}
        </div>
      </article>

      <article className={styles.longUpdate} aria-labelledby="update-phase3-heading">
        <p className={styles.updateDate}>{phase3.date}</p>
        <h3 id="update-phase3-heading">{phase3.title}</h3>
        {phase3.blocks.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
      </article>
    </section>
  );
}
