import Navbar from '@/components/Navbar'
import React, { useState, useMemo } from 'react'

const CATEGORIES = [
  { label: 'Housing',      color: 'blue',    icon: '🏠', budget: 15000 },
  { label: 'Food',         color: 'emerald', icon: '🍔', budget: 8000  },
  { label: 'Transport',    color: 'purple',  icon: '🚗', budget: 5000  },
  { label: 'Health',       color: 'rose',    icon: '💊', budget: 4000  },
  { label: 'Shopping',     color: 'amber',   icon: '🛍️', budget: 6000  },
  { label: 'Other',        color: 'slate',   icon: '💬', budget: 2000  },
]

const COLOR_MAP = {
  blue:    { bar: 'bg-blue-500',    glow: 'shadow-[0_0_8px_2px_rgba(59,130,246,0.25)]',    text: 'text-blue-400',    border: 'border-blue-500/20',    badge: 'bg-blue-500/10'    },
  emerald: { bar: 'bg-emerald-500', glow: 'shadow-[0_0_8px_2px_rgba(16,185,129,0.25)]',   text: 'text-emerald-400', border: 'border-emerald-500/20', badge: 'bg-emerald-500/10' },
  purple:  { bar: 'bg-purple-500',  glow: 'shadow-[0_0_8px_2px_rgba(168,85,247,0.25)]',   text: 'text-purple-400',  border: 'border-purple-500/20',  badge: 'bg-purple-500/10'  },
  rose:    { bar: 'bg-rose-500',    glow: 'shadow-[0_0_8px_2px_rgba(244,63,94,0.25)]',    text: 'text-rose-400',    border: 'border-rose-500/20',    badge: 'bg-rose-500/10'    },
  amber:   { bar: 'bg-amber-500',   glow: 'shadow-[0_0_8px_2px_rgba(245,158,11,0.25)]',   text: 'text-amber-400',   border: 'border-amber-500/20',   badge: 'bg-amber-500/10'   },
  slate:   { bar: 'bg-slate-500',   glow: 'shadow-[0_0_8px_2px_rgba(100,116,139,0.2)]',   text: 'text-slate-400',   border: 'border-slate-600/30',   badge: 'bg-slate-800'      },
}

const INITIAL_EXPENSES = [
  { id: 1, title: 'Monthly Rent',      amount: 12000, category: 'Housing',   date: '2026-06-01' },
  { id: 2, title: 'Grocery Run',       amount: 2400,  category: 'Food',      date: '2026-06-05' },
  { id: 3, title: 'Bus Pass',          amount: 1200,  category: 'Transport', date: '2026-06-05' },
  { id: 4, title: 'Doctor Visit',      amount: 800,   category: 'Health',    date: '2026-06-10' },
  { id: 5, title: 'New Shoes',         amount: 3200,  category: 'Shopping',  date: '2026-06-15' },
  { id: 6, title: 'Restaurant Dinner', amount: 1800,  category: 'Food',      date: '2026-06-18' },
]

const TOTAL_BUDGET = CATEGORIES.reduce((sum, c) => sum + c.budget, 0)

export default function Tracker() {
  const [expenses, setExpenses]     = useState(INITIAL_EXPENSES)
  const [filterCat, setFilterCat]   = useState('All')
  const [title, setTitle]           = useState('')
  const [amount, setAmount]         = useState('')
  const [category, setCategory]     = useState(CATEGORIES[0].label)
  const [date, setDate]             = useState(new Date().toISOString().slice(0, 10))
  const [nextId, setNextId]         = useState(INITIAL_EXPENSES.length + 1)

  const totalSpent = useMemo(() => expenses.reduce((s, e) => s + e.amount, 0), [expenses])
  const remaining  = TOTAL_BUDGET - totalSpent
  const pct        = Math.min(100, Math.round((totalSpent / TOTAL_BUDGET) * 100))

  const catSpend = (label) => expenses.filter(e => e.category === label).reduce((s, e) => s + e.amount, 0)

  const displayed = filterCat === 'All' ? expenses : expenses.filter(e => e.category === filterCat)

  const handleAdd = () => {
    const num = parseFloat(amount)
    if (!title.trim() || isNaN(num) || num <= 0) return
    setExpenses(prev => [{ id: nextId, title: title.trim(), amount: num, category, date }, ...prev])
    setNextId(n => n + 1)
    setTitle('')
    setAmount('')
  }

  const handleDelete = (id) => setExpenses(prev => prev.filter(e => e.id !== id))

  const overallBarColor = pct < 60 ? 'bg-emerald-500' : pct < 85 ? 'bg-amber-500' : 'bg-rose-500'

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden">
      {/* Ambient Blobs */}
      <div className="absolute top-16 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <Navbar />

      <div className="flex-grow relative z-10 px-6 py-8 max-w-7xl mx-auto w-full space-y-8">

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Finance Tracker</h1>
            <p className="text-slate-500 text-sm mt-1">Monitor your expenditure and evaluate budget progress</p>
          </div>
          <div className="text-xs text-slate-500 font-mono border border-slate-800 px-3 py-1.5 rounded-full bg-slate-900/60">
            June 2026
          </div>
        </div>

        {/* ─── Summary Stats Cards ──────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5" style={{ perspective: '1200px' }}>
          {[
            { label: 'Total Budget', value: `₹${TOTAL_BUDGET.toLocaleString()}`, sub: 'Monthly allocation',        icon: '📋', color: 'blue'    },
            { label: 'Spent',        value: `₹${totalSpent.toLocaleString()}`,   sub: `${pct}% of budget used`,     icon: '💸', color: 'rose'    },
            { label: 'Remaining',    value: `₹${Math.max(0,remaining).toLocaleString()}`, sub: remaining < 0 ? 'Over budget!' : 'Still available', icon: '💰', color: remaining < 0 ? 'rose' : 'emerald' },
            { label: 'Savings Rate', value: `${Math.max(0, 100 - pct)}%`,        sub: 'Of budget preserved',        icon: '📈', color: 'purple'  },
          ].map(({ label, value, sub, icon, color }) => (
            <div
              key={label}
              className={`bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-5 rounded-2xl flex flex-col space-y-3 shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)] transition-all duration-300 hover:-translate-y-1 hover:border-${color}-900/40`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl">{icon}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${COLOR_MAP[color].badge} ${COLOR_MAP[color].text} ${COLOR_MAP[color].border}`}>
                  {label}
                </span>
              </div>
              <p className="text-2xl font-extrabold text-slate-100">{value}</p>
              <p className="text-xs text-slate-500">{sub}</p>
            </div>
          ))}
        </div>

        {/* ─── Overall Budget Progress ──────────────────────────── */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-2xl shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-slate-300">Overall Budget Usage</span>
            <span className={`text-sm font-bold ${pct >= 85 ? 'text-rose-400' : pct >= 60 ? 'text-amber-400' : 'text-emerald-400'}`}>{pct}%</span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800/60">
            <div
              className={`h-full rounded-full transition-all duration-700 ${overallBarColor}`}
              style={{ width: `${pct}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-slate-600">
            <span>₹0</span>
            <span>₹{TOTAL_BUDGET.toLocaleString()}</span>
          </div>
        </div>

        {/* ─── Main Content Grid ────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ perspective: '1200px' }}>

          {/* Left: Add Expense Form + Category Breakdown */}
          <div className="lg:col-span-1 space-y-6">

            {/* Add Expense Form */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-2xl shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)] transition-all duration-300 hover:-translate-y-1">
              <div className="pb-4 border-b border-slate-900/60 mb-5">
                <h2 className="text-base font-extrabold text-slate-200">Add Expenditure</h2>
                <p className="text-xs text-slate-500 mt-0.5">Log a new expense entry</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-1">Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Grocery Run"
                    className="w-full bg-slate-950/50 border border-slate-800 text-slate-100 rounded-xl py-2.5 px-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-600 text-sm"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-1">Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="0.00"
                    min="0"
                    className="w-full bg-slate-950/50 border border-slate-800 text-slate-100 rounded-xl py-2.5 px-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-600 text-sm"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-1">Category</label>
                  <div className="relative">
                    <select
                      className="w-full bg-slate-950/50 border border-slate-800 text-slate-100 rounded-xl py-2.5 px-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 text-sm appearance-none cursor-pointer"
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                    >
                      {CATEGORIES.map(c => <option key={c.label} value={c.label}>{c.icon} {c.label}</option>)}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                      <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 flex flex-col">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-1">Date</label>
                  <input
                    type="date"
                    className="w-full bg-slate-950/50 border border-slate-800 text-slate-100 rounded-xl py-2.5 px-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 text-sm [color-scheme:dark]"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                  />
                </div>

                <button
                  onClick={handleAdd}
                  className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] text-white font-medium py-3 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 cursor-pointer text-sm"
                >
                  Add Expense
                </button>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-2xl shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)] transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-base font-extrabold text-slate-200 pb-4 border-b border-slate-900/60 mb-5">Category Breakdown</h2>

              <div className="space-y-4">
                {CATEGORIES.map(cat => {
                  const spent  = catSpend(cat.label)
                  const catPct = Math.min(100, Math.round((spent / cat.budget) * 100))
                  const c      = COLOR_MAP[cat.color]
                  return (
                    <div key={cat.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5">
                          <span>{cat.icon}</span>
                          <span className="text-slate-300 font-medium">{cat.label}</span>
                        </span>
                        <span className={`font-semibold ${catPct >= 100 ? 'text-rose-400' : c.text}`}>
                          ₹{spent.toLocaleString()} <span className="text-slate-600 font-normal">/ ₹{cat.budget.toLocaleString()}</span>
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800/60">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${catPct >= 100 ? 'bg-rose-500' : c.bar} ${c.glow}`}
                          style={{ width: `${catPct}%` }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: Expenditure Log */}
          <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-2xl shadow-[8px_8px_24px_rgba(0,0,0,0.55),-4px_-4px_16px_rgba(255,255,255,0.02)] transition-all duration-300 hover:-translate-y-1 flex flex-col">

            {/* Log Header + Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-slate-900/60 mb-5 gap-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-200">Expenditure Log</h2>
                <p className="text-xs text-slate-500 mt-0.5">{displayed.length} entr{displayed.length === 1 ? 'y' : 'ies'} shown</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', ...CATEGORIES.map(c => c.label)].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCat(cat)}
                    className={`text-[10px] font-semibold px-3 py-1 rounded-full border transition-all duration-200 cursor-pointer ${
                      filterCat === cat
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Log List */}
            <div className="flex-grow overflow-y-auto space-y-3 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-h-[60vh]">
              {displayed.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-2">
                  <svg className="w-10 h-10 text-slate-700" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-slate-600 font-light">No expenses logged yet</p>
                </div>
              ) : (
                displayed.map(exp => {
                  const cat = CATEGORIES.find(c => c.label === exp.category) || CATEGORIES[5]
                  const c   = COLOR_MAP[cat.color]
                  return (
                    <div
                      key={exp.id}
                      className={`group relative flex items-center justify-between gap-4 bg-slate-950/40 border border-t-white/[0.03] border-l-white/[0.03] border-slate-900 p-4 rounded-2xl transition-all duration-300 shadow-[3px_3px_8px_rgba(0,0,0,0.45),-1px_-1px_5px_rgba(255,255,255,0.015)] hover:-translate-y-0.5 hover:border-slate-800 hover:shadow-[5px_5px_12px_rgba(0,0,0,0.5)]`}
                    >
                      {/* Left accent strip */}
                      <div className={`absolute left-0 top-3 bottom-3 w-0.5 rounded-full ${c.bar} opacity-60`}></div>

                      {/* Icon */}
                      <div className={`w-9 h-9 min-w-[2.25rem] rounded-xl flex items-center justify-center text-base ${c.badge} border ${c.border} shadow-[inset_1px_1px_3px_rgba(255,255,255,0.04)]`}>
                        {cat.icon}
                      </div>

                      {/* Info */}
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-semibold text-slate-200 truncate">{exp.title}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${c.text}`}>{exp.category}</span>
                          <span className="text-[10px] text-slate-600">•</span>
                          <span className="text-[10px] text-slate-500">{exp.date}</span>
                        </div>
                      </div>

                      {/* Amount */}
                      <div className="text-right flex-shrink-0">
                        <p className="text-base font-extrabold text-slate-100">₹{exp.amount.toLocaleString()}</p>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(exp.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-600 hover:text-rose-400 cursor-pointer p-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
