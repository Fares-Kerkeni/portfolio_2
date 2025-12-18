// ============================================
// SKILLS - Section Compétences minimaliste
// ============================================

import styles from './Skills.module.scss';

// Données des compétences par catégorie
const skillCategories = [
  {
    name: 'Développement',
    skills: ['Python', 'Java', 'PHP', 'JavaScript', 'Node.js', 'Django', 'Angular', 'Git', 'GitHub', 'GitLab']
  },
  {
    name: 'Bases de données',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'API RESTful', 'JUnit', 'Mocha']
  },
  {
    name: 'Réseaux',
    skills: ['LAN/WAN', 'VPN', 'DHCP', 'DNS', 'TCP/IP', 'Pare-feu', 'IDS/IPS', 'Wireshark', 'Traceroute']
  },
  {
    name: 'Fibre optique',
    skills: ['FTTH', 'OTDR', 'Épissurage', 'Raccordement', 'Tests fibre']
  }
];

export default function Skills() {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        {/* Titre */}
        <h2 className={styles.title}>Compétences</h2>

        {/* Catégories de compétences */}
        <div className={styles.categories}>
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className={styles.category}>
              <h3 className={styles.categoryName}>{category.name}</h3>
              <div className={styles.list}>
                {category.skills.map((skill, index) => (
                  <span key={index} className={styles.skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
