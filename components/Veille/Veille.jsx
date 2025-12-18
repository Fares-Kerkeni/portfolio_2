// ============================================
// VEILLE TECHNOLOGIQUE - Section BTS SIO
// ============================================
// Deux sujets : IA pour le développement + Faille sécurité React
// ============================================

import styles from './Veille.module.scss';

// ============================================
// COMPOSANT PRINCIPAL
// ============================================

export default function Veille() {
  // Liste des articles de veille
  const articles = [
    {
      id: 1,
      category: 'Intelligence Artificielle',
      title: "L'IA révolutionne le développement en 2025",
      description: "En 2025, les assistants IA pour développeurs sont devenus incontournables. Près de 90% des équipes de développement utilisent désormais ces outils, contre 61% l'année précédente. Les développeurs terminent leurs tâches 50% plus vite et détectent 3 fois plus de bugs.",
      points: [
        'GitHub Copilot : 15 millions de développeurs, intègre GPT-4, Claude 3.7, Gemini 2.5',
        'Cursor : IDE complet basé sur VS Code avec IA intégrée, considéré comme le meilleur choix 2025',
        'Claude Code : approche terminal-native, comprend des projets entiers (200k tokens de contexte)',
        'Gain de productivité : 30-50% sur les tâches de codage routinières'
      ],
      sources: [
        { name: 'DEV.to - Claude Code vs Cursor vs Copilot', url: 'https://dev.to/tech_croc_f32fbb6ea8ed4/claude-code-vs-cursor-vs-copilot-why-the-future-of-coding-lives-in-the-terminal-3n8m' },
        { name: 'Toolbit - Best AI Coding Tools 2025', url: 'https://www.toolbit.ai/blog/best-ai-coding-tools-copilot-cursor-claude-comparison' },
        { name: 'Render Blog - AI Coding Agents Benchmark', url: 'https://render.com/blog/ai-coding-agents-benchmark' }
      ],
      date: 'Décembre 2025'
    },
    {
      id: 2,
      category: 'Sécurité Critique',
      title: 'CVE-2025-55182 : Faille critique React Server Components',
      description: "En décembre 2025, une faille critique (score CVSS 10.0) nommée 'React2Shell' a été découverte dans React Server Components. Elle permet l'exécution de code à distance via une simple requête HTTP. Plus de 571 000 serveurs publics sont potentiellement vulnérables. Des groupes APT chinois exploitent activement cette faille.",
      points: [
        'CVE-2025-55182 : désérialisation non sécurisée dans le protocole Flight de React',
        'Impact : React 19.0.0+, Next.js, react-router, et autres frameworks RSC',
        'Exploitation active : miners de crypto, Cobalt Strike, trojans SNOWLIGHT et VShell',
        'Correctifs disponibles : versions 19.0.3, 19.1.4, et 19.2.3'
      ],
      sources: [
        { name: 'React.dev - Security Vulnerability', url: 'https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components' },
        { name: 'Microsoft Security Blog', url: 'https://www.microsoft.com/en-us/security/blog/2025/12/15/defending-against-the-cve-2025-55182-react2shell-vulnerability-in-react-server-components/' },
        { name: 'Palo Alto Unit42', url: 'https://unit42.paloaltonetworks.com/cve-2025-55182-react-and-cve-2025-66478-next/' }
      ],
      date: 'Décembre 2025'
    }
  ];

  return (
    <section id="veille" className={styles.veille}>
      <div className={styles.container}>
        {/* Titre de section */}
        <h2 className={styles.title}>Veille Technologique</h2>

        {/* Introduction */}
        <p className={styles.intro}>
          Dans le cadre du BTS SIO, la veille technologique permet de rester informé
          des évolutions du secteur informatique. Voici deux sujets majeurs de fin 2025.
        </p>

        {/* Liste des articles */}
        <div className={styles.articles}>
          {articles.map((article) => (
            <article key={article.id} className={styles.article}>
              {/* En-tête */}
              <div className={styles.articleHeader}>
                <span className={styles.category}>{article.category}</span>
                <span className={styles.date}>{article.date}</span>
              </div>

              {/* Titre */}
              <h3 className={styles.articleTitle}>{article.title}</h3>

              {/* Description */}
              <p className={styles.articleDesc}>{article.description}</p>

              {/* Points clés */}
              <div className={styles.points}>
                <h4 className={styles.pointsTitle}>Points clés</h4>
                <ul className={styles.pointsList}>
                  {article.points.map((point, index) => (
                    <li key={index} className={styles.point}>{point}</li>
                  ))}
                </ul>
              </div>

              {/* Sources */}
              <div className={styles.sources}>
                <h4 className={styles.sourcesTitle}>Sources</h4>
                <div className={styles.sourcesList}>
                  {article.sources.map((source, index) => (
                    <a
                      key={index}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.source}
                    >
                      {source.name}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
