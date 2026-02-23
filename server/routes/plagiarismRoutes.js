const express = require('express');
const { analyzeText, listReports, downloadReport } = require('../controllers/plagiarismController');

const router = express.Router();

router.post('/check', analyzeText);
router.get('/', listReports);
router.get('/download/:id', downloadReport);

module.exports = router;
