// ============================================
// FOOTER - Pied de page minimaliste
// ============================================

import styles from './Footer.module.scss';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.copyright}>
          {year} Fares Kerkeni
        </p>
      </div>
    </footer>
  );
}
