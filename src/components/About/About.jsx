export default function About() {
    const timeline = [
        { year: '2021', title: 'Started Freelancing', desc: 'Began taking on web development projects, building React frontends and REST APIs.' },
        { year: '2022', title: 'Automation Focus', desc: 'Expanded into Python automation, building scrapers, bots, and workflow tools for clients.' },
        { year: '2023', title: 'Full-Stack Mastery', desc: 'Delivered 15+ full-stack projects including SaaS platforms, dashboards, and e-commerce apps.' },
        { year: '2024', title: 'PremAutoX Brand', desc: 'Launched PremAutoX — a personal brand focused on web apps and automation solutions.' },
    ]

    const values = [
        { icon: '⚡', title: 'Speed', desc: 'Fast delivery without cutting corners on quality.' },
        { icon: '🎯', title: 'Precision', desc: 'Every line of code serves a purpose.' },
        { icon: '🤝', title: 'Reliability', desc: 'Deadlines are commitments, not suggestions.' },
        { icon: '🔄', title: 'Iteration', desc: 'Continuous improvement until you\'re 100% satisfied.' },
    ]

    return (
        <div className="bg-slate-950 min-h-screen">
            {/* Hero */}
            <section className="relative py-24 px-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
                <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-6">
                        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">About Me</span>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
                            I'm Prem — <br />
                            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                Developer & Automator
                            </span>
                        </h1>
                        <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                            I'm a full-stack developer passionate about building web applications and automation solutions
                            that make businesses more efficient. I specialize in turning complex problems into clean,
                            elegant software.
                        </p>
                        <p className="text-slate-400 leading-relaxed max-w-xl">
                            Under the <span className="text-white font-semibold">PremAutoX</span> brand, I work with
                            startups and businesses to deliver production-ready software — from MVPs to enterprise-grade
                            platforms.
                        </p>
                        <div className="flex gap-4">
                            <a href="/contact" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-600/25">
                                Work With Me
                            </a>
                            <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 glass text-white font-semibold px-6 py-3 rounded-xl transition-all hover:bg-white/10">
                                GitHub Profile
                            </a>
                        </div>
                    </div>

                    {/* Profile card */}
                    <div className="flex-shrink-0 w-full max-w-xs">
                        <div className="glass rounded-3xl p-8 text-center glow">
                            <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center text-5xl font-black text-white mx-auto shadow-xl shadow-blue-500/30">
                                P
                            </div>
                            <h2 className="text-xl font-bold text-white mt-4">Prem</h2>
                            <p className="text-blue-400 text-sm font-medium">PremAutoX</p>
                            <p className="text-slate-500 text-xs mt-1">Full-Stack Developer</p>
                            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
                                {[['3+', 'Years'], ['20+', 'Projects'], ['10+', 'Clients']].map(([n, l]) => (
                                    <div key={l}>
                                        <p className="text-lg font-bold text-white">{n}</p>
                                        <p className="text-xs text-slate-500">{l}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 px-6 bg-slate-900/40">
                <div className="max-w-screen-xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">My Principles</span>
                        <h2 className="text-3xl font-extrabold text-white mt-3">What I Stand For</h2>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map(({ icon, title, desc }) => (
                            <div key={title} className="glass rounded-2xl p-6 text-center hover:bg-white/10 transition-all hover:-translate-y-1">
                                <div className="text-3xl mb-3">{icon}</div>
                                <h3 className="font-bold text-white mb-2">{title}</h3>
                                <p className="text-slate-400 text-sm">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-20 px-6 max-w-screen-xl mx-auto">
                <div className="text-center mb-12">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Journey</span>
                    <h2 className="text-3xl font-extrabold text-white mt-3">My Story</h2>
                </div>
                <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 to-transparent" />
                    <div className="space-y-8">
                        {timeline.map(({ year, title, desc }) => (
                            <div key={year} className="flex gap-6 items-start">
                                <div className="flex-shrink-0 w-16 h-16 glass rounded-xl flex items-center justify-center border border-blue-500/30 z-10">
                                    <span className="text-blue-400 font-bold text-sm">{year}</span>
                                </div>
                                <div className="glass rounded-xl p-5 flex-1 hover:bg-white/10 transition-all">
                                    <h3 className="font-bold text-white mb-1">{title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
