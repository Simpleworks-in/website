import Image from "next/image";
import styles from "@/app/home.module.css";
import type { HOME_STORIES } from "@/content/home";

// The two client stories as outlined boxes, used by the homepage and
// /msme-business-coach. Clients stay unnamed everywhere.
export default function StoryBoxes({ stories }: { stories: typeof HOME_STORIES }) {
  const { automobile, chemical, labels } = stories;
  return (
    <>
      {[
      {
        story: automobile,
        image: { src: "/images/stories/automobile-components-manufacturer/image.webp", alt: "Watercolour illustration of a red car", width: 475, height: 360 },
        now: (
          <ul>
            {automobile.now.map((point) => (
              <li key={point.strong}>
                <b>{point.strong}</b>
                {point.rest}
              </li>
            ))}
          </ul>
        ),
      },
      {
        story: chemical,
        image: { src: "/images/stories/bulk-chemical-manufacturer.webp", alt: "Watercolour illustration of chemical storage tanks and drums", width: 1200, height: 670 },
        now: (
          <>
            <dl>
              {chemical.now.map((figure) => (
                <div key={figure.label}>
                  <dd>
                    {figure.from} <span>to</span> <b>{figure.to}</b>
                  </dd>
                  <dt>{figure.label}</dt>
                </div>
              ))}
            </dl>
            <p className={styles.nh}>{chemical.nowNote}</p>
          </>
        ),
      },
    ].map(({ story, image, now }) => (
      <article key={story.title} className={`${styles.step} ${styles.cs}`}>
        <div className={styles.ct}>
          <Image {...image} alt={image.alt} sizes="120px" />
          <div>
            <p className={styles.tr}>{story.caption}</p>
            <h3>{story.title}</h3>
          </div>
        </div>
        <div className={styles.cg}>
          <div>
            <h4>{labels.problem}</h4>
            <p>{story.problem}</p>
          </div>
          <div>
            <h4>{labels.did}</h4>
            <p>{story.did}</p>
          </div>
          <div className={styles.now}>
            <h4>{labels.now}</h4>
            {now}
          </div>
        </div>
        <blockquote className={styles.cq}>
          <p>{story.quote}</p>
          <cite>{story.cite}</cite>
        </blockquote>
        <p className={styles.fine}>{story.note}</p>
      </article>
    ))}
    </>
  );
}
