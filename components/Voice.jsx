import { Mic } from '@mui/icons-material'
import React from 'react'

const Voice = () => {
  return (
    <div className="relative group">
      {/* Pulse rings */}
      <span className="absolute -inset-1 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full blur opacity-40 group-hover:opacity-75 animate-ping duration-1000"></span>
      <span className="absolute -inset-0.5 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></span>
      
      <button className="relative flex items-center justify-center w-14 h-14 bg-slate-900 border border-slate-800 text-white rounded-full transition-transform active:scale-95 duration-200 shadow-2xl hover:scale-105 cursor-pointer">
        <Mic className="w-6 h-6 text-slate-200 group-hover:text-white transition-colors" />
      </button>
    </div>
  )
}

export default Voice