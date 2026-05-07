import React from 'react'
import { motion } from 'framer-motion'
import { Award, Briefcase, BookOpen } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: Briefcase,
      title: "Expérience",
      description: "Président Commission Scientifique & Pédagogique depuis 2023. Projets académiques variés en data science, développement web et administration système."
    },
    {
      icon: BookOpen,
      title: "Formation",
      description: "Cycle Ingénieur en Génie Informatique (2021-2024) à l'Institut Polytechnique de Saint-Louis. Classes préparatoires intégrées (2019-2021)."
    },
    {
      icon: Award,
      title: "Spécialités",
      description: "Analyse de données, développement web full-stack, conception de systèmes d'information, administration système et modélisation UML/MERISE."
    }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900/50 relative">
      <div className="absolute inset-0 opacity-10 dark:opacity-5" style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663084870666/QSCccVdFrxrnYLfh9biy2B/skills-background-Xa5ZYSJqH86D8ogGCYUnvL.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}></div>
      
      <div className="container-custom relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          À propos de moi
        </motion.h2>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Je suis un ingénieur informatique passionné basé à <strong>Dakar, Sénégal</strong>, spécialisé dans l'analyse de données, le développement web et la conception de systèmes d'information. Avec une solide formation académique et une expérience pratique variée, je suis motivé par la résolution de problèmes complexes et l'innovation technologique.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              En tant que <strong>Président de la Commission Scientifique & Pédagogique</strong> à l'Amicale des Élèves, je développe mon leadership et ma capacité à travailler en équipe. Je suis engagé dans l'accueil des nouveaux étudiants, l'organisation de cours de vacances et la coordination d'activités éducatives.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-primary/10 dark:bg-accent/10 rounded-lg">
                    <item.icon className="w-6 h-6 text-primary dark:text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
