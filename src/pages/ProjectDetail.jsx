import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Github, ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } },
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = projects.find((p) => p.slug === slug)

  // #region agent log
  useEffect(() => {
    fetch('http://127.0.0.1:7865/ingest/a9c9caa1-2f44-4356-ad7e-3f0d8fa83502',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'fee14c'},body:JSON.stringify({sessionId:'fee14c',location:'ProjectDetail.jsx:mount',message:'ProjectDetail mounted',data:{slug,projectFound:!!project,projectTitle:project?.title??null},timestamp:Date.now(),hypothesisId:'D',runId:'pre-fix'})}).catch(()=>{});
    const t = setTimeout(() => {
      const root = document.querySelector('[data-debug-page-root="project-detail"]');
      const opacity = root ? getComputedStyle(root).opacity : 'no-root';
      fetch('http://127.0.0.1:7865/ingest/a9c9caa1-2f44-4356-ad7e-3f0d8fa83502',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'fee14c'},body:JSON.stringify({sessionId:'fee14c',location:'ProjectDetail.jsx:opacity-check',message:'Computed opacity after mount',data:{slug,opacity,rootExists:!!root},timestamp:Date.now(),hypothesisId:'B',runId:'pre-fix'})}).catch(()=>{});
    }, 500);
    return () => clearTimeout(t);
  }, [slug, project]);
  // #endregion

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="font-display font-black uppercase text-5xl mb-4">
            Project Not Found
          </h1>
          <button
            onClick={() => navigate('/')}
            className="text-accent hover:underline flex items-center gap-2 mx-auto"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      data-debug-page-root="project-detail"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onAnimationStart={(definition) => {
        // #region agent log
        fetch('http://127.0.0.1:7865/ingest/a9c9caa1-2f44-4356-ad7e-3f0d8fa83502',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'fee14c'},body:JSON.stringify({sessionId:'fee14c',location:'ProjectDetail.jsx:onAnimationStart',message:'Page animation started',data:{definition,slug},timestamp:Date.now(),hypothesisId:'B',runId:'pre-fix'})}).catch(()=>{});
        // #endregion
      }}
      onAnimationComplete={(definition) => {
        // #region agent log
        fetch('http://127.0.0.1:7865/ingest/a9c9caa1-2f44-4356-ad7e-3f0d8fa83502',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'fee14c'},body:JSON.stringify({sessionId:'fee14c',location:'ProjectDetail.jsx:onAnimationComplete',message:'Page animation completed',data:{definition,slug},timestamp:Date.now(),hypothesisId:'B',runId:'pre-fix'})}).catch(()=>{});
        // #endregion
      }}
    >
      <Navbar />

      <main className="pt-28 pb-16 px-6 min-h-screen">
        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
          >
            {/* Back link */}
            <motion.div variants={item} className="mb-10">
              <button
                id="back-to-projects"
                onClick={() => {
                  navigate('/')
                  setTimeout(() => {
                    document
                      .getElementById('projects')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }, 100)
                }}
                className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-accent transition-colors duration-200"
              >
                <ArrowLeft size={15} />
                Back to Projects
              </button>
            </motion.div>

            {/* Project number */}
            <motion.p variants={item} className="text-xs font-bold tracking-widest text-accent uppercase mb-3">
              Project
            </motion.p>

            {/* Title */}
            <motion.h1
              variants={item}
              className="font-display font-black uppercase text-5xl md:text-7xl leading-none tracking-tight mb-6"
            >
              {project.title}
            </motion.h1>

            {/* Divider */}
            <motion.div
              variants={item}
              className="w-12 h-1 bg-accent rounded-full mb-8"
            />

            {/* Full description */}
            <motion.p
              variants={item}
              className="text-gray-600 dark:text-gray-400 leading-relaxed text-base md:text-lg mb-10 whitespace-pre-line"
            >
              {project.fullDescription}
            </motion.p>

            {/* Tech tags */}
            <motion.div variants={item} className="mb-10">
              <p className="text-xs font-bold tracking-widest text-accent uppercase mb-4">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-gray-600 dark:text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-4">
              <motion.a
                id={`github-link-${project.slug}`}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0f0f0f] dark:bg-white text-white dark:text-[#0f0f0f] font-semibold text-sm hover:opacity-90 transition-opacity duration-200"
              >
                <Github size={16} />
                View on GitHub
              </motion.a>

              {project.live && (
                <motion.a
                  id={`live-link-${project.slug}`}
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl border border-accent text-accent font-semibold text-sm hover:bg-accent hover:text-white transition-all duration-200"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </motion.a>
              )}
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </motion.div>
  )
}
