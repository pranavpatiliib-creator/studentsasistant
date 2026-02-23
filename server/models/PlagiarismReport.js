const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  source: { type: String, required: true },
  matchedText: { type: String, required: true },
  startIndex: { type: Number, required: true },
  endIndex: { type: Number, required: true },
});

const plagiarismReportSchema = new mongoose.Schema(
  {
    inputText: { type: String, required: true },
    similarityPercent: { type: Number, required: true, min: 0, max: 100 },
    matches: [matchSchema],
    reportPath: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PlagiarismReport', plagiarismReportSchema);
