import React from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Footer = () => {
    const { navigate } = useAppContext();
    return (
        <div className=' bg-primary/10'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-sm'>
                <div>
                    <div className='flex gap-2 items-center'>
                        <img src={assets.brand_logo} className="w-15" alt="" />
                        <h1 className="text-2xl"><span className='font-bold'>Zippy</span><span className='italic font-light'>Journal</span></h1>
                    </div>
                    <p className='w-full md:w-2/3 text-gray-600 my-3 mx-5 '>
                        ZippyJournal is a modern blog space where ideas, experiences, and knowledge come together.<br />
                        From daily inspiration to practical guides, we deliver content that's easy to read, useful, and always engaging.
                    </p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li onClick={() => navigate('/')}>Home</li>
                        <li>Contact Us</li>
                        <li>FQAs</li>
                    </ul>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Tel: (033) 2456-7891</li>
                        <li>Email: support@ZippyJournal.com</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr />
                <p className='py-5 text-center '>© 2025 ZippyJournal by Subhadeep Majhi. All Rights Reserved.</p>
            </div>

        </div>
    )
}

export default Footer
