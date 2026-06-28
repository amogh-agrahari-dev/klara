import { Switch } from '@mui/material'
import React from 'react'

const Reminder = ({status, reminder}) => {
  // Setup color themes based on status
  let cardStyles = "";
  let badgeLabel = "";
  let badgeStyles = "";
  let accentBorder = "";

  if (status === "S") {
    cardStyles = "bg-rose-950/15 border-rose-950/40 hover:border-rose-500/50 hover:shadow-[0_15px_30px_-5px_rgba(244,63,94,0.15),_4px_4px_12px_rgba(0,0,0,0.5)]";
    badgeLabel = "Striking";
    badgeStyles = "bg-rose-500/10 text-rose-400 border-rose-500/20";
    accentBorder = "from-rose-500/60 to-transparent";
  } else if (status === "I") {
    cardStyles = "bg-amber-950/10 border-amber-955/20 hover:border-amber-500/50 hover:shadow-[0_15px_30px_-5px_rgba(245,158,11,0.15),_4px_4px_12px_rgba(0,0,0,0.5)]";
    badgeLabel = "Important";
    badgeStyles = "bg-amber-500/10 text-amber-400 border-amber-500/20";
    accentBorder = "from-amber-500/60 to-transparent";
  } else {
    cardStyles = "bg-slate-900/20 border-slate-900 hover:border-slate-700 hover:shadow-[0_15px_30px_-5px_rgba(99,102,241,0.1),_4px_4px_12px_rgba(0,0,0,0.5)]";
    badgeLabel = "Neutral";
    badgeStyles = "bg-slate-800 text-slate-400 border-slate-700/60";
    accentBorder = "from-slate-600/60 to-transparent";
  }

  return (
    <div className={`relative group border border-t-white/[0.04] border-l-white/[0.04] p-5 rounded-2xl transition-all duration-300 shadow-[4px_4px_12px_rgba(0,0,0,0.5),-2px_-2px_8px_rgba(255,255,255,0.015)] hover:-translate-y-1.5 flex flex-col justify-between space-y-4 backdrop-blur-md cursor-pointer ${cardStyles}`}>
      {/* Accent indicator strip */}
      <div className={`absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r ${accentBorder}`}></div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${badgeStyles}`}>
            {badgeLabel}
          </span>
          <div className="scale-75 origin-right">
            <Switch 
              color="success" 
              checked={!!reminder.done} 
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': {
                  color: '#22c55e',
                },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                  backgroundColor: '#22c55e',
                },
              }}
            />
          </div>
        </div>

        <div className="flex flex-col space-y-1">
          <h2 className="text-base font-bold text-slate-100 group-hover:text-white transition-colors line-clamp-2">
            {reminder.title}
          </h2>
          <p className="text-xs text-slate-400 font-light leading-relaxed line-clamp-3">
            {reminder?.body?.split("15")}
          </p>
        </div>
      </div>

      <div className="pt-2">
        <button className="w-full bg-slate-950/60 hover:bg-slate-900 border border-slate-800 border-t-white/[0.03] border-l-white/[0.03] text-slate-300 hover:text-white text-xs font-semibold py-2 rounded-xl transition-all duration-200 cursor-pointer shadow-[2px_2px_6px_rgba(0,0,0,0.3)] hover:shadow-[4px_4px_10px_rgba(0,0,0,0.4)]">
          View Details
        </button>
      </div>
    </div>
  )
}

export default Reminder