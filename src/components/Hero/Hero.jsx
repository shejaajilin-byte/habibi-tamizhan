
import { useState, useEffect, useRef } from "react";
import styles from "./Hero.module.css";

function Hero() {
  const heroRef = useRef(null);
  const [show, setShow] = useState(false);

  const images = [
    "/images/img1.jpeg",
    "/images/img2.jpeg",
    "/images/img3.jpeg",
    "/images/img4.jpeg",
    "/images/img5.jpeg",
    "/images/img6.jpeg",
    "/images/img7.jpeg"
  ];

  const imagePositions = [
    "center 20%",
    "center 10%",
    "center 15%",
    "center 10%",
    "center 15%",
    "center 10%",
    "center 10%"
  ];

  const [currentImage, setCurrentImage] = useState(0);

  // Image Slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Scroll Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(entry.isIntersecting);
      },
      {
        threshold: 0.15
      }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`${styles.hero} ${show ? styles.show : ""}`}
      id="home"
      ref={heroRef}
    >

      <div className={styles.content}>

        <p className={styles.greeting}>Hello! 👋</p>

        <h1>
          I'm <span>Rahul Jain</span>
        </h1>

        <h2>Life • Travel • Food • Experiences</h2>

        <p className={styles.description}>
          Explore the world, discover new places,
          taste delicious food and capture beautiful
          moments. Every journey has a beautiful story.
        </p>

        <div className={styles.buttons}>
          <a
            href="/videos/video3.mp4"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryBtn}
          >
            Watch My Journey <span>▶</span>
          </a>
        </div>

      </div>

      <div className={styles.imageArea}>

        <img
          key={currentImage}
          src={images[currentImage]}
          alt={`Rahul Jain Journey ${currentImage + 1}`}
          className={styles.slideImage}
          style={{
            objectPosition: imagePositions[currentImage]
          }}
        />

      </div>

    </section>
  );
}

export default Hero;
