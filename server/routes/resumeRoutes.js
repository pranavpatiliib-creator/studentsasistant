const express = require('express');
const { createProfile, listProfiles, exportResumePdf } = require('../controllers/resumeController');

const router = express.Router();

router.post('/', createProfile);
router.get('/', listProfiles);
router.get('/export/:id', exportResumePdf);

module.exports = router;
