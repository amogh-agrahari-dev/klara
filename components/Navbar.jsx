'use client';

import { AddTask, CalendarToday, CurrencyExchange, FileCopySharp, Person } from '@mui/icons-material';
import { Avatar, IconButton } from '@mui/material';
import Link from 'next/link';
import { useState } from 'react';
export default function Navbar() {
    const [dropDown, setDropdown] = useState(false);
    return (
        <div className='lg:px-7 space-x-8 sm:px-4 py-5 bg-gray-900 flex items-center justify-evenly'>
            <Link href={`/`}>
                <div className='flex cursor-pointer items-center space-x-3'>
                    <img src="http://localhost:3000/favicon.ico" className='w-15 bg-transparent h-15 rounded-full' alt="" />
                    <h1 className='text-xl lg:block md:block sm:hidden xs:hidden text-white font-bold'>
                        Klara
                    </h1>
                </div>
            </Link>
            <div className='flex-1'>
                <input type="text" className='inp-prm ' placeholder='Search Here...' />
            </div>
            <div className='px-3'>
                <IconButton>
                    <Avatar alt="Remy Sharp" src="" onClick={() => setDropdown(!dropDown)} />
                </IconButton>
                {dropDown && (
                    <div className='absolute font-semibold flex flex-col right-5 top-20 bg-gray-900 rounded-lg px-5 py-3 text-lg space-y-4'>
                        <Link href={`/reminders/home`}>
                            <span className='text-white hover:text-amber-600 w-full flex items-center gap-2'><AddTask fontSize='6' />  Reminders</span>
                        </Link>
                        <Link href={`/calendar`}>
                            <span className='text-white hover:text-amber-600 w-full flex items-center gap-2'><CalendarToday fontSize='5' /> Calender</span>
                        </Link>
                        <Link href={`/finance/tracker`}>
                            <span className='text-white hover:text-amber-600 w-full flex items-center gap-2'><CurrencyExchange fontSize='5' /> Finance Tracker</span>
                        </Link>
                        <Link href={`/files/tracker`}>
                            <span className='text-white hover:text-amber-600 w-full flex items-center gap-2'><FileCopySharp fontSize='5' /> Files Tracker</span>
                        </Link>
                        <Link href={`/auth/profile`}>
                            <span className='text-white hover:text-amber-600 w-full flex items-center gap-2'><Person fontSize='5' /> Profile</span>
                        </Link>
                    </div>
                )}
            </div>
        </div>

    );
}
