const mongoose = require('mongoose');

const generatedNoteSchema = new mongoose.Schema(
  {
    topic: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    language: { type: String, enum: ['en', 'mr'], default: 'en' },
    examFocus: { type: String, default: 'General' },
    content: { type: String, required: true },
    pdfPath: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GeneratedNote', generatedNoteSchema);
