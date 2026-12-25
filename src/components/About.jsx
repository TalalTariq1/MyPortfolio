import { motion, useReducedMotion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const fadeUpReduced = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3 } },
}

// Curated skill groups (~18 most impactful, grouped by category)
const skillGroups = [
  {
    label: 'Languages',
    skills: [
      { name: 'JavaScript', pct: 90 },
      { name: 'Python', pct: 85 },
      { name: 'TypeScript', pct: 80 },
      { name: 'HTML & CSS', pct: 92 },
      { name: 'C++', pct: 80 },
    ],
  },
  {
    label: 'Frontend & Backend',
    skills: [
      { name: 'React', pct: 90 },
      { name: 'Node.js / Express.js', pct: 88 },
      { name: 'FastAPI', pct: 82 },
      { name: 'REST APIs', pct: 90 },
      { name: 'JWT Authentication', pct: 88 },
    ],
  },
  {
    label: 'AI & Machine Learning',
    skills: [
      { name: 'LLM Integration', pct: 85 },
      { name: 'Prompt Engineering', pct: 85 },
      { name: 'RAG Pipelines', pct: 80 },
      { name: 'Vector Embeddings', pct: 80 },
    ],
  },
  {
    label: 'Databases & Tools',
    skills: [
      { name: 'MongoDB', pct: 85 },
      { name: 'Git & GitHub', pct: 90 },
      { name: 'Vercel / Railway', pct: 88 },
      { name: 'Postman', pct: 90 },
    ],
  },
]

function SkillBar({ name, pct, index }) {
  const shouldReduce = useReducedMotion()

  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{name}</span>
        <span className="text-xs font-semibold text-accent">{pct}%</span>
      </div>
      <div className="h-1.5 w-full bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-accent rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, margin: '-50px' }}
          transition={
            shouldReduce
              ? { duration: 0 }
              : { duration: 1.0, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }
          }
        />
      </div>
    </div>
  )
}

export default function About() {
  const shouldReduce = useReducedMotion()
  const variant = shouldReduce ? fadeUpReduced : fadeUp

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <motion.div
          variants={variant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16"
        >
          <h2 className="font-display font-black uppercase text-5xl md:text-6xl section-heading">
            About
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — bio text */}
          <motion.div
            variants={variant}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="space-y-6 text-[#0f0f0f] dark:text-[#f0f0f0] leading-relaxed text-lg md:text-xl"
          >
            <p>
              I am a Computer Science student at FAST NUCES with a strong passion
              for AI engineering and backend development. I enjoy building software
              that solves real-world problems and constantly challenge myself by
              creating projects that combine modern web technologies with artificial
              intelligence. Every project I build is an opportunity to learn
              something new, improve my problem-solving skills, and become a better
              engineer.
            </p>
            <p>
              Over the past few years I have developed full-stack web applications,
              REST APIs, AI-powered tools, and production-ready systems using React,
              Node.js, FastAPI, MongoDB, and Python. My projects include DocuQuery,
              a full-stack RAG document intelligence platform, an AI News
              Summarization and RAG pipeline, and StayScape, a complete hotel
              booking platform with authentication, role-based access control, and
              cloud deployment.
            </p>
            <p>
              My long-term goal is to become an AI Engineer who builds intelligent
              products that create real value for people. I believe the best way to
              learn is by building — which is why I spend much of my time exploring
              new technologies, experimenting with ideas, and continuously improving
              my skills through personal projects.
            </p>
          </motion.div>

          {/* Right — skill bars */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.label}
                variants={variant}
                className="mb-8"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
                  {group.label}
                </p>
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    pct={skill.pct}
                    index={gi * 5 + si}
                  />
                ))}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
