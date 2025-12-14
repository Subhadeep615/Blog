import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadOnCloudinary } from '../utils/cloudinary.js'
import Blog from "../models/blogModel.js"

// Function for Blog Add : /api/blog/add
const addBlog = asyncHandler(async (req, res) => {

    // get blog deatils from frontend
    const { title, description, category } = req.body;
    const userId = req.user._id;

    // check product details not empty
    if (!title || !description || !category) {
        return res.status(400).json({ success: false, message: "All blog details are required" })
    }

    // get blog image from frontend
    const image = req.file?.path

    // check image is uploaded
    if (!image) {
        return res.status(400).json({ success: false, message: "Image is required" })
    }

    // upload images to cloudinary
    const imageUrl = await uploadOnCloudinary(image)

    // create new blog in database
    const newBlog = await Blog.create({
        user: userId,
        title,
        description,
        category,
        image: imageUrl
    })

    // check for blog creation
    const createdBlog = await Blog.findById(newBlog._id)
    if (!createdBlog) {
        return res.status(500).json({ success: false, message: "Blog creation failed, please try again" })
    }

    // send response to frontend
    return res.status(201).json({
        success: true,
        data: createdBlog,
        message: "Blog Added"
    })

})

// Function for Blog List : /api/blog/list
const listBlog = asyncHandler(async (req, res) => {

    // fetch all blog from database
    const blogs = await Blog.find({}).populate("user", "name username profile_picture")

    // send response to fontend
    return res.status(200).json({
        success: true,
        data: blogs,
        message: "Blogs list fetched"
    })

})

export {
    addBlog, listBlog
}