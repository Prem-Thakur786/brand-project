import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

    return (
        <div className="bg-slate-950 min-h-screen py-20 px-6">
            <div className="max-w-screen-xl mx-auto">
                <div className="text-center mb-12">
                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">Open Source</span>
                    <h1 className="text-4xl font-extrabold text-white mt-3">GitHub Profile</h1>
                </div>

                <div className="max-w-2xl mx-auto space-y-6">
                    {/* Profile card */}
                    <div className="glass rounded-2xl p-8 glow flex flex-col sm:flex-row items-center sm:items-start gap-6">
                        <img
                            src={data.avatar_url}
                            alt={data.name}
                            className="w-24 h-24 rounded-2xl border-2 border-blue-500/30 shadow-xl shadow-blue-500/10 shrink-0"
                        />
                        <div className="flex-1 text-center sm:text-left">
                            <h2 className="text-2xl font-bold text-white">{data.name}</h2>
                            <p className="text-blue-400 font-medium text-sm mt-0.5">@{data.login}</p>
                            {data.bio && <p className="text-slate-400 text-sm mt-3 leading-relaxed">{data.bio}</p>}
                            {data.location && (
                                <p className="text-slate-500 text-xs mt-2 flex items-center gap-1 justify-center sm:justify-start">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {data.location}
                                </p>
                            )}
                            <a
                                href={data.html_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 mt-4 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 .333A9.911 9.911 0 0 0 6.866 19.65c.5.092.678-.215.678-.477 0-.237-.01-1.017-.014-1.845-2.757.6-3.338-1.169-3.338-1.169a2.627 2.627 0 0 0-1.1-1.451c-.9-.615.07-.6.07-.6a2.084 2.084 0 0 1 1.518 1.021 2.11 2.11 0 0 0 2.884.823c.044-.503.268-.973.63-1.325-2.2-.25-4.516-1.1-4.516-4.9A3.832 3.832 0 0 1 4.7 7.068a3.56 3.56 0 0 1 .095-2.623s.832-.266 2.726 1.016a9.409 9.409 0 0 1 4.962 0c1.89-1.282 2.717-1.016 2.717-1.016.366.83.402 1.768.1 2.623a3.827 3.827 0 0 1 1.02 2.659c0 3.807-2.319 4.644-4.525 4.889a2.366 2.366 0 0 1 .673 1.834c0 1.326-.012 2.394-.012 2.72 0 .263.18.572.681.475A9.911 9.911 0 0 0 10 .333Z" clipRule="evenodd" />
                                </svg>
                                View on GitHub
                            </a>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { label: 'Followers', value: data.followers?.toLocaleString(), icon: '👥' },
                            { label: 'Following', value: data.following?.toLocaleString(), icon: '➕' },
                            { label: 'Public Repos', value: data.public_repos, icon: '📦' },
                        ].map(({ label, value, icon }) => (
                            <div key={label} className="glass rounded-2xl p-5 text-center hover:bg-white/10 transition-all hover:-translate-y-1">
                                <div className="text-2xl mb-2">{icon}</div>
                                <p className="text-2xl font-bold text-white">{value}</p>
                                <p className="text-slate-500 text-xs mt-1">{label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Extra info */}
                    {(data.company || data.blog) && (
                        <div className="glass rounded-2xl p-6">
                            <h3 className="font-bold text-white mb-4">More Info</h3>
                            <div className="space-y-3">
                                {data.company && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <span className="text-slate-500">Company</span>
                                        <span className="text-slate-200">{data.company}</span>
                                    </div>
                                )}
                                {data.blog && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <span className="text-slate-500">Website</span>
                                        <a href={data.blog} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">{data.blog}</a>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Github

// eslint-disable-next-line react-refresh/only-export-components

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/Prem-Thakur786')
    return response.json()
}
