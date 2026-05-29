import React from 'react'
import { useParams, Link } from 'react-router-dom'

function User() {
    const { userid } = useParams()
    return (
        <div className="bg-slate-950 min-h-screen flex items-center justify-center py-20 px-6">
            <div className="glass rounded-2xl p-10 max-w-sm w-full text-center glow">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl shadow-blue-500/25">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">User Profile</span>
                <h2 className="text-2xl font-bold text-white mt-2">{userid}</h2>
                <p className="text-slate-500 text-sm mt-2">
                    Viewing profile for ID: <span className="font-mono text-slate-300 bg-slate-800 px-2 py-0.5 rounded">{userid}</span>
                </p>
                <Link to="/" className="inline-flex items-center gap-2 mt-6 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Back to Home
                </Link>
            </div>
        </div>
    )
}

export default User
