// ============================================
// PROJECTS - Galerie de projets / expériences
// ============================================

import styles from './Projects.module.scss';

// Données des expériences professionnelles
const experiences = [
  {
    title: 'Technicien SAV',
    company: 'Squadra Connect',
    period: '09/2022 - 01/2025',
    description: 'Diagnostic et réparation d\'équipements techniques, gestion des relations client, gestion de tickets',
    tags: ['Diagnostic', 'Relation client', 'Tickets', 'Réparation'],
    link: '#',
  },
  {
    title: 'Développeur Full Stack',
    company: 'Mission Locale Paris',
    period: '06/2021 - 07/2021',
    description: 'Développement d\'applications web front-end et back-end, conception d\'API RESTful, gestion de bases de données',
    tags: ['Front-end', 'Back-end', 'API REST', 'BDD', 'Cloud'],
    link: '#',
  },
  {
    title: 'Technicien Réseau',
    company: 'Mairie de Morsang-sur-Orge',
    period: '06/2020',
    description: 'Installation câblage réseau, configuration routeurs et commutateurs, dépannage connexions',
    tags: ['Câblage', 'Routeurs', 'Commutateurs', 'Dépannage'],
    link: '#',
  },
];

// Données des projets personnels
const projets = [
  {
    title: 'Portfolio BTS SIO',
    company: 'Projet personnel',
    period: '2025',
    description: 'Ce site que vous consultez actuellement, développé en Next.js avec SCSS',
    tags: ['Next.js', 'React', 'SCSS', 'Responsive'],
    link: '#',
  },
  {
    title: 'Gestionnaire de Contacts',
    company: 'Projet Java - BTS SIO',
    period: '2025',
    description: 'Application console en Java pour gérer un répertoire de contacts : ajout, recherche, suppression',
    tags: ['Java', 'POO', 'ArrayList', 'Scanner'],
    link: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>

        {/* Expériences professionnelles */}
        <h2 className={styles.title}>Expériences Professionnelles</h2>

        <div className={styles.gallery}>
          {experiences.map((exp, index) => (
            <a
              key={index}
              href={exp.link}
              className={styles.project}
            >
              <span className={styles.number}>0{index + 1}</span>
              <div className={styles.content}>
                <h3 className={styles.projectTitle}>{exp.title}</h3>
                <p className={styles.company}>{exp.company} — {exp.period}</p>
                <p className={styles.projectDesc}>{exp.description}</p>
                <div className={styles.tags}>
                  {exp.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <span className={styles.arrow}>→</span>
            </a>
          ))}
        </div>

        {/* Projets personnels */}
        <h2 className={styles.titleProjets}>Projets Personnels</h2>

        <div className={styles.gallery}>
          {projets.map((projet, index) => (
            <a
              key={index}
              href={projet.link}
              className={styles.project}
            >
              <span className={styles.number}>0{index + 1}</span>
              <div className={styles.content}>
                <h3 className={styles.projectTitle}>{projet.title}</h3>
                <p className={styles.company}>{projet.company} — {projet.period}</p>
                <p className={styles.projectDesc}>{projet.description}</p>
                <div className={styles.tags}>
                  {projet.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <span className={styles.arrow}>→</span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
