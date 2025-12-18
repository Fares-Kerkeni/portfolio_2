// ============================================
// COMPOSANT FORMATION - Section Formation
// ============================================
// Cette section affiche le parcours scolaire
// sous forme de timeline verticale
// ============================================

// Import des styles SCSS module
import styles from './Formation.module.scss';

// ============================================
// DONNÉES DE LA FORMATION
// ============================================
// Modifie cette liste avec ton vrai parcours

const formationData = [
  // ---- Formation actuelle ----
  {
    // Période (années)
    period: '2023 - 2025',
    // Titre de la formation
    title: 'BTS SIO - Option SLAM',
    // Établissement
    school: 'Nom de ton lycée/école',
    // Lieu
    location: 'Paris, France',
    // Description détaillée
    description: 'Services Informatiques aux Organisations, spécialité Solutions Logicielles et Applications Métiers. Formation aux métiers du développement d\'applications.',
    // Formation actuelle ?
    current: true,
    // Modules/matières clés (optionnel)
    modules: [
      'Développement d\'applications',
      'Bases de données',
      'Cybersécurité',
      'Gestion de projet',
    ],
  },

  // ---- Formation précédente ----
  {
    period: '2020 - 2023',
    title: 'Baccalauréat Général',
    school: 'Nom de ton lycée',
    location: 'Paris, France',
    description: 'Spécialités Mathématiques et Numérique & Sciences Informatiques (NSI). Mention Bien.',
    current: false,
    modules: [
      'Mathématiques',
      'NSI',
      'Physique-Chimie',
    ],
  },

  // ---- Collège (optionnel) ----
  {
    period: '2016 - 2020',
    title: 'Brevet des Collèges',
    school: 'Nom de ton collège',
    location: 'Paris, France',
    description: 'Obtention du Diplôme National du Brevet avec mention.',
    current: false,
    modules: [],
  },
];

// ============================================
// DONNÉES DES CERTIFICATIONS (optionnel)
// ============================================

const certificationsData = [
  {
    // Nom de la certification
    name: 'PIX - Compétences numériques',
    // Organisme
    issuer: 'PIX',
    // Date d'obtention
    date: '2024',
    // Icône ou emoji
    icon: '🏆',
  },
  {
    name: 'OpenClassrooms - JavaScript',
    issuer: 'OpenClassrooms',
    date: '2024',
    icon: '📜',
  },
  {
    name: 'Anglais B2',
    issuer: 'Cambridge',
    date: '2023',
    icon: '🌍',
  },
];


// ============================================
// COMPOSANT FORMATION
// ============================================

export default function Formation() {
  return (
    // Section Formation avec l'id pour la navigation
    <section id="formation" className={styles.formation}>
      {/* Conteneur centré */}
      <div className={styles.container}>

        {/* ---- Titre de la section ---- */}
        <div className={styles.sectionHeader}>
          {/* Numéro de section */}
          <span className={styles.sectionNumber}>04</span>
          {/* Titre */}
          <h2 className={styles.sectionTitle}>Formation</h2>
          {/* Ligne décorative */}
          <div className={styles.sectionLine}></div>
        </div>

        {/* ---- Layout en 2 colonnes ---- */}
        <div className={styles.content}>

          {/* ---- Colonne gauche : Timeline ---- */}
          <div className={styles.timeline}>
            {/* Ligne verticale de la timeline */}
            <div className={styles.timelineLine}></div>

            {/* On parcourt chaque formation */}
            {formationData.map((item, index) => (
              // Item de la timeline
              <div
                key={index}
                className={`${styles.timelineItem} ${item.current ? styles.current : ''}`}
              >
                {/* Point sur la ligne */}
                <div className={styles.timelineDot}>
                  {/* Point intérieur animé si current */}
                  {item.current && <div className={styles.dotPulse}></div>}
                </div>

                {/* Contenu de l'item */}
                <div className={styles.timelineContent}>
                  {/* Période */}
                  <span className={styles.period}>{item.period}</span>
                  {/* Titre */}
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  {/* École et lieu */}
                  <p className={styles.school}>
                    {item.school} • {item.location}
                  </p>
                  {/* Description */}
                  <p className={styles.description}>{item.description}</p>

                  {/* Modules si présents */}
                  {item.modules && item.modules.length > 0 && (
                    <div className={styles.modules}>
                      {item.modules.map((module, moduleIndex) => (
                        <span key={moduleIndex} className={styles.module}>
                          {module}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ---- Colonne droite : Certifications ---- */}
          <div className={styles.certifications}>
            {/* Titre de la sous-section */}
            <h3 className={styles.certTitle}>Certifications</h3>

            {/* Liste des certifications */}
            <div className={styles.certList}>
              {certificationsData.map((cert, index) => (
                // Carte de certification
                <div key={index} className={styles.certCard}>
                  {/* Icône */}
                  <span className={styles.certIcon}>{cert.icon}</span>
                  {/* Infos */}
                  <div className={styles.certInfo}>
                    {/* Nom */}
                    <h4 className={styles.certName}>{cert.name}</h4>
                    {/* Organisme et date */}
                    <p className={styles.certDetails}>
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
