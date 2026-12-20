
import styles from "./Footer.module.css";

import {
  FaInstagram,
  FaYoutube,
  FaArrowUp,
  FaHeart
} from "react-icons/fa";

function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.footerContent}>

        {/* Brand */}

        <div className={styles.brand}>
          <img
            src="/images/LOGO.png"
            alt="Habibi Tamizhan Logo"
          />

          <h2>HABIBI TAMIZHAN</h2>

          <p>TRAVEL • FOOD • STORIES</p>
        </div>

        {/* Navigation */}

        <div className={styles.links}>
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#aboutme">About Me</a>
          <a href="#travel">Travel</a>
          <a href="#food">Food</a>
          <a href="#instagram">Instagram</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Social Media */}

        <div className={styles.social}>
          <h3>Follow Me</h3>

          <a
            href="https://www.instagram.com/habibitamizhan?cnvx=N2EzeDF1aW1mZG1l"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram /> Instagram
          </a>

          <a
            href="https://youtube.com/@HABIBITAMIZHAN?si=Zko6HEpFRg2ThmUq"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaYoutube /> YouTube
          </a>
        </div>

      </div>

      <div className={styles.footerLine}></div>

      {/* Copyright */}

      <div className={styles.copyright}>

        <p>
          © {new Date().getFullYear()} HABIBI TAMIZHAN.
          All Rights Reserved.
        </p>

        <p>
          Made with <FaHeart /> for Travel & Stories
        </p>

      </div>

      {/* Back to Top */}

      <a href="#home" className={styles.topButton}>
        <FaArrowUp />
      </a>

    </footer>
  );
}

export default Footer;
