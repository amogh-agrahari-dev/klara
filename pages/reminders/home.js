import Navbar from '@/components/Navbar'
import Reminder from '@/components/reminders/Reminder'
import ReminderForm from '@/components/reminders/ReminderForm'
import ToastProvider from '@/components/ToastProvider'
import Voice from '@/components/Voice'
import axios from 'axios'
import { useEffect, useState } from 'react'

const Home = () => {
    const [reminders, setReminders] = useState([])
    const getReminders = async () => {
        try {
            const { data } = await axios.post("http://localhost:8000/api/reminder/", {
                email: "amogh@gmail.com"
            })
            setReminders(data);
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
      getReminders();
    }, [])
    
    return (
        <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden">
            {/* Background Ambient Glowing Blobs */}
            <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

            <Navbar />
            <ToastProvider/>
            
            {/* Main Dashboard Section */}
            <div className="flex-grow relative z-10 px-6 py-8 max-w-7xl mx-auto w-full">
                {/* 3D Perspective container wrapper */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8" style={{ perspective: '1200px' }}>
                    
                    {/* Striking Reminders Column */}
                    <div className="col-span-1 bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-3xl h-[75vh] flex flex-col overflow-hidden shadow-[8px_8px_24px_rgba(0,0,0,0.55),-4px_-4px_16px_rgba(255,255,255,0.02)] transition-all duration-500 hover:-translate-y-2 hover:rotate-x-2 hover:rotate-y-1 hover:shadow-rose-500/5 hover:border-rose-900/40">
                        <div className="flex items-center space-x-2.5 pb-4 mb-4 border-b border-slate-900/60 sticky top-0 bg-transparent">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                            <h2 className="font-extrabold text-lg text-slate-200 tracking-tight">Striking</h2>
                            <span className="ml-auto text-xs font-semibold px-2 py-0.5 bg-rose-500/10 text-rose-400 rounded-full border border-rose-500/20">
                                {reminders.filter((reminder) => reminder.status === "S").length}
                            </span>
                        </div>

                        <div className="flex-grow overflow-y-auto space-y-4 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {reminders.filter((reminder) => reminder.status === "S").length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-2">
                                    <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <p className="text-xs text-slate-500 font-light">No striking reminders yet!</p>
                                </div>
                            ) : (
                                reminders.filter((reminder) => reminder.status === "S").map((reminder) => (
                                    <Reminder key={reminder.id} status="S" reminder={reminder} />
                                ))
                            )}
                        </div>
                    </div>

                    {/* Important Reminders Column */}
                    <div className="col-span-1 bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-3xl h-[75vh] flex flex-col overflow-hidden shadow-[8px_8px_24px_rgba(0,0,0,0.55),-4px_-4px_16px_rgba(255,255,255,0.02)] transition-all duration-500 hover:-translate-y-2 hover:rotate-x-2 hover:rotate-y-1 hover:shadow-amber-500/5 hover:border-amber-900/40">
                        <div className="flex items-center space-x-2.5 pb-4 mb-4 border-b border-slate-900/60 sticky top-0 bg-transparent">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                            <h2 className="font-extrabold text-lg text-slate-200 tracking-tight">Important</h2>
                            <span className="ml-auto text-xs font-semibold px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20">
                                {reminders.filter((reminder) => reminder.status === "I").length}
                            </span>
                        </div>

                        <div className="flex-grow overflow-y-auto space-y-4 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {reminders.filter((reminder) => reminder.status === "I").length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-2">
                                    <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <p className="text-xs text-slate-500 font-light">No important reminders yet!</p>
                                </div>
                            ) : (
                                reminders.filter((reminder) => reminder.status === "I").map((reminder) => (
                                    <Reminder key={reminder.id} status="I" reminder={reminder} />
                                ))
                            )}
                        </div>
                    </div>

                    {/* Neutral Reminders Column */}
                    <div className="col-span-1 bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-3xl h-[75vh] flex flex-col overflow-hidden shadow-[8px_8px_24px_rgba(0,0,0,0.55),-4px_-4px_16px_rgba(255,255,255,0.02)] transition-all duration-500 hover:-translate-y-2 hover:rotate-x-2 hover:rotate-y-1 hover:shadow-slate-500/5 hover:border-slate-800">
                        <div className="flex items-center space-x-2.5 pb-4 mb-4 border-b border-slate-900/60 sticky top-0 bg-transparent">
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-500"></span>
                            <h2 className="font-extrabold text-lg text-slate-200 tracking-tight">Neutral</h2>
                            <span className="ml-auto text-xs font-semibold px-2 py-0.5 bg-slate-800 text-slate-400 rounded-full border border-slate-700/60">
                                {reminders.filter((reminder) => reminder.status === "N").length}
                            </span>
                        </div>

                        <div className="flex-grow overflow-y-auto space-y-4 pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {reminders.filter((reminder) => reminder.status === "N").length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-2">
                                    <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    <p className="text-xs text-slate-500 font-light">No neutral reminders yet!</p>
                                </div>
                            ) : (
                                reminders.filter((reminder) => reminder.status === "N").map((reminder) => (
                                    <Reminder key={reminder.id} status="N" reminder={reminder} />
                                ))
                            )}
                        </div>
                    </div>

                    {/* Reminder Form Column */}
                    <div className="col-span-1 bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-3xl h-fit flex flex-col shadow-[8px_8px_24px_rgba(0,0,0,0.55),-4px_-4px_16px_rgba(255,255,255,0.02)] transition-all duration-500 hover:-translate-y-2 hover:rotate-x-2 hover:rotate-y-1 hover:shadow-indigo-500/5 hover:border-slate-850/60">
                        <ReminderForm getReminders={getReminders} reminders={reminders} setReminders={setReminders} />
                    </div>

                </div>
            </div>

            {/* Voice Command Overlay Trigger */}
            <div className="fixed left-8 bottom-8 z-50">
                <Voice />
            </div>
        </div>
    )
}

export default Home