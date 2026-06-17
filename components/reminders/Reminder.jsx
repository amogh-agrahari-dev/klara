import { Switch } from '@mui/material'
import React from 'react'

const Reminder = ({status, reminder}) => {
  return (
    <div className={`space-y-3 rounded-lg duration-700 cursor-pointer ${status==="S" ? "bg-red-500 hover:bg-red-800" : "bg-amber-500 hover:bg-amber-700"} px-4 py-3`}>
        <div className='flex items-center space-x-3'>
            <Switch color='success' checked={reminder.done} />
           <h1>{reminder.title}</h1> 
        </div>
        <div className='text-sm font-light'>
            {reminder?.body?.split("15")}
        </div>
        <div>
            <button className='btn-prm py-1 w-full'>View</button>
        </div>
    </div>
  )
}

export default Reminder