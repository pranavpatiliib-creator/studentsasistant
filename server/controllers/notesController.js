const asyncHandler = require('../utils/asyncHandler');
const Note = require('../models/Note');
const NoteFolder = require('../models/NoteFolder');

const createFolder = asyncHandler(async (req, res) => {
  const folder = await NoteFolder.create(req.body);
  res.status(201).json(folder);
});

const listFolders = asyncHandler(async (req, res) => {
  const folders = await NoteFolder.find().sort({ updatedAt: -1 });
  res.json(folders);
});

const uploadNote = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('File is required');
  }

  const note = await Note.create({
    title: req.body.title || req.file.originalname,
    subject: req.body.subject || 'General',
    folder: req.body.folder || 'General',
    tags: req.body.tags ? req.body.tags.split(',').map((tag) => tag.trim()) : [],
    filePath: req.file.path,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    storageType: process.env.STORAGE_MODE || 'local',
  });

  res.status(201).json(note);
});

const listNotes = asyncHandler(async (req, res) => {
  const query = {};

  if (req.query.subject) query.subject = req.query.subject;
  if (req.query.folder) query.folder = req.query.folder;

  const notes = await Note.find(query).sort({ updatedAt: -1 });
  res.json(notes);
});

const searchNotes = asyncHandler(async (req, res) => {
  const q = req.query.q || '';
  const regex = new RegExp(q, 'i');
  const notes = await Note.find({ $or: [{ title: regex }, { subject: regex }, { folder: regex }, { tags: regex }] });
  res.json(notes);
});

const downloadNote = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    res.status(404);
    throw new Error('Note not found');
  }

  res.download(note.filePath, note.originalName);
});

module.exports = {
  createFolder,
  listFolders,
  uploadNote,
  listNotes,
  searchNotes,
  downloadNote,
};
