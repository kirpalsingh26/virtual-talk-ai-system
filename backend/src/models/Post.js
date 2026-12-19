import mongoose from 'mongoose'

const postMediaSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    mediaType: { type: String, enum: ['image', 'video'], required: true },
    width: { type: Number },
    height: { type: Number },
    duration: { type: Number },
  },
  { _id: false }
)

const postSchema = new mongoose.Schema(
  {
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 2200,
      default: '',
    },
    hashtags: {
      type: [String],
      default: [],
      index: true,
    },
    media: {
      type: [postMediaSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one media item is required',
      },
    },
    likesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
    savesCount: { type: Number, default: 0 },
    likedBy: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: [],
      select: false,
    },
    savedBy: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'User',
      default: [],
      select: false,
    },
    visibility: {
      type: String,
      enum: ['public', 'followers'],
      default: 'public',
      index: true,
    },
  },
  { timestamps: true }
)

postSchema.index({ authorId: 1, createdAt: -1 })
postSchema.index({ createdAt: -1, likesCount: -1 })
postSchema.index({ caption: 'text', hashtags: 'text' })

const Post = mongoose.model('Post', postSchema)

export default Post
