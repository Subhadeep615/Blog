import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import moment from 'moment'
import { ChevronDown, ChevronUp } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

const Blog = () => {
    const { id } = useParams()
    const { navigate, user, blogs, setShowUserLogin } = useAppContext()

    const [content, setcontent] = useState('')
    const [comments, setComments] = useState([])
    const [commentOpen, setCommentOpen] = useState(false)

    const blog = blogs.find((item) => item._id === id);


    // fetch comments
    const fetchComments = async () => {
        try {
            const response = await axios.post('/api/comment/get', { blogId: blog._id })
            if (response?.data?.success) {
                setComments(response.data.data)
            } else {
                setComments([])
            }
        } catch (error) {
            setComments([])
        }
    }

    // add comment
    const addComment = async (e) => {
        try {
            e.preventDefault();

            const response = await axios.post('/api/comment/add', { blogId: blog._id, content })

            if (response?.data?.success) {
                setcontent('')
                fetchComments()
                return response.data.message;
            } else {
                throw new Error(response?.data?.message || "something went wrong");
            }
        } catch (error) {
            throw new Error(String(error?.response?.data?.message || "something went wrong"))
        }
    }

    useEffect(() => {
        if (blog) {
            fetchComments()
        }
    }, [blog])

    return blog && (
        <div className="mt-16">

            {/* headig and info */}
            <div className="max-w-5xl text-gray-600 mx-auto">
                <h1 className="text-2xl sm:text-5xl font-semibold mx-auto text-gray-800">{blog.title}</h1>

                <div onClick={() => {
                    if (!user) {
                        setShowUserLogin(true);
                        navigate('/');
                        return;
                    }
                    if (user._id === blog.user._id) {
                        navigate("/profile")
                    } else {
                        navigate(`/profile/${blog.user._id}`)
                    }
                }}
                    className="my-10 max-w-lg truncate max-auto flex gap-3 items-center cursor-pointer">
                    <div className={`w-10 h-10 overflow-hidden rounded-full border border-gray-300 ${blog.user.profile_picture ? "bg-white" : " bg-linear-to-bl from-indigo-200 via-purple-200 to-pink-200"}`}>
                        {blog.user.profile_picture && <img src={blog.user.profile_picture} alt="" className="w-full h-full object-cover" />}
                    </div>
                    <div>
                        <h1 className="text-base font-medium text-primary">{blog.user.name}</h1>
                        <p className="text-gray-600 font-normal text-sm">{moment(blog.createdAt).format('MMM Do YYYY')}</p>
                    </div>
                </div>
            </div>

            {/* image and context*/}
            <div className="max-w-5xl my-10 mt-6 mx-auto">
                <img src={blog.image} alt="" className="mb-5 rounded-3xl" />

                <div className="rich-text max-w-4xl mx-auto" dangerouslySetInnerHTML={{ __html: blog.description }}></div>


                {/* comments */}
                <div className="mt-14 mb-10 max-w-4xl mx-auto">
                    <p className="font-semibold mb-4 inline-flex items-center gap-2">Comments ({comments.length})
                        <button onClick={() => commentOpen ? setCommentOpen(false) : setCommentOpen(true)}>
                            {commentOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </button>
                    </p>

                    {/* add comment box */}
                    {user && (<div className="max-w-4xl mb-4">
                        <p className="font-semibold mb-4 inline-block">Add Your Comments </p>
                        <form onSubmit={(e) => toast.promise(addComment(e), {
                            loading: "Comment Adding...",
                            success: (msg) => <p>{msg}</p>,
                            error: (err) => <p>{err.message}</p>
                        })} className="flex items-start gap-4 max-w-xl">
                            <textarea onChange={(e) => setcontent(e.target.value)} value={content} required placeholder="Comments..." rows={1} className="w-full p-2 border border-gray-300 rounded outline-none" />
                            <button type="submit" className="bg-primary text-white rounded p-2 px-8 hover:scale-102 transition-all cursor-pointer">Submit</button>
                        </form>
                    </div>)}

                    {/* comment list */}
                    <div className={`flex flex-col gap-4 h-60 overflow-y-scroll ${commentOpen ? "block" : "hidden"}`}>
                        {comments.map((cmt, idx) => (
                            <div key={idx} className="relative bg-primary/2 border border-primary/5 max-w-xl p-4 rounded text-gray-600">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className={`w-6 h-6 overflow-hidden rounded-full border border-gray-300 ${cmt.user.profile_picture ? "bg-white" : " bg-linear-to-bl from-indigo-200 via-purple-200 to-pink-200"}`}>
                                        {cmt.user.profile_picture && <img src={cmt.user.profile_picture} alt="" className="w-full h-full object-cover" />}
                                    </div>
                                    <p className="font-medium">{cmt.user.name}</p>
                                </div>
                                <p className="text-sm max-w-md ml-8">{cmt.content}</p>
                                <div className="absolute right-4 bottom-3 flex items-center gap-2 text-xs">{moment(cmt.createdAt).fromNow()}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Blog
