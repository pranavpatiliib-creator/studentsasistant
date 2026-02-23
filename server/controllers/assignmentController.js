const fs = require('fs/promises');
const path = require('path');

const asyncHandler = require('../utils/asyncHandler');
const AssignmentSolution = require('../models/AssignmentSolution');
const { solveAssignment } = require('../services/ai/assignmentSolver');
const uploadsDir = path.join(__dirname, '..', 'uploads');

const createSolution = asyncHandler(async (req, res) => {
  const { question, subject, questionType, language = 'en', format = 'detailed' } = req.body;

  const result = await solveAssignment({ question, subject, questionType, language, format });

  const record = await AssignmentSolution.create({
    question,
    subject,
    questionType,
    language,
    format,
    solution: result.solution,
    steps: result.steps,
    disclaimer: result.disclaimer,
  });

  res.status(201).json(record);
});

const listSolutions = asyncHandler(async (req, res) => {
  const records = await AssignmentSolution.find().sort({ createdAt: -1 });
  res.json(records);
});

const downloadSolution = asyncHandler(async (req, res) => {
  const record = await AssignmentSolution.findById(req.params.id);
  if (!record) {
    res.status(404);
    throw new Error('Solution not found');
  }

  const outputPath = path.join(uploadsDir, `assignment-${record._id}.txt`);
  const body = `${record.solution}\n\nSteps:\n${record.steps.join('\n')}\n\n${record.disclaimer}`;
  await fs.writeFile(outputPath, body, 'utf8');

  res.download(outputPath, `assignment-solution-${record._id}.txt`);
});

module.exports = {
  createSolution,
  listSolutions,
  downloadSolution,
};
