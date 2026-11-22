import { motion, useReducedMotion } from 'framer-motion'
import { Github, Mail, Linkedin } from 'lucide-react'

const LINKS = [
  {
    id: 'connect-github',
    label: 'GitHub',
    href: 'https://github.com/TalalTariq1',
    icon: Github,
    description: 'See my code',
  },
  {
    id: 'connect-email',
    label: 'Email',
    href: 'mailto:talaltariq1249@gmail.com',
    icon: Mail,
    description: 'Send a message',
  },
  {
    id: 'connect-linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/talal-tariq11',
    icon: Linkedin,
    description: 'Connect with me',
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Connect() {
  const shouldReduce = useReducedMotion()

  return (
    <section id="connect" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <h2 className="font-display font-black uppercase text-5xl md:text-6xl section-heading">
            Connect
          </h2>
        </motion.div>

        {/* Inner Content (No borders) */}
        <div className="relative">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="absolute -bottom-40 -right-20 w-96 h-96 rounded-full pointer-events-none opacity-20"
            style={{ background: 'radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 70%)' }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="font-display font-black uppercase text-5xl md:text-7xl mb-6 leading-[0.9]"
          >
            Let's build something
            <br />
            <span className="text-accent">together.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 mb-16 text-lg max-w-xl"
          >
            I'm open to internships, collaborations, and interesting projects.
            Reach out through any of the links below.
          </motion.p>

          {/* Social links */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-col gap-6"
          >
            {LINKS.map(({ id, label, href, icon: Icon, description }) => (
              <motion.a
                key={id}
                id={id}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                variants={item}
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 group w-max"
              >
                <div className="text-gray-400 group-hover:text-accent transition-colors duration-300">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-display font-black uppercase tracking-tight text-[#0f0f0f] dark:text-[#f0f0f0] group-hover:text-accent transition-colors duration-300">
                    {label}
                  </p>
                  <p className="text-sm tracking-widest uppercase text-gray-500 dark:text-gray-400 mt-1">
                    {description}
                  </p>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
