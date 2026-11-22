import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  const shouldReduce = useReducedMotion()

  return (
    <Link to={`/projects/${project.slug}`} className="block group h-full">
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={
          shouldReduce
            ? { duration: 0.2 }
            : { duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }
        }
        className="w-full flex flex-col gap-6 cursor-pointer h-full"
      >
        {/* Full Bleed Image container */}
        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 dark:bg-[#111] transition-colors duration-500">
          <img 
            src={project.image} 
            alt={project.imageAlt || project.title} 
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-[0.22,1,0.36,1]"
          />
          {/* Subtle overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

        {/* Text Section (Minimal, no borders) */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <h3 className="font-display font-black uppercase text-3xl md:text-4xl tracking-tight text-[#0f0f0f] dark:text-[#f0f0f0] group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
            <p className="mt-2 text-sm md:text-base text-gray-500 dark:text-gray-400 line-clamp-2 max-w-lg">
              {project.cardDescription}
            </p>
          </div>
          
          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto mt-2 sm:mt-0">
            <span className="text-sm font-bold tracking-widest text-accent/80 uppercase sm:mb-3">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="w-10 h-10 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-[#0f0f0f] text-gray-500 dark:text-gray-400 transition-all duration-300">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}
