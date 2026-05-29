import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <div className="bg-slate-950 min-h-screen flex items-center justify-center px-6">
            <div className="text-center space-y-6 max-w-md">
                <div className="relative">
                    <p className="text-[10rem] font-black text-slate-800 leading-none select-none">404</p>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 bg-blue-500/15 border border-blue-500/20 rounded-2xl flex items-center justify-center">
                            <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-white">Page Not Found</h1>
                    <p className="text-slate-400 mt-2">Looks like this page doesn't exist or was moved.</p>
                </div>
                <div className="flex gap-4 justify-center">
                    <Link to="/" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-600/25">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </Link>
                    <Link to="/contact" className="inline-flex items-center gap-2 glass text-white font-semibold px-6 py-3 rounded-xl transition-all hover:bg-white/10">
                        Contact Me
                    </Link>
                </div>
            </div>
        </div>
    )
}
