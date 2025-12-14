import React, { useRef } from 'react'
import { useAppContext } from '../context/AppContext'

const Header = () => {
    const { input, setInput } = useAppContext()
    const inputRef = useRef()


    const onSubmitHandler = async (e) => {
        e.preventDefault()
        setInput(inputRef.current.value)
    }

    const onClear = () => {
        setInput('')
        inputRef.current.value = ''
    }

    return (
        <div className="text-center mt-10">
            <h1 className="text-3xl sm:text-5xl font-medium">Discover New Articles</h1>
            <p className="mt-10 max-w-185 m-auto text-sm sm:text-base">Explore our newest articles featuring fresh insights, helpful tips, and trending topics—crafted to keep you informed and inspired.</p>
            <form onSubmit={onSubmitHandler} className="flex justify-between max-w-125 scale-75 sm:scale-100 mx-auto mt-10 border-2 border-b-4 border-primary ">
                <input type="text" ref={inputRef} placeholder="" className="w-full pl-4 outline-none" />
                <button type='submit' className="border-l-2 border-primary py-3 px-4 sm:px-8 active:bg-gray-800 active:text-white">Search</button>
            </form>
            <div className="text-center mt-3">
                {input && <button onClick={onClear} className="border font-normal text-xs py-1 px-3 rounded-sm shadow-sm cursor-pointer">Clear Search</button>}
            </div>
        </div>
    )
}

export default Header
