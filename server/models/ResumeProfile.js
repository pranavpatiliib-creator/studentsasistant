const mongoose = require('mongoose');

const resumeProfileSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    summary: { type: String },
    education: [{ degree: String, institute: String, year: String, score: String }],
    skills: [{ type: String, trim: true }],
    projects: [{ title: String, description: String, technologies: [String] }],
    template: { type: String, enum: ['classic', 'modern', 'minimal'], default: 'classic' },
    pdfPath: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ResumeProfile', resumeProfileSchema);
