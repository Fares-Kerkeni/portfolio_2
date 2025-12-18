// ============================================
// ABOUT - Section À propos minimaliste
// ============================================

import styles from './About.module.scss';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        {/* Titre */}
        <h2 className={styles.title}>À propos</h2>

        {/* Contenu */}
        <div className={styles.content}>
          <div className={styles.text}>
            <p>
              Passionné par les technologies réseaux et le développement, je suis
              actuellement en BTS SIO option SLAM. Motivé, curieux et désireux
              d&apos;apprendre, je souhaite intégrer une équipe dynamique pour développer
              mes compétences et participer à des projets innovants.
            </p>
            <p>
              Mon parcours m&apos;a permis d&apos;acquérir des compétences variées : développement
              full-stack, administration réseaux, fibre optique et cybersécurité.
              Je cherche constamment à évoluer dans ces domaines.
            </p>
          </div>

          {/* Infos */}
          <div className={styles.info}>
            <div className={styles.infoItem}>
              <span className={styles.label}>Formation</span>
              <span className={styles.value}>BTS SIO SLAM - L&apos;ESIC</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Localisation</span>
              <span className={styles.value}>Morsang-sur-Orge (91)</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Disponibilité</span>
              <span className={styles.value}>Alternance (3j/2j)</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Permis</span>
              <span className={styles.value}>Permis B</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
