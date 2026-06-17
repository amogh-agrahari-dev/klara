import React from 'react'

const Card = ({title, img_url, date,time}) => {
  return (
    <div className='bg-gray-950 space-y-3 text-white px-5 py-3 rounded-lg w-80 h-72'>
        <div className='flex items-center justify-between'>
            <h1>Title</h1>
            <span>14th July</span>
        </div>
        <img className='h-52 w-60 mx-auto justify-center' src="" alt="" />
    </div>
  )
}

export default Card