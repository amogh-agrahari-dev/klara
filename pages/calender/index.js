import CalendarView from '@/components/calender/CalendarView'
import Navbar from '@/components/Navbar'
import Voice from '@/components/Voice'
import React from 'react'

const Home = () => {
  return (
    <div>
      <Navbar />
      <main>
        <CalendarView />
      </main>
      <div className='left-12 bottom-12 absolute'>
        <Voice />
      </div>
    </div>
  )
}

export default Home