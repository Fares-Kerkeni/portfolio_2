// ============================================
// HERO - Section d'accueil minimaliste
// ============================================

import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.container}>
        {/* Intro */}
        <p className={styles.intro}>Bonjour, je suis</p>

        {/* Nom */}
        <h1 className={styles.name}>Fares Kerkeni</h1>

        {/* Titre */}
        <p className={styles.title}>
          Apprenti Technicien Réseaux <span>& Cybersécurité</span>
        </p>

        {/* Description */}
        <p className={styles.description}>
          Étudiant en BTS SIO option SLAM, passionné par les technologies réseaux,
          le développement web et la cybersécurité.
        </p>

        {/* CTA */}
        <div className={styles.cta}>
          <a href="#projects" className={styles.btnPrimary}>
            Voir mes projets
          </a>
          <a href="#contact" className={styles.btnSecondary}>
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
