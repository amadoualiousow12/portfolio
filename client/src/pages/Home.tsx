import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Competences from '@/components/Competences'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <About />
        <Competences />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
