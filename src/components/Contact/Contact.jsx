
import { useEffect, useRef, useState } from "react";
import styles from "./Contact.module.css";

import {
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGlobe,
  FaEnvelope
} from "react-icons/fa";

function Contact() {
  const sectionRef = useRef(null);
  const [show, setShow] = useState(false);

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
      className={`${styles.contact} ${show ? styles.show : ""}`}
      id="contact"
      ref={sectionRef}
    >

      {/* Heading */}
      <div className={styles.heading}>
        <p className={styles.topText}>LET'S CONNECT</p>

        <h2>
          Get In <span>Touch</span>
        </h2>

        <div className={styles.line}></div>

        <p className={styles.subtitle}>
          Connect with me and follow my journey!
        </p>
      </div>

      {/* Contact Profile */}
      <div className={styles.profile}>

        <div className={styles.logoBox}>
          <img
            src="/images/LOGO.png"
            alt="Habibi Tamizhan Logo"
          />
        </div>

        <h3>HABIBI TAMIZHAN</h3>

        <p className={styles.username}>
          @habibitamizhan
        </p>

        <div className={styles.details}>

          <p>
            <FaYoutube />
            Video Creator
          </p>

          <p>
            <FaMapMarkerAlt />
            Kingdom of Saudi Arabia | Jubail
          </p>

          <p>
            <FaGlobe />
            IN · SA · OM · AE · BH
          </p>

          <p>
            <FaGlobe />
            Travel Addict
          </p>

          <a href="tel:+966593135847">
            <FaPhoneAlt />
            +966 593135847
          </a>

        </div>

        {/* Social Media */}
        <div className={styles.socials}>

          <a
            href="https://www.instagram.com/habibitamizhan?cnvx=N2EzeDF1aW1mZG1l"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
            Instagram
          </a>

          <a
            href="https://youtube.com/@HABIBITAMIZHAN?si=Zko6HEpFRg2ThmUq"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube />
            YouTube
          </a>

        </div>

      </div>

      {/* Bottom Text */}
      <div className={styles.bottom}>
        <h3>Every Journey Begins With a Connection.</h3>

        <p>
          TRAVEL • FOOD • STORIES • EXPERIENCES
        </p>
      </div>

    </section>
  );
}

export default Contact;
