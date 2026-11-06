
import Image from "next/image";
import styles from "./PortfolioShowcase.module.css";

type ImageProject = {
  id: string;
  title: string;
  category: string;
  type: "image";
  src: string;
  alt: string;
};

type VideoProject = {
  id: string;
  title: string;
  category: string;
  type: "video";
  src: string;
  poster: string;
};

type Project = ImageProject | VideoProject;

const projects: Project[] = [
  {
    id: "01",
    title: "Wedding Stories",
    category: "WEDDINGS & CELEBRATIONS",
    type: "image",
    src: "/images/weddings/wedding01.jpg",
    alt: "Wedding photography by Shoot by Swaruu",
  },
  {
    id: "02",
    title: "Automotive Moments",
    category: "CAR DELIVERY SHOOTS",
    type: "video",
    src: "/videos/cars/car001.mp4",
    poster: "/images/cars/car1.jpg",
  },
  {
    id: "03",
    title: "Event Highlights",
    category: "EVENT CINEMATOGRAPHY",
    type: "video",
    src: "/videos/events/event001.mp4",
    poster: "/images/events/event01.jpg",
  },
  {
    id: "04",
    title: "Food in Focus",
    category: "FOOD & RESTAURANTS",
    type: "image",
    src: "/images/food/food01.jpg",
    alt: "Food photography by Shoot by Swaruu",
  },
  {
    id: "05",
    title: "Product Stories",
    category: "PRODUCT & BRAND CONTENT",
    type: "image",
    src: "/images/products/product01.jpg",
    alt: "Product photography by Shoot by Swaruu",
  },
  {
    id: "06",
    title: "Social Reel Collection",
    category: "SHORT-FORM VIDEO",
    type: "video",
    src: "/videos/reels/reels001.mp4",
    poster: "/images/profile/shri01.png",
  },
];

export default function PortfolioShowcase() {
  return (
    <section id="work" className={`${styles.section} container`}>
      <div className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>01 / SELECTED WORK</p>

          <h2>
            REAL MOMENTS.
            <br />
            <span>READY TO SHARE.</span>
          </h2>
        </div>

        <p className={styles.description}>
          From wedding celebrations to commercial visuals,
          every frame is created with intention and a
          cinematic eye.
        </p>
      </div>

      <div className={styles.projectGrid}>
        {projects.map((project) => (
          <article className={styles.card} key={project.id}>
            <div className={styles.media}>
              {project.type === "video" ? (
                <video
                  className={styles.video}
                  controls
                  playsInline
                  preload="metadata"
                  poster={project.poster}
                  aria-label={`${project.title} video`}
                >
                  <source src={project.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              ) : (
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className={styles.image}
                />
              )}

              <span className={styles.projectNumber}>
                {project.id}
              </span>

              <span className={styles.mediaType}>
                {project.type === "video" ? "VIDEO" : "PHOTOGRAPHY"}
              </span>
            </div>

            <div className={styles.cardInfo}>
              <div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
              </div>

              <span className={styles.cardArrow}>↗</span>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.bottomNote}>
        <span>CAPTURED WITH PASSION.</span>
        <span>CREATED BY SHRI.</span>
      </div>
    </section>
  );
}
