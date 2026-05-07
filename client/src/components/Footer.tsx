import React from 'react'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-primary dark:bg-slate-900 text-white py-6">
      <div className="container-custom text-center">
        <div className="flex justify-center space-x-4 mb-4">
          <a href="https://github.com/amadoualiousow12" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/amadou-aliou-sow-800412243" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:amadoualiousow12@gmail.com" className="hover:text-accent transition-colors">
            <Mail size={18} />
          </a>
        </div>
        <p className="text-sm opacity-80">
          © 2026 Amadou Aliou Sow | Dakar, Sénégal
        </p>
        <p className="text-xs opacity-60 mt-1 flex items-center justify-center gap-1">
          Fait avec <Heart size={10} className="text-red-400" /> à Saint-Louis
        </p>
      </div>
    </footer>
  )
}

export default Footer
