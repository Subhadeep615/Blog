import React from 'react'
import { Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import { useAppContext } from './context/AppContext'
import 'quill/dist/quill.snow.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './components/Login'
import ProtectedRoutes from './utils/ProtectedRoutes'

// import pages
import Home from './pages/Home'
import Blog from './pages/Blog'
import Profile from './pages/Profile'
import CreateBlog from './pages/CreateBlog'


const App = () => {
    const { showUserLogin } = useAppContext()
    return (
        <>
            <Toaster />
            <Navbar />
            {showUserLogin ? <Login /> : null}
            <div className="py-4 px-6 md:px-16 lg:px-24 xl:px-32 bg-slate-50">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/blog/:id" element={<Blog/>} /> 
                    <Route path="/profile" element={
                        <ProtectedRoutes>
                            <Profile/>
                        </ProtectedRoutes>
                    } />  
                    <Route path="/profile/:profileId" element={
                        <ProtectedRoutes>
                            <Profile/>
                        </ProtectedRoutes>
                    } />
                    <Route path="/create-blog" element={
                        <ProtectedRoutes>
                            <CreateBlog/>
                        </ProtectedRoutes>
                    } />
                </Routes>
            </div>
            <Footer />
        </>
    )
}

export default App
