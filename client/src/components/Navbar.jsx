import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import axios from 'axios'
import toast from 'react-hot-toast'

const Navbar = () => {

    const { navigate, user, setUser, setShowUserLogin } = useAppContext()
    const [open, setOpen] = useState(false)

    const logOut = async () => {
        try {
            const response = await axios.get('/api/user/logout')
            if (response?.data?.success) {
                setUser(null)
                toast.success(response.data.message)
                navigate('/')
            }
        } catch (error) {
            toast.error(String(error?.response?.data?.message || "something went wrong"))
        }
    }

    return (
        <div className="w-full flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">

            {/* Brand Logo */}
            <NavLink to='/' onClick={() => setOpen(false)}>
                <div className="flex gap-1 items-center">
                    <img src={assets.brand_logo} className="w-12" alt="" />
                    <h1 className="text-2xl"><span className="font-bold">Zippy</span><span className="italic font-light">Journal</span></h1>
                </div>
            </NavLink>

            {/* desktop menu */}
            <div className='hidden sm:flex items-center gap-6 text-sm text-gray-700'>
                {!user ?
                    (
                        <button onClick={() => setShowUserLogin(true)} className="flex items-center cursor-pointer px-4 py-1 md:px-8 md:py-2 bg-primary text-white font-medium rounded-full">Login</button>
                    ) : (
                        <div className="group relative">
                            <div className="flex items-center gap-1 cursor-pointer">
                                <div className={`w-10 h-10 overflow-hidden rounded-full border border-gray-300 ${user.profile_picture ? "bg-white" : " bg-linear-to-bl from-indigo-200 via-purple-200 to-pink-200"}`}>
                                    {user.profile_picture && <img src={user.profile_picture} alt="" className="w-full h-full object-cover" />}
                                </div>
                                <div>
                                    <h3 className="text-sm font-bold text-gray-900">{user.name}</h3>
                                    <p className="text-gray-600 text-xs">@{user.username}</p>
                                </div>
                                <ChevronDown className="w-5" />
                            </div>
                            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
                                <div className='flex flex-col gap-2 w-36 py-5 px-5 bg-slate-100 font-medium text-gray-500 rounded'>
                                    <p onClick={() => navigate('/profile')} className='cursor-pointer hover:text-primary'>Profile</p>
                                    <p onClick={() => navigate('/create-blog')} className='cursor-pointer hover:text-primary'>Create Blog</p>
                                    <p onClick={logOut} className='cursor-pointer hover:text-primary'>LogOut</p>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>

            {/* Cart Icon */}
            <div className='flex sm:hidden gap-4' >

                {!user ?
                    (
                        <button onClick={() => setShowUserLogin(true)} className="flex items-center cursor-pointer px-4 py-1 md:px-8 md:py-2 bg-primary text-white font-medium rounded-full">Login</button>
                    ) : (
                        <button onClick={() => open ? setOpen(false) : setOpen(true)} aria-label="Menu" className="sm:hidden">
                            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    )
                }
            </div>

            {/* Mobile Menu */}
            <div className={`${open ? 'flex' : 'hidden'} absolute top-15 left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm font-medium md:hidden`}>

                <NavLink onClick={() => setOpen(false)} to='/profile' className='py-2 pl-6'>PROFILE</NavLink>
                <NavLink onClick={() => setOpen(false)} to='/create-blog' className='py-2 pl-6 '>CREATE BLOG</NavLink>
                <button onClick={() => { setOpen(false); logOut() }} className=" w-[25%] items-center cursor-pointer ml-3 px-4 py-1 md:px-8 md:py-2 bg-primary hover:bg-primary-dull transition text-white font-medium rounded-full">LogOut</button>
            </div>


        </div>
    )
}

export default Navbar
