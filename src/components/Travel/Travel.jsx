


import { useEffect, useRef, useState } from "react";
import styles from "./Travel.module.css";

function Travel() {
  const sectionRef = useRef(null);
  const videoRefs = useRef([]);
  const [show, setShow] = useState(false);

  const videos = [
    {
      id: 1,
      title: "Exploring Jubail",
      description: "Explore the beautiful places and attractions of Jubail.",
      file: "/videos/video1.mp4"
    },
    {
      id: 2,
      title: "Jubail City Diaries",
      description: "Experience the city life, streets and daily moments of Jubail.",
      file: "/videos/video2.mp4"
    },
    {
      id: 3,
      title: "Journey in Jubail",
      description: "Every journey brings new memories and beautiful experiences.",
      file: "/videos/video3.mp4"
    },
    {
      id: 4,
      title: "Life in Jubail",
      description: "A glimpse into everyday life and wonderful moments in Jubail.",
      file: "/videos/video4.mp4"
    },
    {
      id: 5,
      title: "Beautiful Experiences",
      description: "Discover new places and capture unforgettable memories.",
      file: "/videos/video5.mp4"
    },
    {
      id: 6,
      title: "Gulf Life",
      description: "Explore the lifestyle and experiences of living in the Gulf.",
      file: "/videos/video10.mp4"
    }
  ];

  // Travel section scroll animation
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
      className={`${styles.travel} ${show ? styles.show : ""}`}
      id="travel"
      ref={sectionRef}
    >

      <div className={styles.heading}>
        <p>DISCOVER SAUDI ARABIA</p>

        <h2>
          Explore <span>Jubail</span>
        </h2>

        <div className={styles.line}></div>

        <p className={styles.subheading}>
          Discover the beauty, lifestyle and hidden moments of Jubail.
        </p>
      </div>

      <div className={styles.videoGrid}>
        {videos.map((video) => (
          <div className={styles.videoCard} key={video.id}>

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

export default Travel;
