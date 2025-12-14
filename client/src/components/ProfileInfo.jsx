import React from 'react'
import { Calendar, PenBox } from 'lucide-react'
import moment from 'moment'

const ProfileInfo = ({user, blogs, profileId, setShowEdit}) => {
    const userBlogs = blogs.filter((blog)=> blog.user._id === user._id)
  return (
    <div className="relative py-4 px-6 md:px-8 bg-white w-full">
      
        {/* user info */}
        <div className="w-full pt-3 md:pt-0">
            <div className="flex flex-col md:flex-row items-start justify-between w-full">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                    </div>
                    <p className="text-gray-600">@{user.username}</p>
                </div>

                {/* if user is not others profile that means he is opening his profile so we will give edit button */}
                {!profileId &&  <button onClick={()=>setShowEdit(true)} className="flex items-center gap-2 border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded-lg font-medium transition-colors mt-4 md:mt-0 cursor-pointer"><PenBox className="w-4 h-4"/> Edit</button>}

            </div>

            <p className="text-gray-700 text-sm max-w-md mt-4">{user.bio}</p>

            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mt-4">
                <div className="flex items-center gap-1">
                    <span className="text-xl sm:text-2xl font-bold text-gray-900">
                    {userBlogs.length}
                    </span>
                    <span className="text-xs sm:text-sm text-gray-500">blogs</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>Joined {moment(user.createdAt).fromNow()}</span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProfileInfo
