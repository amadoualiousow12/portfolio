import React from 'react'
import { motion } from 'framer-motion'
import { Code, Database, BarChart, GitBranch, FileSpreadsheet, Users } from 'lucide-react'

const Competences = () => {
  const competences = [
    {
      category: "Programmation",
      icon: Code,
      items: ["HTML", "CSS", "PYTHON", "JAVA", "PHP", "SQL"]
    },
    {
      category: "Bases de données & Modélisation",
      icon: Database,
      items: ["MySQL", "PostgreSQL", "SQL", "UML", "MERISE"]
    },
    {
      category: "Analyse de données",
      icon: BarChart,
      items: ["Excel", "Python (Pandas, NumPy, Matplotlib, Seaborn)", "SQL", "Power BI"]
    },
    {
      category: "Outils & Gestion de projet",
      icon: GitBranch,
      items: ["Git/GitHub", "Docker", "JIRA", "Google Colab", "VSCode", "VirtualBox", "R", "Canva", "Streamlit", "LaTeX"]
    },
    {
      category: "Pack Office",
      icon: FileSpreadsheet,
      items: ["Word", "Excel", "PowerPoint"]
    },
    {
      category: "Compétences transversales",
      icon: Users,
      items: ["Esprit d'analyse", "Travail d'équipe", "Adaptabilité"]
    }
  ]

  return (
    <section id="competences" className="py-20">
      <div className="container-custom">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Compétences
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {competences.map((comp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 dark:bg-accent/10 rounded-lg">
                  <comp.icon className="w-6 h-6 text-primary dark:text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                  {comp.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {comp.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Competences
