import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ChevronDown, Download, Facebook, Instagram } from 'lucide-react'

const Hero = () => {
  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = '/cv-amadou-aliou-sow.pdf'
    link.download = 'CV_Amadou_Aliou_Sow.pdf'
    link.click()
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 dark:opacity-10" style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663084870666/QSCccVdFrxrnYLfh9biy2B/hero-background-n3m6EjyW5BRz7BG7uaM6pA.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}></div>
      
      <div className="container-custom py-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Profile Photo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-primary shadow-2xl">
              <img 
                src="/manus-storage/ChatGPTImage26avr.2026,16_11_55_d768faad.png" 
                alt="Amadou Aliou Sow" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary dark:text-white mb-4">
              Amadou Aliou Sow
            </h1>
            
            <p className="text-2xl md:text-3xl text-secondary dark:text-accent font-semibold mb-3">
              Ingénieur en Génie Informatique
            </p>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-2">
              Spécialisé en analyse de données, développement web et conception de systèmes d'information
            </p>
            
            <p className="text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              📍 Dakar, Sénégal | 💼 Président Commission Scientifique & Pédagogique
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-8"
          >
            <a
              href="#contact"
              className="px-8 py-3 bg-primary hover:bg-secondary text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Me contacter
            </a>
            
            <button
              onClick={handleDownloadCV}
              className="px-8 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105"
            >
              <Download size={18} />
              Télécharger mon CV
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center space-x-4 mb-8"
          >
            <a
              href="https://github.com/amadoualiousow12"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/amadou-aliou-sow-800412243"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://www.facebook.com/babagale.sow.925"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
              title="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://www.instagram.com/babagale.sow.925"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
              title="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href="mailto:amadoualiousow12@gmail.com"
              className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
              title="Email"
            >
              <Mail size={20} />
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a
              href="#about"
              className="inline-flex flex-col items-center text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
            >
              <span className="text-sm mb-2">En savoir plus</span>
              <ChevronDown size={20} className="animate-bounce" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
