import mongoose, { Schema } from "mongoose";

const commentSchema = new Schema(
    {
        blogId: { type: Schema.Types.ObjectId, required: true, ref: 'Blog' },
        user: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
        content: { type: String, required: true },
    }, { timestamps: true }
)

const Comment = mongoose.models.Comment || mongoose.model("Comment", commentSchema);
export default Comment;
