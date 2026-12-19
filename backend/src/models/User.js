import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    phoneNumber: {
      type: String,
      trim: true,
    },
    countryCode: {
      type: String,
      default: '+91',
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
    },
    fullName: {
      type: String,
      trim: true,
    },
    username: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 30,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 160,
      default: '',
    },
    profileImage: {
      type: String,
      trim: true,
      default: '',
    },
    followersCount: {
      type: Number,
      default: 0,
    },
    followingCount: {
      type: Number,
      default: 0,
    },
    postsCount: {
      type: Number,
      default: 0,
    },
    isPrivate: {
      type: Boolean,
      default: false,
    },
    savedPosts: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Post',
      default: [],
      select: false,
    },
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    isPhoneVerified: {
      type: Boolean,
      default: false,
    },
    lastLoginAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
)

userSchema.index({ phoneNumber: 1 }, { unique: true, sparse: true })
userSchema.index({ email: 1 }, { unique: true, sparse: true })
userSchema.index({ username: 1 }, { unique: true, sparse: true })

const User = mongoose.model('User', userSchema)

export default User
