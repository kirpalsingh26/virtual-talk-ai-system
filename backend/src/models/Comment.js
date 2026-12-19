import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema(
  {
    postId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post',
      required: true,
      index: true,
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    parentCommentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Comment',
      default: null,
      index: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    repliesCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
)

commentSchema.index({ postId: 1, parentCommentId: 1, createdAt: -1 })

const Comment = mongoose.model('Comment', commentSchema)

export default Comment
