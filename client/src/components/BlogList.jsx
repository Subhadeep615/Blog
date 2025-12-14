import React, { useState } from 'react'
import { blogCategories } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import BlogCard from './BlogCard'

const BlogList = () => {

    const { blogs, input } = useAppContext()
    const [menu, setMenu] = useState("All")

    const filteredBlogs = () => {
        if (input === "") {
            return blogs;
        }
        return blogs.filter((blog) => blog.title.toLowerCase().includes(input.toLowerCase()) || blog.category.toLowerCase().includes(input.toLowerCase()))
    }

    return (
        <div>
            {/* blog category */}
            <div className="bg-white rounded-xl shadow p-1 flex max-w-lg mt-8 mx-auto">
                {blogCategories.map((category) => (
                    <button key={category} onClick={() => setMenu(category)} className={`flex-1 px-2 py-1 text-sm font-medium rounded-lg transition-colors cursor-pointer ${menu === category ? "bg-primary text-white" : "text-gray-600 hover:text-primary/80"}`}>{category.charAt(0).toUpperCase() + category.slice(1)}</button>
                ))}
            </div>

            {/* blog cards */}
            <div className="flex flex-col gap-2 mb-24 mx-8 sm:mx-16 xl:mx-40 mt-8">
                {
                    filteredBlogs().filter((blog) => menu === "All" ? true : blog.category === menu).map((blog, idx) => (
                        <BlogCard key={idx} blog={blog} />
                    ))
                }
            </div>
        </div>
    )
}

export default BlogList
