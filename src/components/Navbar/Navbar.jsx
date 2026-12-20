
import { useState } from "react";
import styles from "./Navbar.module.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>

        <a href="#home" className={styles.brand} onClick={closeMenu}>
          <img
            src="/images/LOGO.png"
            alt="Habibi Tamizhan Logo"
          />

          <div className={styles.brandText}>
            <h2>
              <span className={styles.habibi}>HABIBI</span>{" "}
              <span className={styles.tamizhan}>TAMIZHAN</span>
            </h2>
            <p>TRAVEL • FOOD • STORIES</p>
          </div>
        </a>

        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`${styles.navLinks} ${menuOpen ? styles.active : ""}`}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#aboutme" onClick={closeMenu}>About Me</a></li>
          <li><a href="#travel" onClick={closeMenu}>Travel</a></li>
          <li><a href="#food" onClick={closeMenu}>Food</a></li>
         
          <li><a href="#instagram" onClick={closeMenu}>Instagram</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
