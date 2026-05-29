import React from 'react'
import { Link } from 'react-router-dom'

const services = [
    {
        icon: '🌐',
        title: 'Full-Stack Web Apps',
        desc: 'End-to-end web applications built with React, Node.js, and modern databases — fast, scalable, and production-ready.',
    },
    {
        icon: '⚙️',
        title: 'Automation Solutions',
        desc: 'Custom automation scripts and bots that eliminate repetitive tasks, saving you hours every week.',
    },
    {
        icon: '🔌',
        title: 'API Development',
        desc: 'RESTful and GraphQL APIs designed for performance, security, and seamless third-party integrations.',
    },
    {
        icon: '🚀',
        title: 'Performance Optimization',
        desc: 'Audit and optimize existing apps for speed, SEO, and Core Web Vitals to boost user experience.',
    },
    {
        icon: '🛡️',
        title: 'Secure Architecture',
        desc: 'Security-first design with authentication, authorization, and data protection best practices.',
    },
    {
        icon: '📊',
        title: 'Dashboard & Analytics',
        desc: 'Beautiful, data-rich dashboards that turn raw data into actionable business insights.',
    },
]

const skills = [
    { name: 'React / Next.js', level: 92 },
    { name: 'Node.js / Express', level: 88 },
    { name: 'Python / Automation', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'PostgreSQL / MongoDB', level: 82 },
    { name: 'Docker / CI-CD', level: 75 },
]

const projects = [
    {
        title: 'AutoFlow Dashboard',
        desc: 'A real-time automation monitoring dashboard with drag-and-drop workflow builder.',
        tags: ['React', 'Node.js', 'WebSocket'],
        color: 'from-blue-600 to-cyan-500',
    },
    {
        title: 'E-Commerce Platform',
        desc: 'Full-stack e-commerce solution with payment integration, inventory management, and analytics.',
        tags: ['Next.js', 'Stripe', 'PostgreSQL'],
        color: 'from-violet-600 to-purple-500',
    },
    {
        title: 'Web Scraper Suite',
        desc: 'Scalable web scraping automation with scheduling, proxy rotation, and data export.',
        tags: ['Python', 'Selenium', 'MongoDB'],
        color: 'from-orange-500 to-amber-400',
    },
]

export default function Home() {
    return (
        <div className="bg-slate-950">
            {/* ── Hero ── */}
            <section className="relative min-h-screen flex items-center overflow-hidden">
                {/* Background grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]" />
                {/* Glow blobs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="relative max-w-screen-xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold px-4 py-2 rounded-full">
                            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                            Available for freelance work
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
                            Hi, I'm <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Prem</span>
                            <br />
                            <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-300">
                                Full-Stack Developer
                            </span>
                        </h1>

                        <p className="text-slate-400 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            I build <span className="text-white font-medium">web apps & automation solutions</span> that solve real problems.
                            From idea to deployment — fast, clean, and scalable.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5">
                                Start a Project
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                            <Link to="/about" className="inline-flex items-center justify-center gap-2 glass text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:bg-white/10">
                                View My Work
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-8 justify-center lg:justify-start pt-4">
                            {[['3+', 'Years Exp.'], ['20+', 'Projects'], ['100%', 'Satisfaction']].map(([num, label]) => (
                                <div key={label}>
                                    <p className="text-2xl font-bold text-white">{num}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">{label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Avatar card */}
                    <div className="flex-shrink-0">
                        <div className="relative w-72 h-72 lg:w-80 lg:h-80">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-3xl rotate-6 opacity-20" />
                            <div className="relative glass rounded-3xl w-full h-full flex flex-col items-center justify-center gap-4 glow">
                                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center text-4xl font-black text-white shadow-xl">
                                    P
                                </div>
                                <div className="text-center">
                                    <p className="font-bold text-white text-xl">PremAutoX</p>
                                    <p className="text-slate-400 text-sm">Full-Stack Developer</p>
                                    <p className="text-slate-500 text-xs mt-1">Web Apps & Automation</p>
                                </div>
                                <div className="flex gap-2">
                                    {['React', 'Node', 'Python'].map(t => (
                                        <span key={t} className="text-xs bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-500/20">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-bounce">
                    <span className="text-xs">Scroll</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </section>

            {/* ── Services ── */}
            <section className="py-24 px-6 max-w-screen-xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">What I Do</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">Services I Offer</h2>
                    <p className="text-slate-400 mt-4 max-w-xl mx-auto">From building full-stack applications to automating complex workflows — I've got you covered.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map(({ icon, title, desc }) => (
                        <div key={title} className="glass rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 group cursor-default">
                            <div className="text-3xl mb-4">{icon}</div>
                            <h3 className="font-bold text-white text-lg mb-2 group-hover:text-blue-400 transition-colors">{title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Skills ── */}
            <section className="py-24 px-6 bg-slate-900/50">
                <div className="max-w-screen-xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Tech Stack</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">Skills & Expertise</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                        {skills.map(({ name, level }) => (
                            <div key={name}>
                                <div className="flex justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-300">{name}</span>
                                    <span className="text-sm text-blue-400 font-semibold">{level}%</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-1000"
                                        style={{ width: `${level}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Tech badges */}
                    <div className="flex flex-wrap justify-center gap-3 mt-12">
                        {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Git', 'AWS', 'Tailwind CSS'].map(tech => (
                            <span key={tech} className="glass text-slate-300 text-xs font-medium px-4 py-2 rounded-full hover:text-blue-400 hover:border-blue-500/30 transition-colors cursor-default">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Projects ── */}
            <section className="py-24 px-6 max-w-screen-xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Portfolio</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">Featured Projects</h2>
                    <p className="text-slate-400 mt-4 max-w-xl mx-auto">A selection of projects that showcase my skills across web development and automation.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map(({ title, desc, tags, color }) => (
                        <div key={title} className="glass rounded-2xl overflow-hidden hover:-translate-y-1 transition-all group">
                            <div className={`h-2 bg-gradient-to-r ${color}`} />
                            <div className="p-6">
                                <h3 className="font-bold text-white text-lg mb-2 group-hover:text-blue-400 transition-colors">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-4">{desc}</p>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map(tag => (
                                        <span key={tag} className="text-xs bg-slate-800 text-slate-400 px-2.5 py-1 rounded-full">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto text-center glass rounded-3xl p-12 glow">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                        Ready to build something <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">amazing?</span>
                    </h2>
                    <p className="text-slate-400 mb-8 text-lg">Let's turn your idea into a real product. I'm available for freelance projects.</p>
                    <Link to="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-10 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:-translate-y-0.5">
                        Let's Talk
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </section>
        </div>
    )
}
