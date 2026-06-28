'use client';

import { AddTask, CalendarToday, CurrencyExchange, FileCopySharp, Person } from '@mui/icons-material';
import { Avatar, IconButton } from '@mui/material';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [dropDown, setDropdown] = useState(false);

    return (
        <nav className="w-full bg-slate-950/75 backdrop-blur-xl border-b border-slate-900/60 px-6 py-4 flex items-center justify-between gap-6 relative z-50">
            {/* Logo Section */}
            <Link href="/" className="flex items-center space-x-3 group">
                <div className="relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-sm opacity-50 group-hover:opacity-100 transition duration-300"></div>
                    <img 
                        src="http://localhost:3000/favicon.ico" 
                        className="relative w-11 h-11 bg-slate-900 rounded-full p-0.5 transition-transform duration-300 group-hover:scale-105" 
                        alt="Klara Logo" 
                    />
                </div>
                <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent transition-colors group-hover:to-white">
                    Klara
                </h1>
            </Link>

            {/* Search Bar Section */}
            <div className="flex-1 max-w-md mx-auto relative flex items-center">
                <span className="absolute left-4 text-slate-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </span>
                <input 
                    type="text" 
                    className="w-full bg-slate-900/60 border border-slate-800 text-slate-100 rounded-xl py-2.5 pl-12 pr-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-500 text-sm" 
                    placeholder="Search Here..." 
                />
            </div>

            {/* Profile Dropdown Section */}
            <div className="relative">
                <IconButton 
                    onClick={() => setDropdown(!dropDown)}
                    className="hover:bg-slate-900/80 transition-colors p-1"
                >
                    <div className="relative">
                        <div className={`absolute -inset-0.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 blur-sm transition-opacity duration-300 ${dropDown ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}></div>
                        <Avatar 
                            alt="User Profile" 
                            src="" 
                            className="relative border border-slate-800 bg-slate-900 hover:scale-105 transition-transform" 
                            sx={{ width: 40, height: 40 }}
                        />
                    </div>
                </IconButton>

                {dropDown && (
                    <div className="absolute right-0 mt-3 w-64 bg-slate-900/95 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-3 shadow-2xl space-y-1 z-50 flex flex-col transition-all duration-300">
                        <div className="px-3 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                            Menu
                        </div>
                        <Link href="/reminders/home" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all group">
                            <AddTask fontSize="small" className="text-slate-400 group-hover:text-blue-400 transition-colors" />  
                            <span className="text-sm font-medium">Reminders</span>
                        </Link>
                        <Link href="/calender" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all group">
                            <CalendarToday fontSize="small" className="text-slate-400 group-hover:text-purple-400 transition-colors" /> 
                            <span className="text-sm font-medium">Calendar</span>
                        </Link>
                        <Link href="/finance/tracker" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all group">
                            <CurrencyExchange fontSize="small" className="text-slate-400 group-hover:text-emerald-400 transition-colors" /> 
                            <span className="text-sm font-medium">Finance Tracker</span>
                        </Link>
                        <Link href="/files/tracker" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all group">
                            <FileCopySharp fontSize="small" className="text-slate-400 group-hover:text-amber-400 transition-colors" /> 
                            <span className="text-sm font-medium">Files Tracker</span>
                        </Link>
                        
                        <div className="border-t border-slate-800/60 my-1"></div>
                        
                        <Link href="/auth/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all group">
                            <Person fontSize="small" className="text-slate-400 group-hover:text-indigo-400 transition-colors" /> 
                            <span className="text-sm font-medium">Profile</span>
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
