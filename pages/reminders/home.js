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
        <div>
            <Navbar />
            <ToastProvider/>
            {/* main content */}
            <div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-1 xs:grid-cols-1 space-x-5 px-10 py-5'>
                <div className='col-span-1 space-y-3 overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden h-70vh border-white p-5 rounded-2xl'>
                    <h1 className='font-semibold text-2xl text-center mb-4 top-0 sticky bg-transparent'>Striking Reminders</h1>
                    {reminders.filter((reminder) => reminder.status === "S").length === 0 && (<h1 className='text-center text-sm font-light'>No Striking reminders yet!</h1>)}

                    {reminders.filter((reminder) => reminder.status === "S").map((reminder) => (
                        <Reminder key={reminder.id} status="S" reminder={reminder} />
                    ))}
                   
                </div>
                <div className='col-span-1 space-y-3 overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden h-70vh border-white p-5 rounded-2xl'>
                    
                    <h1 className='font-semibold text-2xl text-center mb-4 top-0 sticky bg-transparent'>Important Reminders</h1>
                    {reminders.filter((reminder) => reminder.status === "I").length === 0 && (<h1 className='text-center text-sm font-light'>No important reminders yet!</h1>)}
                    {reminders.filter((reminder) => reminder.status === "I").map((reminder) => (
                        <Reminder key={reminder.id} status="I" reminder={reminder} />
                    ))}

                </div>
                <div className='col-span-1 space-y-3 overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden h-70vh border-white p-5 rounded-2xl'>


                    <h1 className='font-semibold text-2xl text-center mb-4 top-0 sticky bg-transparent'>Neutral Reminders</h1>
                    {reminders.filter((reminder) => reminder.status === "N").length === 0 && (<h1 className='text-center text-sm font-light'>No neutral reminders yet!</h1>)}

                    {reminders.filter((reminder) => reminder.status === "N").map((reminder) => (
                        <Reminder key={reminder.id} status="N" reminder={reminder} />
                    ))}

                </div>
                <div className='col-span-1'>
                    <ReminderForm getReminders={getReminders} reminders={reminders} setReminders={setReminders} />
                </div>
            </div>
            <div className='left-12 bottom-12 absolute'>
                <Voice />
            </div>
        </div>
    )
}

export default Home