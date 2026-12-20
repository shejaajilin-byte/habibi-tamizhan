
import { useEffect, useRef, useState } from "react";
import styles from "./Food.module.css";

function Food() {
  const sectionRef = useRef(null);
  const videoRefs = useRef([]);
  const [show, setShow] = useState(false);

  const videos = [
    {
      id: 1,
      title: "Delicious Food Moments",
      description: "Enjoy delicious dishes and discover amazing flavours.",
      file: "/videos/video6.mp4"
    },
    {
      id: 2,
      title: "Sea Food Experience",
      description: "Explore tasty street food and local food culture.",
      file: "/videos/video7food.mp4"
    },
    {
      id: 3,
      title: "Food Exploration",
      description: "Discover new dishes and exciting culinary experiences.",
      file: "/videos/video8food.mp4"
    },
    {
      id: 4,
      title: "Onam Sadhya",
      description: "Experience the unique tastes and flavours of Onam Sadhya.",
      file: "/videos/video9food.mp4"
    },
    {
      id: 5,
      title: "Food & Happiness",
      description: "Good food, great moments and memories worth sharing.",
      file: "/videos/video11food.mp4"
    },
    {
      id: 6,
      title: "A Food Journey",
      description: "A journey filled with delicious discoveries and flavours.",
      file: "/videos/video12food.mp4"
    }
  ];

  // Food section scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(entry.isIntersecting);
      },
      {
        threshold: 0.15
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Automatically pause videos when they leave the screen
  useEffect(() => {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            entry.target.pause();
          }
        });
      },
      {
        threshold: 0.2
      }
    );

    videoRefs.current.forEach((video) => {
      if (video) {
        videoObserver.observe(video);
      }
    });

    return () => videoObserver.disconnect();
  }, []);

  return (
    <section
      className={`${styles.food} ${show ? styles.show : ""}`}
      id="food"
      ref={sectionRef}
    >

      <div className={styles.heading}>
        <p>FOOD • TASTE • EXPERIENCE</p>

        <h2>Taste & Explore</h2>

        <div className={styles.line}></div>

        <p className={styles.subheading}>
          Every taste has a story. Every dish creates a memory.
        </p>
      </div>

      <div className={styles.foodGrid}>
        {videos.map((video) => (
          <div className={styles.foodCard} key={video.id}>

            <div className={styles.videoWrapper}>
              <video
                ref={(element) => {
                  videoRefs.current[video.id - 1] = element;
                }}
                src={video.file}
                controls
                preload="metadata"
                playsInline
              />
            </div>

            <div className={styles.cardContent}>
              <h3>{video.title}</h3>

              <p>{video.description}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Food;
