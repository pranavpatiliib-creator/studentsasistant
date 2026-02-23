const asyncHandler = require('../utils/asyncHandler');

const rootInfo = asyncHandler(async (req, res) => {
  res.json({
    name: 'Student Tools Assistant API',
    version: '1.0.0',
    modules: [
      'documents',
      'notes',
      'ai-notes',
      'assignment',
      'reminders',
      'exam-planner',
      'calculator',
      'resume',
      'plagiarism',
    ],
  });
});

module.exports = { rootInfo };
