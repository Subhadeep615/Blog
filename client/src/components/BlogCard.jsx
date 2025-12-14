import React from 'react'
import moment from 'moment'
import { useAppContext } from '../context/AppContext'

const BlogCard = ({blog}) => {

    const {navigate} = useAppContext()

  return (
    <div onClick={()=> navigate(`/blog/${blog._id}`)} className="w-full bg-white rounded-lg p-4 overflow-hidden shadow hover:shadow-primary/25 flex flex-col-reverse md:flex-row gap-2 items-center justify-between duration-300 cursor-pointer">
        <div>
            <div className="flex items-center">
                <span className="mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs">
                    {blog.category}
                </span>
                <p className="mt-4 px-4 py-1 text-xs text-primary/40">{moment(blog.createdAt).fromNow()}</p>
            </div>
            <div className="py-5">
                <h1 className="mb-2 font-medium text-gray-900">{blog.title}</h1>
                <p className="mb-3 text-xs text-gray-600" dangerouslySetInnerHTML={{"__html":blog.description.slice(0,80)}}></p>
            </div>
        </div>
        <img src={blog.image} alt="" className="w-full md:w-32 rounded`" />
    </div>
  )
}

export default BlogCard
