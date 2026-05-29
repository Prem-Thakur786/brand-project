import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const navClass = ({ isActive }) =>
        `text-sm font-medium transition-colors duration-200 ${
            isActive ? 'text-blue-400' : 'text-slate-300 hover:text-white'
        }`

    const links = [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
        { to: '/github', label: 'GitHub' },
    ]

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/5' : 'bg-transparent'}`}>
            <nav className="max-w-screen-xl mx-auto px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-white text-sm shadow-lg shadow-blue-500/30">
                        P
                    </div>
                    <span className="font-bold text-white text-lg">
                        Prem<span className="text-blue-400">AutoX</span>
                    </span>
                </Link>

                {/* Desktop nav */}
                <ul className="hidden lg:flex items-center gap-8">
                    {links.map(({ to, label }) => (
                        <li key={to}>
                            <NavLink to={to} end={to === '/'} className={navClass}>{label}</NavLink>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <div className="hidden lg:flex items-center gap-3">
                    <Link to="/contact" className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-4 py-2">
                        Hire Me
                    </Link>
                    <Link to="/contact" className="text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-lg transition-colors shadow-lg shadow-blue-600/25">
                        Get in Touch
                    </Link>
                </div>

                {/* Mobile toggle */}
                <button
                    className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
                    onClick={() => setMenuOpen(o => !o)}
                    aria-label="Toggle menu"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {menuOpen
                            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                    </svg>
                </button>
            </nav>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="lg:hidden bg-slate-900/98 backdrop-blur-md border-t border-white/5 px-6 py-4">
                    <ul className="flex flex-col gap-4 mb-4">
                        {links.map(({ to, label }) => (
                            <li key={to}>
                                <NavLink to={to} end={to === '/'} className={navClass} onClick={() => setMenuOpen(false)}>
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" onClick={() => setMenuOpen(false)} className="block w-full text-center text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-lg transition-colors">
                        Get in Touch
                    </Link>
                </div>
            )}
        </header>
    )
}
