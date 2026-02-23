const express = require('express');
const { generateNotes, listGeneratedNotes, exportGeneratedNotePdf } = require('../controllers/aiNotesController');

const router = express.Router();

router.post('/generate', generateNotes);
router.get('/', listGeneratedNotes);
router.get('/export/:id', exportGeneratedNotePdf);

module.exports = router;
