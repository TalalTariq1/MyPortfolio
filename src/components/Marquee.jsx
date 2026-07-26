import { motion, useReducedMotion } from 'framer-motion'

const SKILLS = [
  'React',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'Python',
  'FastAPI',
  'MongoDB',
  'C++',
  'Git',
  'GitHub',
  'Vercel',
]

// Duplicated twice for seamless infinite loop
const TRACK = [...SKILLS, ...SKILLS, ...SKILLS, ...SKILLS]

// Simple skill icons using colored circles — can be swapped for SVG icons
const SKILL_COLORS = {
  'React': '#61DAFB',
  'TypeScript': '#3178C6',
  'JavaScript': '#F7DF1E',
  'Node.js': '#339933',
  'Express.js': '#000000',
  'Python': '#3776AB',
  'FastAPI': '#009688',
  'MongoDB': '#47A248',
  'C++': '#00599C',
  'Git': '#F05032',
  'GitHub': '#181717',
  'Vercel': '#000000',
}

function SkillPill({ name }) {
  const color = SKILL_COLORS[name] || 'rgb(var(--color-accent))'
  return (
    <div className="flex items-center gap-2.5 px-5 py-3 rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 whitespace-nowrap select-none mx-2">
      <span
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{name}</span>
    </div>
  )
}

export default function Marquee() {
  const shouldReduce = useReducedMotion()

  return (
    <section
      id="skills"
      className="py-28 px-0 overflow-hidden"
      aria-label="Skills marquee"
    >
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black uppercase text-5xl md:text-6xl section-heading"
        >
          Skills
        </motion.h2>
      </div>

      {/* Fade edges */}
      <div className="relative">
        {/* Light mode fade edges */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none dark:hidden"
          style={{ background: 'linear-gradient(to right, #ffffff, transparent)' }}
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none dark:hidden"
          style={{ background: 'linear-gradient(to left, #ffffff, transparent)' }}
        />
        {/* Dark mode fade edges */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none hidden dark:block"
          style={{ background: 'linear-gradient(to right, #0f0f0f, transparent)' }}
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none hidden dark:block"
          style={{ background: 'linear-gradient(to left, #0f0f0f, transparent)' }}
        />

        {/* Track */}
        <div
          className={`marquee-track py-1 ${shouldReduce ? '' : ''}`}
          style={shouldReduce ? { animation: 'none' } : {}}
        >
          {TRACK.map((skill, i) => (
            <SkillPill key={`${skill}-${i}`} name={skill} />
          ))}
        </div>
      </div>
    </section>
  )
}
