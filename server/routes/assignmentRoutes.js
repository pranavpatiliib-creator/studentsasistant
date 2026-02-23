const express = require('express');
const { createSolution, listSolutions, downloadSolution } = require('../controllers/assignmentController');

const router = express.Router();

router.post('/solve', createSolution);
router.get('/', listSolutions);
router.get('/download/:id', downloadSolution);

module.exports = router;
