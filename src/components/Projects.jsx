import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Projects() {
  const shouldReduce = useReducedMotion()
  const variant = shouldReduce ? { hidden: { opacity: 0 }, show: { opacity: 1 } } : fadeUp

  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <motion.div
          variants={variant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <h2 className="font-display font-black uppercase text-5xl md:text-6xl section-heading">
            Projects
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
            Click any card to see the full breakdown — stack, details, and links.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
