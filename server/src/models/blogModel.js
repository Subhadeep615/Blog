import mongoose, { Schema } from "mongoose";

const blogSchema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, required: true, ref: 'User' },
        title: { type: String, required: true },
        description: { type: String, required: true },
        category: { type: String, required: true },
        image: { type: String, required: true },
    }, { timestamps: true }
)

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
export default Blog;
