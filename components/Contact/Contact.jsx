// ============================================
// CONTACT - Section Contact minimaliste
// ============================================

import styles from './Contact.module.scss';

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        {/* Titre */}
        <h2 className={styles.title}>Contact</h2>

        {/* Message */}
        <p className={styles.message}>
          Un projet en tête ? N&apos;hésitez pas à me contacter.
        </p>

        {/* Email principal */}
        <a href="mailto:kerkenif11@gmail.com" className={styles.email}>
          kerkenif11@gmail.com
        </a>

        {/* Téléphone */}
        <p className={styles.phone}>06 41 38 81 23</p>

        {/* Liens */}
        <div className={styles.links}>
          <a
            href="https://github.com/fareskerkeni"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <span className={styles.separator}>•</span>
          <a
            href="https://linkedin.com/in/fares-kerkeni"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <span className={styles.separator}>•</span>
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">
            CV
          </a>
        </div>
      </div>
    </section>
  );
}
