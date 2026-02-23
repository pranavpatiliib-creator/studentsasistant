const express = require('express');
const { processDocumentTool, getDocumentJob, downloadDocumentOutput } = require('../controllers/documentController');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/tool/:tool', upload.array('files', 10), processDocumentTool);
router.get('/jobs/:id', getDocumentJob);
router.get('/jobs/:id/download', downloadDocumentOutput);

module.exports = router;
