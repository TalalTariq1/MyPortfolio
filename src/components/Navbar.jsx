import { useState, useEffect, useCallback } from 'react'
import { Moon, Sun, Menu, X, Download } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollSpy } from '../hooks/useScrollSpy'

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Connect',  href: '#connect' },
]

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'connect']

export default function Navbar() {
  const [dark, setDark] = useState(
    () => document.documentElement.classList.contains('dark')
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useScrollSpy(SECTION_IDS, 80)

  // Handle scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Toggle dark mode
  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  // Smooth scroll on nav click
  const handleNavClick = useCallback((e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
          ${scrolled
            ? 'bg-white/90 dark:bg-[#0f0f0f]/90 backdrop-blur-md'
            : 'bg-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            aria-label="Talal Tariq — Back to top"
            className="relative flex items-center justify-center w-10 h-10 rounded-xl overflow-hidden group"
          >
            {/* The rotating streak */}
            <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_60%,rgb(var(--color-accent))_100%)] animate-[spin_3s_linear_infinite] opacity-70 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Inner mask */}
            <div className="absolute inset-[1.5px] rounded-xl bg-white dark:bg-[#0f0f0f] z-10 flex items-center justify-center transition-colors duration-300 group-hover:bg-gray-50 dark:group-hover:bg-white/5">
              <span className="font-display font-black text-xl tracking-tight text-[#0f0f0f] dark:text-white transition-colors duration-200">
                T<span className="text-accent group-hover:text-white transition-colors duration-200">.</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#', '')
              const isActive = activeId === id
              return (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200
                    ${isActive
                      ? 'text-accent'
                      : 'text-gray-600 dark:text-gray-400 hover:text-[#0f0f0f] dark:hover:text-white'
                    }`}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-1 left-4 right-4 h-[2px] bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 35 }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              id="dark-mode-toggle"
              onClick={toggleDark}
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors duration-200"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Resume download */}
            <a
              id="resume-download-btn"
              href="/resume.pdf"
              download="Talal_Tariq_Resume.pdf"
              className="flex items-center gap-2 px-4 py-2 text-sm font-bold tracking-widest uppercase text-[#0f0f0f] dark:text-white hover:text-accent dark:hover:text-accent transition-colors duration-200"
            >
              <Download size={16} />
              Resume
            </a>
          </div>

          {/* Mobile: dark toggle + hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleDark}
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg text-gray-600 dark:text-gray-300"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed top-16 left-0 right-0 z-40 glass border-b border-gray-200/60 dark:border-white/10 shadow-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href }) => {
                const id = href.replace('#', '')
                const isActive = activeId === id
                return (
                  <a
                    key={label}
                    href={href}
                    onClick={(e) => handleNavClick(e, href)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200
                      ${isActive
                        ? 'text-accent bg-accent/10'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                  >
                    {label}
                  </a>
                )
              })}
              <a
                href="/resume.pdf"
                download="Talal_Tariq_Resume.pdf"
                className="mt-2 flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold text-accent border border-accent hover:bg-accent hover:text-white transition-all duration-200"
              >
                <Download size={14} />
                Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
