import React from 'react'
import Card from './Card'
import Voice from './Voice'

const Recent = () => {
  return (
    <div className='max-w-6xl  mt-10 mx-auto'>

      <h1 className='text-xl mb-5 text-white font-bold'>Working On:</h1>
      <div className='flex justify-around items-center flex-wrap'>
        <Card />
        <Card />
        <Card />

      </div>
      <div className='left-12 bottom-12 absolute'>

      <Voice />
      </div>
    </div>
  )
}

export default Recent