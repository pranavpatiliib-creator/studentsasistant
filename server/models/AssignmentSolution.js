const mongoose = require('mongoose');

const assignmentSolutionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    subject: { type: String, required: true, trim: true },
    questionType: { type: String, enum: ['theory', 'numerical', 'programming'], required: true },
    language: { type: String, enum: ['en', 'mr'], default: 'en' },
    format: { type: String, enum: ['short', 'detailed'], default: 'detailed' },
    solution: { type: String, required: true },
    steps: [{ type: String }],
    disclaimer: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AssignmentSolution', assignmentSolutionSchema);
