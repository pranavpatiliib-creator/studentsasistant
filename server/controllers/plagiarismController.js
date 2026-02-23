const fs = require('fs/promises');
const path = require('path');

const asyncHandler = require('../utils/asyncHandler');
const PlagiarismReport = require('../models/PlagiarismReport');
const { checkPlagiarism } = require('../services/plagiarism/plagiarismService');
const uploadsDir = path.join(__dirname, '..', 'uploads');

const sampleCorpus = [
  {
    source: 'Academic Sample 1',
    text: 'Newton laws of motion describe relationship between force mass and acceleration in classical mechanics.',
  },
  {
    source: 'Academic Sample 2',
    text: 'Data structures like arrays linked lists stacks and queues are core to algorithm design.',
  },
  {
    source: 'Academic Sample 3',
    text: 'Photosynthesis converts light energy into chemical energy in plants using chlorophyll.',
  },
];

const analyzeText = asyncHandler(async (req, res) => {
  const inputText = req.body.text || '';

  if (!inputText.trim()) {
    res.status(400);
    throw new Error('Input text is required for plagiarism check');
  }

  const result = await checkPlagiarism(inputText, sampleCorpus);
  const report = await PlagiarismReport.create({ inputText, ...result });

  res.status(201).json(report);
});

const listReports = asyncHandler(async (req, res) => {
  const reports = await PlagiarismReport.find().sort({ createdAt: -1 });
  res.json(reports);
});

const downloadReport = asyncHandler(async (req, res) => {
  const report = await PlagiarismReport.findById(req.params.id);

  if (!report) {
    res.status(404);
    throw new Error('Report not found');
  }

  const outputPath = path.join(uploadsDir, `plagiarism-${report._id}.txt`);
  const content = [
    `Similarity: ${report.similarityPercent}%`,
    '',
    'Matches:',
    ...report.matches.map((m) => `- ${m.source}: ${m.matchedText}`),
  ].join('\n');

  await fs.writeFile(outputPath, content, 'utf8');

  report.reportPath = outputPath;
  await report.save();

  res.download(outputPath, `plagiarism-report-${report._id}.txt`);
});

module.exports = {
  analyzeText,
  listReports,
  downloadReport,
};
