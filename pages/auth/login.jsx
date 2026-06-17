import Link from 'next/link'
import React from 'react'

export default function Login() {
    return (
        <div className="max-w-sm shadow-lg rounded-2xl bg-gray-900 mx-auto px-5 py-8 mt-20 space-y-5 flex flex-col justify-center">
            <img src="http://localhost:3000/favicon.ico" className='w-25 mx-auto bg-transparent h-25 rounded-full' alt="" />
            <h1 className='font-bold text-2xl text-center'>Login</h1>
            <input type="text" placeholder='Enter Email' className='inp-prm' />
            <input type="password" placeholder='Enter Password' className='inp-prm' />
            <span>Dont have an Account? <Link href="/auth/register" className='text-blue-500 hover:underline'>Register</Link></span>

            <button className="btn-prm">LOGIN</button>
        </div>
    )
}
