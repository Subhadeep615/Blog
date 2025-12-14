import React, { useEffect, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { useParams } from 'react-router-dom'
import { blogCategories } from '../assets/assets'
import ProfileInfo from '../components/ProfileInfo'
import BlogCard from '../components/BlogCard'
import ProfileModel from '../components/ProfileModel'
import axios from 'axios'

const Profile = () => {
    const { profileId } = useParams()
    const { user, blogs } = useAppContext()

    const [showEdit, setShowEdit] = useState(false)
    const [userData, setUserData] = useState(null)
    const [menu, setMenu] = useState('All')

    // fetch all user
    const fetchUser = async () => {
        try {
            if (!profileId) {
                setUserData(user)
            } else {
                const response = await axios.post('/api/user/id', { userId: profileId })

                if (response?.data?.success) {
                    setUserData(response.data.data)
                } else {
                    setUserData(null)
                }
            }
        } catch (error) {
            toast.error(String(error?.response?.data?.message || "something went wrong"))
        }
    }

    const userBlogs = userData ? blogs.filter((blog) => blog.user._id === userData._id) : []

    useEffect(() => {
        if (user) {
            fetchUser()
        }
    }, [profileId, user])

    return userData ? (
        <div className="h-full overflow-y-scroll bg-gray-50 p-4">
            <div className="max-w-2xl mx-auto">

                {/* profile card */}
                <div className="bg-white rounded-2xl p-4 md:px-8 shadow flex flex-col md:flex-row items-center justify-start gap-4">
                    {/* profile image */}
                    <div className="flex items-center px-2">
                        <div className={`w-35 h-35 rounded-full overflow-hidden flex items-center justify-center border border-gray-300 ${userData.profile_picture ? "bg-white" : " bg-linear-to-bl from-indigo-200 via-purple-200 to-pink-200"}`}>
                            {userData.profile_picture && <img src={userData.profile_picture} alt="" className="w-full h-full object-cover" />}
                        </div>
                    </div>

                    {/* user info */}
                    <div className="flex items-center w-full">
                        <ProfileInfo user={userData} blogs={blogs} profileId={profileId} setShowEdit={setShowEdit} />
                    </div>
                </div>

                {/* tabs */}
                <div className="mt-6">
                    <div className="bg-white rounded-xl shadow p-1 flex max-w-lg mx-auto">
                        {blogCategories.map((category) => (
                            <button key={category} onClick={() => setMenu(category)} className={`flex-1 px-2 py-1 text-sm font-medium rounded-lg transition-colors cursor-pointer ${menu === category ? "bg-primary text-white" : "text-gray-600 hover:text-primary/80"}`}>{category.charAt(0).toUpperCase() + category.slice(1)}</button>
                        ))}
                    </div>

                    <div className="mt-6 px-2 flex flex-col gap-2">
                        {userBlogs.filter((blog) => menu === "All" ? true : blog.category === menu).map((blog, idx) => (
                            <BlogCard key={idx} blog={blog} />
                        ))}
                    </div>
                </div>
            </div>
            {/* edit profile model */}
            {showEdit && <ProfileModel setShowEdit={setShowEdit} />}
        </div>
    ) : null
}

export default Profile
