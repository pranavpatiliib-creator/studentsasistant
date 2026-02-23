const fs = require('fs/promises');
const path = require('path');
const { PDFDocument, StandardFonts } = require('pdf-lib');

const asyncHandler = require('../utils/asyncHandler');
const GeneratedNote = require('../models/GeneratedNote');
const { generateStudyNotes } = require('../services/ai/notesGenerator');
const uploadsDir = path.join(__dirname, '..', 'uploads');

const generateNotes = asyncHandler(async (req, res) => {
  const { topic, subject, language = 'en', examFocus = 'University exam' } = req.body;

  const content = await generateStudyNotes({ topic, subject, language, examFocus });

  const note = await GeneratedNote.create({ topic, subject, language, examFocus, content });
  res.status(201).json(note);
});

const listGeneratedNotes = asyncHandler(async (req, res) => {
  const notes = await GeneratedNote.find().sort({ createdAt: -1 });
  res.json(notes);
});

const exportGeneratedNotePdf = asyncHandler(async (req, res) => {
  const note = await GeneratedNote.findById(req.params.id);

  if (!note) {
    res.status(404);
    throw new Error('Generated note not found');
  }

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const lines = note.content.split('\n').slice(0, 70);
  let y = 800;
  lines.forEach((line) => {
    page.drawText(line.slice(0, 110), { x: 40, y, size: 10, font });
    y -= 12;
  });

  const pdfBytes = await pdfDoc.save();
  const outputPath = path.join(uploadsDir, `generated-note-${note._id}.pdf`);
  await fs.writeFile(outputPath, pdfBytes);

  note.pdfPath = outputPath;
  await note.save();

  res.download(outputPath, `generated-note-${note.topic}.pdf`);
});

module.exports = {
  generateNotes,
  listGeneratedNotes,
  exportGeneratedNotePdf,
};
