import mongoose from 'mongoose'

const highlightSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    coverUrl: {
      type: String,
      trim: true,
      default: '',
    },
    storyIds: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Story',
      default: [],
    },
  },
  { timestamps: true }
)

highlightSchema.index({ userId: 1, createdAt: -1 })

const Highlight = mongoose.model('Highlight', highlightSchema)

export default Highlight
