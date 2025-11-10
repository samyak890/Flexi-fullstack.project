const mongoose = require('mongoose');

const { customAlphabet } = require('nanoid');
const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 10);

const cardSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    title: { type: String, required: true },
    company: { type: String },
    email: { type: String },
    phone: { type: String },
    website: { type: String },
    avatarUrl: { type: String },
    theme: {
      primary: { type: String, default: '#667eea' },
      secondary: { type: String, default: '#5a67d8' },
      background: { type: String, default: '#ffffff' },
    },
    socials: {
      linkedin: String,
      twitter: String,
      github: String,
      instagram: String,
    },
    slug: { type: String, unique: true, index: true },
    isPublic: { type: Boolean, default: true },
  },
  { timestamps: true }
);

cardSchema.pre('save', function (next) {
  if (!this.slug) {
    this.slug = nanoid();
  }
  next();
});

module.exports = mongoose.model('Card', cardSchema);
