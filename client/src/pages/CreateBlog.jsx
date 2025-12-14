import React, { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets, blogCategories } from '../assets/assets'
import Quill from 'quill'
import axios from 'axios'
import toast from 'react-hot-toast'

const CreateBlog = () => {

    const editorRef = useRef(null)
    const quillRef = useRef(null)

    const { fetchBlog } = useAppContext()
    const [image, setImage] = useState(null)
    const [title, setTitle] = useState('')
    const [category, setCategory] = useState('')

    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault();

            const formData = new FormData()

            formData.append("title", title);
            formData.append("description", quillRef.current.root.innerHTML);
            formData.append("category", category);
            formData.append("image", image);

            const response = await axios.post('/api/blog/add', formData)
            if (response?.data?.success) {
                fetchBlog()
                setImage(null)
                setTitle('')
                setCategory('')
                quillRef.current.root.innerHTML = ''
                return response.data.message;
            } else {
                throw new Error(response?.data?.message || "something went wrong");
            }
        } catch (error) {
            throw new Error(String(error?.response?.data?.message || "something went wrong"))
        }
    }

    useEffect(() => {
        // initiate quill only once
        if (!quillRef.current && editorRef.current) {
            quillRef.current = new Quill(editorRef.current, { theme: 'snow' })
        }
    }, [])

    return (
        <form onSubmit={(e) => toast.promise(onSubmitHandler(e), {
            loading: "Blog Adding...",
            success: (msg) => <p>{msg}</p>,
            error: (err) => <p>{err.message}</p>
        })} className="flex-1 text-gray-600 h-full overflow-scroll">

            <div className="bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded">

                {/* upload */}
                <div className="px-5 space-y-4">

                    <div>
                        <p className="text-base font-medium">Blog Image</p>
                        <div className=" max-w-24 mt-2">
                            <label htmlFor="image">
                                <input onChange={(e) => { setImage(e.target.files[0]) }} accept="image/*" type="file" id="image" hidden />
                                <img className="max-w-24 cursor-pointer" src={image ? URL.createObjectURL(image) : assets.upload_area} alt="uploadArea" width={100} height={100} />
                            </label>
                        </div>
                    </div>


                    <div className="w-full flex flex-col gap-1">
                        <label className="text-base font-medium" htmlFor="blog-title">Blog Title</label>
                        <input onChange={(e) => { setTitle(e.target.value) }} value={title} id="blog-title" type="text" placeholder="Type here" className="md:py-2.5 py-2 px-3 rounded outline-none border border-gray-500/40 " required />
                    </div>


                    <div className="w-full flex flex-col gap-1">
                        <label className="text-base font-medium" htmlFor="blog-category">Blog Category</label>
                        <select onChange={(e) => { setCategory(e.target.value) }} value={category} id="blog-category" className="md:py-2.5 py-2 px-3 rounded outline-none border border-gray-500/40">
                            <option value="">Select Category</option>
                            {blogCategories.filter((item) => item !== 'All').map((item, index) => (
                                <option key={index} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="w-full flex flex-col gap-1">
                        <label className="text-base font-medium" htmlFor="blog-description">Blog Description</label>
                        <div className="w-full h-74 pb-16 sm:pb-10 pt-2">
                            <div ref={editorRef}></div>
                        </div>
                    </div>

                    <button type="submit" className="px-5 py-3 bg-primary text-sm font-medium text-white rounded cursor-pointer">Submit</button>

                </div>


            </div>
        </form>
    )
}

export default CreateBlog
