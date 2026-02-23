const mongoose = require('mongoose');

const revisionTaskSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  topic: { type: String, required: true },
  status: { type: String, enum: ['pending', 'done'], default: 'pending' },
});

const examPlanSchema = new mongoose.Schema(
  {
    examName: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    examDate: { type: Date, required: true },
    alertOffsetHours: { type: Number, default: 24 },
    revisionTasks: [revisionTaskSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('ExamPlan', examPlanSchema);
