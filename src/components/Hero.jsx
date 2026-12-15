import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import portrait from '../assets/portrait-transparent.png'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

function Hero({ lang }) {
  const root = useRef(null)
  const fr = lang === 'FR'

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 701px) and (min-height: 500px)', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.65 }
      })
      tl.fromTo('.cinema-metal', { opacity: 1 }, { opacity: 0, duration: .75 }, 0)
        .fromTo('.cinema-portrait', { scale: 1, yPercent: 0 }, { scale: 1.08, yPercent: 3, duration: 1 }, 0)
        .fromTo('.cinema-copy', { y: 0 }, { y: -42, duration: 1 }, 0)
        .fromTo('.cinema-orbit', { rotation: -12, opacity: .75 }, { rotation: 10, opacity: .3, duration: 1 }, 0)
    }, root)
    return () => mm.revert()
  }, [])

  return (
    <section id="home" ref={root} className="cinema-hero">
      <div className="cinema-stage">
        <svg className="cinema-filters" aria-hidden="true" width="0" height="0">
          <defs>
            <filter id="portrait-chrome" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncR type="table" tableValues="0.07 0.15 0.48 0.22 0.08 0.75 0.98 0.33 0.13 0.67 0.96" />
                <feFuncG type="table" tableValues="0.07 0.14 0.45 0.21 0.08 0.68 0.91 0.30 0.12 0.61 0.89" />
                <feFuncB type="table" tableValues="0.08 0.14 0.43 0.20 0.07 0.61 0.83 0.27 0.11 0.53 0.78" />
                <feFuncA type="identity" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>
        <div className="cinema-grain" aria-hidden="true" />
        <div className="cinema-orbit" aria-hidden="true" />
        <div className="cinema-portrait">
          <img className="cinema-natural" src={portrait} alt="Ayoub Amahri" fetchPriority="high" />
          <img className="cinema-metal" src={portrait} alt="" aria-hidden="true" />
        </div>
        <div className="cinema-shade" aria-hidden="true" />
        <div className="cinema-inner">
          <div className="cinema-topline">
            <span className="cinema-status"><i />{fr ? 'DISPONIBLE POUR UN STAGE' : 'AVAILABLE FOR AN INTERNSHIP'}</span>
            <span className="cinema-coordinate">MAROC / MOROCCO — 2027</span>
          </div>
          <div className="cinema-copy">
            <p className="cinema-eyebrow">01 / {fr ? 'PORTFOLIO PERSONNEL' : 'PERSONAL PORTFOLIO'}</p>
            <h1>{fr ? <>Créer des<br />expériences<br /><em>qui comptent.</em></> : <>Building digital<br />experiences<br /><em>that matter.</em></>}</h1>
          </div>
          <div className="cinema-bottom">
            <div className="cinema-identity">
              <p className="cinema-name">AYOUB AMAHRI</p>
              <p>{fr ? 'Étudiant en Développement Digital – Full Stack' : 'Full Stack Development Student'}</p>
              <p className="cinema-school">{fr ? '2ème année · OFPPT Sidi Slimane' : '2nd Year · OFPPT Sidi Slimane'}</p>
            </div>
            <div className="cinema-actions">
              <a className="cinema-cta" href="#projects">{fr ? 'Mes projets' : 'My work'} <span aria-hidden="true">↗</span></a>
              <a className="cinema-cta secondary" href="#contact">Contact <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <a className="cinema-scroll" href="#about" aria-label={fr ? 'Découvrir mon profil' : 'Explore my profile'}>↓</a>
      </div>
    </section>
  )
}

export default Hero
