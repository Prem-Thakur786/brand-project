import { useState } from 'react'

export default function Contact() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    const contactInfo = [
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            label: 'Email',
            value: 'premAutoX@gmail.com',
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
            label: 'Phone',
            value: '+92 341 150 6639',
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            label: 'Location',
            value: 'Pakistan — Remote Worldwide',
        },
    ]

    const inputClass = "w-full bg-slate-800/60 border border-white/10 text-white placeholder-slate-500 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition"

    return (
        <div className="bg-slate-950 min-h-screen py-20 px-6">
            <div className="max-w-screen-xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Contact</span>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">Let's Work Together</h1>
                    <p className="text-slate-400 mt-4 max-w-xl mx-auto text-lg">
                        Have a project in mind? I'd love to hear about it. Send me a message and I'll get back to you within 24 hours.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
                    {/* Info panel */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass rounded-2xl p-6 glow">
                            <h2 className="font-bold text-white text-lg mb-6">Contact Info</h2>
                            <div className="space-y-5">
                                {contactInfo.map(({ icon, label, value }) => (
                                    <div key={label} className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-blue-500/15 border border-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 shrink-0">
                                            {icon}
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</p>
                                            <p className="text-slate-200 text-sm mt-0.5 font-medium">{value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-bold text-white mb-4">Response Time</h3>
                            <div className="space-y-3">
                                {[['Email', '< 24 hours'], ['Project Quote', '1-2 days'], ['Availability', 'Open to work']].map(([k, v]) => (
                                    <div key={k} className="flex justify-between items-center">
                                        <span className="text-slate-400 text-sm">{k}</span>
                                        <span className="text-blue-400 text-sm font-semibold">{v}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-bold text-white mb-4">Find Me Online</h3>
                            <div className="flex gap-2 flex-wrap">
                                {[
                                    { label: 'Facebook', href: 'https://www.facebook.com/PremAutoX/', color: 'hover:text-blue-500', viewBox: '0 0 24 24', d: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
                                    { label: 'GitHub', href: 'https://github.com/PremAutoX', color: 'hover:text-white', viewBox: '0 0 24 24', d: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' },
                                    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/PremAutoX', color: 'hover:text-blue-400', viewBox: '0 0 24 24', d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
                                    { label: 'Twitter / X', href: 'https://twitter.com/PremAutoX', color: 'hover:text-sky-400', viewBox: '0 0 24 24', d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
                                    { label: 'Instagram', href: 'https://www.instagram.com/PremAutoX', color: 'hover:text-pink-400', viewBox: '0 0 24 24', d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' },
                                ].map(({ label, href, color, viewBox, d }) => (
                                    <a key={label} href={href} target="_blank" rel="noreferrer" title={label}
                                        className={`w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 ${color} transition-all hover:-translate-y-0.5`}>
                                        <svg className="w-4 h-4" fill="currentColor" viewBox={viewBox}>
                                            <path d={d} />
                                        </svg>
                                        <span className="sr-only">{label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-3">
                        <div className="glass rounded-2xl p-8 glow">
                            {submitted ? (
                                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                                    <div className="w-16 h-16 bg-green-500/15 border border-green-500/30 rounded-full flex items-center justify-center">
                                        <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                                    <p className="text-slate-400">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                                    <button onClick={() => setSubmitted(false)} className="text-blue-400 text-sm hover:text-blue-300 transition-colors mt-2">
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <h2 className="font-bold text-white text-xl mb-6">Send a Message</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label htmlFor="name" className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Full Name</label>
                                            <input type="text" id="name" name="name" placeholder="John Doe" required className={inputClass} />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Email</label>
                                            <input type="email" id="email" name="email" placeholder="john@example.com" required className={inputClass} />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="subject" className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Subject</label>
                                        <input type="text" id="subject" name="subject" placeholder="Project Inquiry" required className={inputClass} />
                                    </div>
                                    <div>
                                        <label htmlFor="budget" className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Budget Range</label>
                                        <select id="budget" name="budget" className={inputClass}>
                                            <option value="" className="bg-slate-800">Select budget range</option>
                                            <option value="500-1000" className="bg-slate-800">$500 – $1,000</option>
                                            <option value="1000-5000" className="bg-slate-800">$1,000 – $5,000</option>
                                            <option value="5000+" className="bg-slate-800">$5,000+</option>
                                            <option value="discuss" className="bg-slate-800">Let's discuss</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">Message</label>
                                        <textarea id="message" name="message" rows={5} placeholder="Tell me about your project..." required className={`${inputClass} resize-none`} />
                                    </div>
                                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                                        Send Message
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
