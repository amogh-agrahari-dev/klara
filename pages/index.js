import Link from 'next/link';
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden font-sans relative">
      {/* Background Glowing Blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <Navbar />

      {/* Hero Section */}
      <main className="flex-grow flex flex-col justify-center items-center px-6 py-20 relative z-10">
        <div className="max-w-4xl text-center space-y-8 flex flex-col items-center">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 shadow-[2px_2px_8px_rgba(0,0,0,0.4)] border-t-white/[0.04] border-l-white/[0.04]">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Introducing Klara v1.0
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight max-w-3xl">
            The workspace for your{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              reminders, finance, and schedules
            </span>
          </h1>

          {/* Description */}
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Consolidate your daily routine. Monitor financial growth, set smart checklists, review schedules, and manage files in one high-performance dashboard built with absolute visual clarity.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
            <Link
              href="/auth/register"
              className="px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium rounded-xl shadow-[4px_4px_14px_rgba(99,102,241,0.3)] active:scale-[0.98] transition-all cursor-pointer"
            >
              Get Started for Free
            </Link>
            <Link
              href="/auth/login"
              className="px-8 py-3.5 bg-slate-900/80 border border-slate-800/80 border-t-white/[0.04] border-l-white/[0.04] hover:bg-slate-800 text-slate-200 font-medium rounded-xl hover:border-slate-700 active:scale-[0.98] transition-all cursor-pointer shadow-[4px_4px_12px_rgba(0,0,0,0.4),-2px_-2px_8px_rgba(255,255,255,0.015)]"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features Preview (3D Glass Mockup Dashboard) */}
        <div className="w-full max-w-5xl mt-20 relative" style={{ perspective: '1200px' }}>
          {/* Outer gradient glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur opacity-20 pointer-events-none"></div>

          {/* 3D tilted panel */}
          <div
            className="relative bg-slate-900/50 backdrop-blur-xl border border-slate-800/60 border-t-white/[0.06] border-l-white/[0.06] rounded-3xl p-6 md:p-8 shadow-[12px_20px_40px_rgba(0,0,0,0.7),-6px_-6px_20px_rgba(255,255,255,0.02)] transition-all duration-700 hover:shadow-[18px_28px_50px_rgba(0,0,0,0.8),-6px_-6px_20px_rgba(255,255,255,0.02)] hover:-translate-y-2"
            style={{ transform: 'rotateX(4deg) rotateY(-1deg)' }}
          >
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-slate-800/60 pb-4 mb-6">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 shadow-[0_0_6px_2px_rgba(244,63,94,0.3)]"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 shadow-[0_0_6px_2px_rgba(245,158,11,0.3)]"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 shadow-[0_0_6px_2px_rgba(52,211,153,0.3)]"></span>
              </div>
              <div className="text-xs text-slate-500 font-mono tracking-widest uppercase">Klara Dashboard Preview</div>
              <div className="w-12"></div>
            </div>

            {/* Features Grid inside Mockup — each card has 3D depth */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1: Reminders */}
              <div className="bg-slate-950/50 border border-slate-800/50 border-t-white/[0.04] border-l-white/[0.04] p-5 rounded-2xl flex flex-col space-y-4 hover:border-blue-500/40 transition-all duration-300 group shadow-[4px_4px_12px_rgba(0,0,0,0.5),-2px_-2px_8px_rgba(255,255,255,0.015)] hover:-translate-y-1.5 hover:shadow-[0_12px_24px_-4px_rgba(59,130,246,0.15),_4px_4px_12px_rgba(0,0,0,0.5)]">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform shadow-[inset_1px_1px_4px_rgba(255,255,255,0.05)]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-200">Reminders</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Create task cards, set alerts, and manage dynamic voice-recorded notifications.</p>
              </div>

              {/* Feature 2: Calendar */}
              <div className="bg-slate-950/50 border border-slate-800/50 border-t-white/[0.04] border-l-white/[0.04] p-5 rounded-2xl flex flex-col space-y-4 hover:border-purple-500/40 transition-all duration-300 group shadow-[4px_4px_12px_rgba(0,0,0,0.5),-2px_-2px_8px_rgba(255,255,255,0.015)] hover:-translate-y-1.5 hover:shadow-[0_12px_24px_-4px_rgba(168,85,247,0.15),_4px_4px_12px_rgba(0,0,0,0.5)]">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform shadow-[inset_1px_1px_4px_rgba(255,255,255,0.05)]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-200">Calendar</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Integrated daily schedule planner, visual layout configurations, and agenda views.</p>
              </div>

              {/* Feature 3: Finance Tracker */}
              <div className="bg-slate-950/50 border border-slate-800/50 border-t-white/[0.04] border-l-white/[0.04] p-5 rounded-2xl flex flex-col space-y-4 hover:border-emerald-500/40 transition-all duration-300 group shadow-[4px_4px_12px_rgba(0,0,0,0.5),-2px_-2px_8px_rgba(255,255,255,0.015)] hover:-translate-y-1.5 hover:shadow-[0_12px_24px_-4px_rgba(16,185,129,0.15),_4px_4px_12px_rgba(0,0,0,0.5)]">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform shadow-[inset_1px_1px_4px_rgba(255,255,255,0.05)]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-200">Finance Tracker</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Keep track of expenditures, log monthly income, and evaluate budget progress.</p>
              </div>

              {/* Feature 4: Files Tracker */}
              <div className="bg-slate-950/50 border border-slate-800/50 border-t-white/[0.04] border-l-white/[0.04] p-5 rounded-2xl flex flex-col space-y-4 hover:border-amber-500/40 transition-all duration-300 group shadow-[4px_4px_12px_rgba(0,0,0,0.5),-2px_-2px_8px_rgba(255,255,255,0.015)] hover:-translate-y-1.5 hover:shadow-[0_12px_24px_-4px_rgba(245,158,11,0.15),_4px_4px_12px_rgba(0,0,0,0.5)]">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform shadow-[inset_1px_1px_4px_rgba(255,255,255,0.05)]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
                  </svg>
                </div>
                <h3 className="font-semibold text-slate-200">Files Tracker</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Upload personal documents, tag media assets, and check repository file logs.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <footer className="border-t border-slate-900/60 bg-slate-950 py-10 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-sm">
          <div>
            &copy; 2026 Klara Inc. All rights reserved. Built for modern builders.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-350 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-350 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-350 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
