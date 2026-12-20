
import { useEffect, useRef, useState } from "react";
import styles from "./Instagram.module.css";

function Instagram() {
  const sectionRef = useRef(null);
  const [show, setShow] = useState(false);

  const instagramLink =
    "https://www.instagram.com/habibitamizhan?cnvx=N2EzeDF1aW1mZG1l";

  const photos = [
    "/images/img1.jpeg",
    "/images/img2.jpeg",
    "/images/img3.jpeg",
    "/images/img4.jpeg",
    "/images/img5.jpeg",
    "/images/img6.jpeg"
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.instagram} ${show ? styles.show : ""}`}
      id="instagram"
    >

      {/* Heading */}

      <div className={styles.heading}>
        <p className={styles.subtitle}>
          FOLLOW MY JOURNEY
        </p>

        <h2>
          Find Me On <span>Instagram</span>
        </h2>

        <div className={styles.line}></div>

        <p className={styles.description}>
          Travel moments, delicious food and little things
          that make life beautiful.
        </p>
      </div>

      {/* Instagram Profile */}

      <div className={styles.profile}>

        <div className={styles.profileLogo}>
          <img
            src="/images/LOGO.png"
            alt="Habibi Tamizhan Logo"
          />
        </div>

        <div className={styles.profileInfo}>
          <h3>HABIBI TAMIZHAN</h3>
          <p>@habibitamizhan</p>
          <span>TRAVEL • FOOD • STORIES</span>
        </div>

        <a
          href={instagramLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.followBtn}
        >
          Follow <span>↗</span>
        </a>

      </div>

      {/* Instagram Gallery */}

      <div className={styles.gallery}>
        {photos.map((photo, index) => (
          <a
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.galleryItem}
            key={index}
          >

            <img
              src={photo}
              alt={`Rahul Jain Instagram moment ${index + 1}`}
            />

            <div className={styles.overlay}>
              <span>◎</span>
              <p>View on Instagram</p>
            </div>

          </a>
        ))}
      </div>

      {/* Bottom Content */}

      <div className={styles.bottom}>

        <h3>Let's Connect & Explore Together.</h3>

        <p>
          Follow along for more stories and experiences.
        </p>

        <a
          href={instagramLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.bottomBtn}
        >
          <span>◎</span> Visit Instagram Profile ↗
        </a>

      </div>

    </section>
  );
}

export default Instagram;
