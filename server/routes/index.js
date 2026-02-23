const express = require('express');

const rootRoutes = require('./rootRoutes');
const documentRoutes = require('./documentRoutes');
const notesRoutes = require('./notesRoutes');
const aiNotesRoutes = require('./aiNotesRoutes');
const assignmentRoutes = require('./assignmentRoutes');
const reminderRoutes = require('./reminderRoutes');
const examPlannerRoutes = require('./examPlannerRoutes');
const calculatorRoutes = require('./calculatorRoutes');
const resumeRoutes = require('./resumeRoutes');
const plagiarismRoutes = require('./plagiarismRoutes');

const router = express.Router();

router.use('/', rootRoutes);
router.use('/documents', documentRoutes);
router.use('/notes', notesRoutes);
router.use('/ai-notes', aiNotesRoutes);
router.use('/assignments', assignmentRoutes);
router.use('/reminders', reminderRoutes);
router.use('/exam-plans', examPlannerRoutes);
router.use('/calculator', calculatorRoutes);
router.use('/resumes', resumeRoutes);
router.use('/plagiarism', plagiarismRoutes);

module.exports = router;
