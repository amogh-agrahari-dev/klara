import Link from 'next/link';
import React from 'react'
import axios from 'axios';

export default function Register() {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState(""); 

    const handleRegister = async() => {
        const {data} = await axios.post("/api/auth/register", {
            name: name,
            email: email,
            password: password
        })
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 overflow-hidden font-sans px-4">
            {/* Glowing Ambient Blobs */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Main Form Card */}
            <div className="w-full max-w-md p-8 md:p-10 bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 rounded-3xl shadow-2xl relative z-10 flex flex-col justify-center transition-all duration-300 hover:border-slate-700/50">
                
                {/* Logo & Header */}
                <div className="flex flex-col items-center space-y-4 mb-6">
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                        <img 
                            src="http://localhost:3000/favicon.ico" 
                            className="relative w-20 h-20 mx-auto bg-slate-900 rounded-full p-1.5 transition-transform duration-300 group-hover:scale-105" 
                            alt="Klara Logo" 
                        />
                    </div>
                    <div className="text-center">
                        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                            Create Account
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">Get started with your Klara account</p>
                    </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-5">
                    <div className="space-y-2 flex flex-col">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Full Name</label>
                        <div className="relative flex items-center">
                            <span className="absolute left-4 text-slate-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </span>
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 rounded-xl py-3 pl-12 pr-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-600 text-sm"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2 flex flex-col">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Email Address</label>
                        <div className="relative flex items-center">
                            <span className="absolute left-4 text-slate-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206" />
                                </svg>
                            </span>
                            <input
                                type="email"
                                placeholder="name@example.com"
                                className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 rounded-xl py-3 pl-12 pr-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-600 text-sm"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2 flex flex-col">
                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider pl-1">Password</label>
                        <div className="relative flex items-center">
                            <span className="absolute left-4 text-slate-500">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </span>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 rounded-xl py-3 pl-12 pr-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-600 text-sm"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Footer Link / Info */}
                <div className="text-sm text-slate-400 mt-5 mb-2 pl-1">
                    Have an account?{' '}
                    <Link href="/auth/login" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors hover:underline">
                        Login
                    </Link>
                </div>

                {/* Submit Button */}
                <button 
                    onClick={handleRegister}
                    className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] text-white font-medium py-3 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 cursor-pointer"
                >
                    Register
                </button>
            </div>
        </div>
    )
}
