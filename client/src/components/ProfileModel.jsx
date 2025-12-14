import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { Pencil } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

const ProfileModel = ({setShowEdit}) => {
    const {user, fetchUser} = useAppContext()

    const [editForm, setEditForm] = useState({
        name: user.name,
        username: user.username,
        bio: user.bio,
        profile_picture : null,
    })

    const handleSaveProfile = async (e) => {
        try {
            e.preventDefault();

            const formData = new FormData();
            formData.append("name", editForm.name);
            formData.append("username", editForm.username);
            formData.append("bio", editForm.bio);

            if (editForm.profile_picture) {
                formData.append("profile_picture", editForm.profile_picture);
            }

            const response = await axios.post("/api/user/profile-edit", formData);

            if(response?.data?.success){
                fetchUser()
                setShowEdit(false)
                return response.data.message;
            }else{
                throw new Error(response?.data?.message || "something went wrong");
            }
        } catch (error) {
            throw new Error(String(error?.response?.data?.message || "something went wrong"))
        } 
    };

  return (
    <div className="fixed top-0 bottom-0 left-0 right-0 z-110 h-screen overflow-y-scroll bg-primary/50">
        <div className="max-w-2xl sm:py-6 mx-auto">
            <div className="bg-white rounded-lg shadow p-6 mt-5">
                <h1 className="text-2xl font-bold text-gray-600 mb-6"><span className="text-primary">Edit</span> Profile</h1>

                <form onSubmit={(e)=> toast.promise(handleSaveProfile(e),{
                    loading: "Profile Updating...",
                    success: (msg) => <p>{msg}</p>,
                    error: (err) => <p>{err.message}</p>
                    })} className="space-y-4">
                    {/* profile picture */}
                    <div className="flex flex-col items-start gap-3">
                        <label htmlFor="profile_picture" className="block text-sm font-medium text-gray-700 mb-1" >
                            Profile Picture
                            <input onChange={(e)=>setEditForm({...editForm, profile_picture: e.target.files[0]})} id="profile_picture" type="file" hidden className="w-full p-3 border border-gray-200 rounded-lg" accept="image/*" />
                            <div className={`group/profile relative border border-gray-300 ${!user.profile_picture && !editForm.profile_picture  ? " bg-linear-to-bl from-indigo-200 via-purple-200 to-pink-200 " : "bg-white"} rounded-full`}>
                                <img src={editForm.profile_picture? URL.createObjectURL(editForm.profile_picture) : user.profile_picture} alt="" className="w-24 h-24 rounded-full object-cover" />
                                <div className="absolute hidden group-hover/profile:flex top-0 left-0 right-0 bottom-0 bg-black/20 rounded-full items-center justify-center">
                                    <Pencil className="w-5 h-5 text-white" />
                                </div>
                            </div>
                        </label>
                    </div>

                    {/* full Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Name
                        </label>
                        <input onChange={(e)=>setEditForm({...editForm, name: e.target.value})} value={editForm.name} type="text" className="w-full p-3 border border-gray-200 rounded-lg" placeholder="please enter full name" />
                    </div>

                    {/* username */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Username
                        </label>
                        <input onChange={(e)=>setEditForm({...editForm, username: e.target.value})} value={editForm.username} type="text" className="w-full p-3 border border-gray-200 rounded-lg" placeholder="please enter username" />
                    </div>

                    
                    {/* bio */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Bio
                        </label>
                        <textarea rows={3} onChange={(e)=>setEditForm({...editForm, bio: e.target.value})} value={editForm.bio} className="w-full p-3 border border-gray-200 rounded-lg" placeholder="please enter a bio" />
                    </div>

                    <div className="flex justify-end space-x-3 pt-6">
                        <button type="button" onClick={()=>setShowEdit(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">Cancel</button>

                        <button type="submit" className="px-4 py-2 bg-primary/90 hover:bg-primary  text-white rounded-lg cursor-pointer">Save Changes</button>
                    </div> 
                </form>
            </div>
        </div>
    </div>
  )
}

export default ProfileModel
