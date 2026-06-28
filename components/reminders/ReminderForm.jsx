import React from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';

const ReminderForm = ({ getReminders, reminders, setReminders }) => {
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");
  const [urgency, setUrgency] = React.useState("S");

  const createReminder = async () => {
    if(title === "" ) {
      toast.error("Please fill Title fields!");
      return;
    }
    try {
      const { data } = await axios.post("http://localhost:8000/api/reminder/create/", {
        email: "amogh@gmail.com",
        title: title,
        body: body,
        status: urgency
      })
      toast.success("Reminder created successfully!");
      setTitle("");
      setBody("");
      setUrgency("S");
      getReminders();
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="space-y-5 flex flex-col justify-center">
      <div className="pb-3 border-b border-slate-900/60 text-center">
        <h1 className="text-lg font-extrabold text-slate-200 tracking-tight">Add Reminder</h1>
        <p className="text-xs text-slate-500 font-light mt-1">Keep track of a new activity</p>
      </div>

      <div className="space-y-4">
        {/* Title Input */}
        <div className="space-y-1.5 flex flex-col">
          <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-1">Title</label>
          <input
            type="text"
            className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 rounded-xl py-2.5 px-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-600 text-sm"
            placeholder="Review financial logs..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Urgency Input */}
        <div className="space-y-1.5 flex flex-col">
          <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-1">Urgency</label>
          <div className="relative">
            <select
              className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 rounded-xl py-2.5 px-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 text-sm appearance-none cursor-pointer"
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
            >
              <option value="S">🚨 Striking</option>
              <option value="I">⚠️ Important</option>
              <option value="N">💬 Neutral</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Description Input */}
        <div className="space-y-1.5 flex flex-col">
          <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider pl-1">Description</label>
          <textarea
            rows={4}
            className="w-full bg-slate-950/40 border border-slate-800 text-slate-100 rounded-xl py-2.5 px-4 outline-none transition-all duration-300 focus:border-blue-500/80 focus:ring-2 focus:ring-blue-500/10 placeholder-slate-600 text-sm resize-none"
            placeholder="Add details regarding this item..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
          ></textarea>
        </div>
      </div>

      <button 
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] text-white font-medium py-3 rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 cursor-pointer text-sm mt-2" 
        onClick={createReminder}
      >
        Create Reminder
      </button>
    </div>
  )
}

export default ReminderForm