import { useEffect, useState } from 'react'

const navItems = ['HOME', 'ABOUT', 'WORK', 'CRAFT', 'AWARDS', 'PRESS', 'CAREERS', 'CONTACT']

export default function MaiasNavbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] h-[55px] flex items-center justify-between px-8 md:px-16 transition-all duration-500 ${
        scrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center">
        <span className="font-bold tracking-wider text-white text-lg">DESIGN LINGO</span>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className="text-white/90 text-xs font-normal tracking-[0.2em] hover:opacity-70 transition-opacity"
          >
            {item}
          </a>
        ))}
      </nav>

      <button className="md:hidden text-white">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </header>
  )
}