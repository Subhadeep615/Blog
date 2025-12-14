import { asyncHandler } from "../utils/asyncHandler.js";
import Comment from "../models/commentModel.js";


// Function for Comment Add : /api/comment/add
const addComment = asyncHandler(async (req, res) => {

    // get comments deatils from frontend
    const { blogId, content } = req.body;
    const userId = req.user._id

    // check comments details not empty
    if (!content) {
        return res.status(400).json({ success: false, message: "Comment is required" })
    }

    // create new comment on database
    const newComment = await Comment.create({
        blogId,
        user: userId,
        content
    })

    // check for comment creation
    const createdComment = await Comment.findById(newComment._id)
    if (!createdComment) {
        return res.status(500).json({ success: false, message: "Comment creation failed, please try again" })
    }

    // send response to frontend
    return res.status(201).json({
        success: true,
        data: createdComment,
        message: "Comment Added"
    })


})

// Function for Comment get : /api/comment/get
const getComment = asyncHandler(async (req, res) => {

    // get blogId from frontend
    const { blogId } = req.body;

    // fetch blog comments from database
    const comments = await Comment.find({ blogId }).populate("user", "name profile_picture").sort({ createdAt: -1 })

    // send response to frontend
    return res.status(200).json({
        success: true,
        data: comments,
        message: "Comment Added"
    })

})

export {
    addComment, getComment
}