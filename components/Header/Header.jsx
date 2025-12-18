// ============================================
// HEADER - Navigation minimaliste
// ============================================

'use client';

import { useState } from 'react';
import styles from './Header.module.scss';

export default function Header() {
  // État du menu mobile
  const [menuOpen, setMenuOpen] = useState(false);

  // Fermer le menu au clic sur un lien
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Logo */}
        <a href="#" className={styles.logo}>
          FK
        </a>

        {/* Navigation */}
        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          <a href="#about" onClick={closeMenu}>À propos</a>
          <a href="#skills" onClick={closeMenu}>Compétences</a>
          <a href="#projects" onClick={closeMenu}>Projets</a>
          <a href="#veille" onClick={closeMenu}>Veille</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        {/* Bouton menu mobile */}
        <button
          className={`${styles.menuBtn} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
