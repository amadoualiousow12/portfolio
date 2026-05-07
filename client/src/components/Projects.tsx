import React from 'react'
import { motion } from 'framer-motion'
import { BarChart, Server, ShoppingCart, Building2, Database } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "Data Analysis E-commerce Olist",
      icon: BarChart,
      description: "Analyse complète du dataset Olist : nettoyage des données, calcul de KPI (CA mensuel, top produits, segmentation RFM) et visualisations.",
      techs: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      date: "Déc 2025 - Jan 2026"
    },
    {
      title: "Application Web Gestion de Stocks",
      icon: ShoppingCart,
      description: "Application web avec fonctionnalités CRUD pour gérer produits, stocks et utilisateurs avec optimisation des requêtes SQL.",
      techs: ["PHP", "MySQL", "HTML/CSS"],
      date: "2022 - 2023"
    },
    {
      title: "Analyse Exploratoire Dataset COVID-19",
      icon: Database,
      description: "Exploration et visualisation de données COVID pour extraire des tendances clés et des insights pertinents.",
      techs: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib"],
      date: "2022 - 2023"
    },
    {
      title: "Conception de systèmes d'information",
      icon: Building2,
      description: "Conception de SI pour gestion immobilière, vote et e-commerce. Modélisation UML/MERISE et conception de bases de données.",
      techs: ["UML", "MERISE", "MySQL"],
      date: "2022 - 2024"
    },
    {
      title: "Administration Système Ubuntu",
      icon: Server,
      description: "Configuration DNS/DHCP, gestion des utilisateurs et mise en place de la journalisation système.",
      techs: ["Ubuntu", "DNS", "DHCP", "Bash", "VirtualBox"],
      date: "2021 - 2022"
    }
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container-custom">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Projets
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 dark:bg-accent/10 rounded-xl">
                  <project.icon className="w-6 h-6 text-primary dark:text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start flex-wrap gap-2 mb-2">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                      {project.title}
                    </h3>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{project.date}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techs.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-primary dark:text-accent rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
