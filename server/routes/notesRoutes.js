const express = require('express');
const upload = require('../middleware/uploadMiddleware');
const {
  createFolder,
  listFolders,
  uploadNote,
  listNotes,
  searchNotes,
  downloadNote,
} = require('../controllers/notesController');

const router = express.Router();

router.post('/folders', createFolder);
router.get('/folders', listFolders);
router.post('/upload', upload.single('file'), uploadNote);
router.get('/', listNotes);
router.get('/search', searchNotes);
router.get('/download/:id', downloadNote);

module.exports = router;
