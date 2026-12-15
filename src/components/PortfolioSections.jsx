import { ArrowDownToLine, ArrowUpRight, Code2, Database, GraduationCap, Link, Mail, Wrench } from 'lucide-react'
import { contact, projects, skills } from '../portfolioData'

const cvFiles = import.meta.glob('../assets/cv.pdf', { eager: true, query: '?url', import: 'default' })
const cv = cvFiles['../assets/cv.pdf']
const projectImages = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })
const skillIcons = [Code2, Database, Wrench]

function Heading({ number, label, title, description }) {
  return (
    <header className="pf-heading">
      <div className="pf-kicker"><span>{number}</span><span>{label}</span></div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  )
}

function External({ href, children }) {
  return <a className="pf-button pf-button-secondary" href={href} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} aria-hidden="true" /></a>
}

function PortfolioSections({ lang }) {
  const fr = lang === 'FR'
  const visibleProjects = projects.filter(project => project.enabled)
  return (
    <div className="pf-sections">
      <section id="about" className="pf-section">
        <Heading number="01" label={fr ? 'À propos' : 'About'} title={fr ? 'Du code aux solutions.' : 'From code to solutions.'} />
        <div className="pf-about-grid">
          <article className="pf-panel pf-about-copy">
            <span className="pf-small-label">AYOUB AMAHRI / FULL STACK</span>
            <h3>{fr ? 'Bonjour, moi c’est Ayoub.' : 'Hi, I’m Ayoub.'}</h3>
            <p>{fr ? 'Je suis étudiant en deuxième année de Développement Digital, option Full Stack, à l’OFPPT de Sidi Slimane. Je développe mes compétences en création d’interfaces web, en programmation côté serveur et en bases de données.' : 'I am a second-year Digital Development student, specialising in Full Stack development at OFPPT Sidi Slimane. I am building my skills in web interfaces, server-side programming and databases.'}</p>
            <p>{fr ? 'Je recherche un stage pour mettre en pratique mes connaissances, découvrir le travail en équipe et progresser sur des projets concrets.' : 'I am looking for an internship to put my knowledge into practice, learn from a team and grow through real projects.'}</p>
            <a className="pf-button pf-button-primary" href="#projects">{fr ? 'Découvrir mes projets' : 'Explore my projects'}<ArrowUpRight size={18} aria-hidden="true" /></a>
          </article>
          <div className="pf-panel pf-facts">
            <div><span>01 / {fr ? 'Formation' : 'Education'}</span><strong>{fr ? '2ème année' : '2nd year'}</strong><p>OFPPT Sidi Slimane</p></div>
            <div><span>02 / {fr ? 'Spécialité' : 'Focus'}</span><strong>Full Stack</strong><p>{fr ? 'Développement Digital' : 'Digital Development'}</p></div>
            <div><span>03 / {fr ? 'Objectif' : 'Goal'}</span><strong>{fr ? 'Stage' : 'Internship'}</strong><p>{fr ? 'Développement web' : 'Web development'}</p></div>
          </div>
        </div>
      </section>

      <section id="skills" className="pf-section">
        <Heading number="02" label={fr ? 'Compétences' : 'Skills'} title={fr ? 'Ma boîte à outils.' : 'My technical toolkit.'} description={fr ? 'Les technologies et méthodes que je pratique ou découvre pendant ma formation.' : 'Technologies and methods I practise or explore during my studies.'} />
        <div className="pf-skills-grid">
          {skills.map((group, i) => {
            const Icon = skillIcons[i] || Code2
            return <article className="pf-panel pf-skill-card" key={group.en}>
              <Icon className="pf-skill-icon" size={30} aria-hidden="true" />
              <h3>{fr ? group.fr : group.en}</h3>
              <div className="pf-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          })}
        </div>
      </section>

      <section id="projects" className="pf-section">
        <Heading number="03" label={fr ? 'Projets' : 'Projects'} title={fr ? 'Du concret.' : 'Ideas in action.'} description={fr ? 'Une sélection de mes réalisations et projets personnels.' : 'A selection of my work and personal projects.'} />
        <div className="pf-project-grid">
          {visibleProjects.map((project, i) => {
            const image = projectImages[`../assets/projects/${project.image}`]
            return <article className="pf-panel pf-project" key={project.id}>
              {image ? <img className="pf-project-image" src={image} alt={project.title[lang]} loading="lazy" /> : (
                <div className="pf-project-art" aria-hidden="true">
                  <span className="pf-project-index">WORK / {String(i + 1).padStart(2, '0')}</span>
                  <div className="pf-art-orbit"><Code2 size={48} strokeWidth={1.2} /></div>
                  <span className="pf-art-label">{fr ? 'Visuel illustratif' : 'Illustrative visual'}</span>
                </div>
              )}
              <div className="pf-project-body">
                <h3>{project.title[lang]}</h3>
                <p>{project.description[lang]}</p>
                <div className="pf-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                {(project.github || project.demo) && <div className="pf-actions">
                  {project.github && <External href={project.github}><Code2 size={17} aria-hidden="true" /> Code</External>}
                  {project.demo && <External href={project.demo}>{fr ? 'Voir la démo' : 'Live demo'}</External>}
                </div>}
              </div>
            </article>
          })}
        </div>
      </section>

      <section id="formation" className="pf-section">
        <Heading number="04" label={fr ? 'Formation' : 'Education'} title={fr ? 'Mon parcours.' : 'My journey.'} />
        <article className="pf-panel pf-formation">
          <div className="pf-formation-icon"><GraduationCap size={32} aria-hidden="true" /></div>
          <div><span className="pf-small-label">{fr ? 'EN COURS · 2ÈME ANNÉE' : 'IN PROGRESS · 2ND YEAR'}</span>
            <h3>{fr ? 'Technicien Spécialisé en Développement Digital' : 'Specialised Technician in Digital Development'}</h3>
            <p>OFPPT Sidi Slimane · {fr ? 'Option Full Stack' : 'Full Stack specialisation'}</p>
          </div>
        </article>
      </section>

      <section id="contact" className="pf-section pf-contact">
        <Heading number="05" label="Contact" title={fr ? 'Construisons ensemble.' : 'Let’s build together.'} description={fr ? 'Disponible pour un stage en développement web. Je suis ouvert aux échanges et aux opportunités d’apprentissage.' : 'Available for a web development internship. Open to conversations and learning opportunities.'} />
        <div className="pf-actions pf-contact-actions">
          {contact.email && <a className="pf-button pf-button-primary" href={`mailto:${contact.email}`}><Mail size={19} aria-hidden="true" />Email</a>}
          {contact.linkedin && <External href={contact.linkedin}><Link size={19} aria-hidden="true" />LinkedIn</External>}
          {contact.github && <External href={contact.github}><Code2 size={19} aria-hidden="true" />GitHub</External>}
          {cv && <a className="pf-button pf-button-secondary" href={cv} download="CV_Ayoub_Amahri.pdf"><ArrowDownToLine size={19} aria-hidden="true" />{fr ? 'Télécharger mon CV' : 'Download my CV'}</a>}
        </div>
        {!contact.email && !contact.linkedin && !contact.github && <p className="pf-draft-note">{fr ? 'Coordonnées à venir.' : 'Contact details coming soon.'}</p>}
        {!cv && <p className="pf-draft-note">{fr ? 'CV bientôt disponible.' : 'CV coming soon.'}</p>}
      </section>
      <footer className="pf-footer"><span>© {new Date().getFullYear()} Ayoub Amahri</span><a href="#home">{fr ? 'Retour en haut' : 'Back to top'} ↑</a></footer>
    </div>
  )
}

export default PortfolioSections
