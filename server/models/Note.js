const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    folder: { type: String, default: 'General', trim: true },
    tags: [{ type: String, trim: true }],
    filePath: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String },
    storageType: { type: String, enum: ['local', 'cloud'], default: 'local' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
