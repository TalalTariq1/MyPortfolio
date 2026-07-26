import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, ArrowRight, Download } from 'lucide-react'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const itemReduced = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3 } },
}

export default function Hero() {
  const shouldReduce = useReducedMotion()
  const variant = shouldReduce ? itemReduced : item

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="min-h-[100svh] flex flex-col items-center justify-center relative px-6 pt-24 pb-32"
    >
      {/* Subtle radial glow behind the name */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 45%, rgba(212,255,0,0.08) 0%, transparent 70%)',
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 text-center w-full px-4"
      >
        {/* Eyebrow label */}
        <motion.div variants={variant} className="mb-8 flex justify-center">
          <span className="inline-flex items-center gap-3 text-accent text-sm font-semibold tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={variant}
          className="font-display font-black uppercase leading-[0.85] tracking-tighter
            text-[clamp(4rem,15vw,14rem)] w-full
            text-[#0f0f0f] dark:text-[#f0f0f0]"
        >
          TALAL
          <br />
          <span className="text-accent">TARIQ</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={variant}
          className="mt-8 text-lg md:text-xl font-medium tracking-widest uppercase text-gray-500 dark:text-gray-400"
        >
          AI Engineer &amp; Backend Developer
        </motion.p>

        {/* Bio */}
        <motion.p
          variants={variant}
          className="mt-5 max-w-xl mx-auto text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
        >
          Computer Science student at FAST NUCES passionate about building
          AI-powered applications and scalable backend systems. I enjoy turning
          complex ideas into practical products through clean code, modern
          technologies, and continuous learning.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={variant}
          className="mt-12 flex flex-wrap items-center justify-center gap-8"
        >
          <motion.button
            id="view-projects-btn"
            onClick={scrollToProjects}
            whileHover={{ y: -2 }}
            className="flex items-center gap-3 text-[#0f0f0f] dark:text-white font-bold text-sm tracking-widest uppercase hover:text-accent dark:hover:text-accent transition-colors duration-200"
          >
            View Projects
            <ArrowRight size={18} />
          </motion.button>

          <motion.a
            id="hero-resume-btn"
            href="/resume.pdf"
            download="Talal_Tariq_Resume.pdf"
            whileHover={{ y: -2 }}
            className="flex items-center gap-3 text-gray-500 dark:text-gray-400 font-bold text-sm tracking-widest uppercase hover:text-accent dark:hover:text-accent transition-colors duration-200"
          >
            <Download size={17} />
            Resume
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      {!shouldReduce && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-400 dark:text-gray-600">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} className="animate-bounce_y" />
        </div>
      )}
    </section>
  )
}
