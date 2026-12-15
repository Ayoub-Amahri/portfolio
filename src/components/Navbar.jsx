import { useEffect, useState } from 'react'
import './Navbar.css'

const links = [
  ['home', 'Accueil', 'Home'],
  ['about', 'Profil', 'About'],
  ['skills', 'Compétences', 'Skills'],
  ['projects', 'Projets', 'Projects'],
  ['formation', 'Formation', 'Education'],
  ['contact', 'Contact', 'Contact']
]

function Navbar({ lang, setLang }) {
  const [active, setActive] = useState('home')
  const fr = lang === 'FR'

  useEffect(() => {
    const update = () => {
      let current = 'home'
      for (const [id] of links) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 150) current = id
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav className="navbar" aria-label={fr ? 'Navigation principale' : 'Main navigation'}>
      {links.map(([id, labelFR, labelEN]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}
          aria-current={active === id ? 'location' : undefined}>
          {fr ? labelFR : labelEN}
        </a>
      ))}
      <button type="button" className="language-btn" onClick={() => setLang(fr ? 'EN' : 'FR')}
        aria-label={fr ? 'Switch to English' : 'Passer au français'}>
        {fr ? 'EN' : 'FR'}
      </button>
    </nav>
  )
}

export default Navbar
