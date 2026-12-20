
import { useEffect, useRef, useState } from "react";
import styles from "./About.module.css";

function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.about} ${visible ? styles.show : ""}`}
      id="aboutme"
    >
      <div className={styles.imageSection}>
        <img
          src="/images/img1.jpeg"
          alt="Rahul Jain"
          className={styles.aboutImage}
        />
      </div>

      <div className={styles.content}>

        <p className={styles.subtitle}>GET TO KNOW ME</p>

        <h2>
          About <span>Me</span>
        </h2>

        <h3>
          Hello, I'm <span>Rahul Jain!</span>
        </h3>

        <p className={styles.description}>
          I'm a travel enthusiast, food lover and explorer
          who loves discovering new places and experiencing
          different cultures.

          <br /><br />

          From exploring beautiful destinations to tasting
          delicious food, I love capturing every special
          moment through my camera.

          <br /><br />

          Currently living in Jubail, Saudi Arabia, I enjoy
          sharing my travel experiences, everyday moments,
          nature and food discoveries with everyone.
        </p>

      </div>
    </section>
  );
}

export default About;
