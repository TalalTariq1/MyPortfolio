const NAV_LINKS = [
  { label: 'About',    href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Connect',  href: '#connect' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const handleClick = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Copyright */}
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {year}{' '}
          <span className="font-semibold text-[#0f0f0f] dark:text-white">
            Talal Tariq
          </span>
          . All rights reserved.
        </p>

        {/* Quick links */}
        <nav aria-label="Footer navigation" className="flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleClick(e, href)}
              className="px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-accent dark:hover:text-accent transition-colors duration-200 rounded-md"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
