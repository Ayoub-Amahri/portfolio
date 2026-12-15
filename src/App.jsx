import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PortfolioSections from './components/PortfolioSections'
import './App.css'

function App() {
  const [lang, setLang] = useState('FR')

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase()
    document.title = 'Ayoub Amahri | Portfolio Full Stack'
  }, [lang])

  return (
    <>
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <PortfolioSections lang={lang} />
      </main>
    </>
  )
}

export default App
