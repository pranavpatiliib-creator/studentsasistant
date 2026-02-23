const fs = require('fs/promises');
const path = require('path');
const { PDFDocument, StandardFonts } = require('pdf-lib');

const asyncHandler = require('../utils/asyncHandler');
const ResumeProfile = require('../models/ResumeProfile');
const uploadsDir = path.join(__dirname, '..', 'uploads');

const createProfile = asyncHandler(async (req, res) => {
  const profile = await ResumeProfile.create(req.body);
  res.status(201).json(profile);
});

const listProfiles = asyncHandler(async (req, res) => {
  const profiles = await ResumeProfile.find().sort({ updatedAt: -1 });
  res.json(profiles);
});

const exportResumePdf = asyncHandler(async (req, res) => {
  const profile = await ResumeProfile.findById(req.params.id);

  if (!profile) {
    res.status(404);
    throw new Error('Resume profile not found');
  }

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  let y = 800;
  const write = (text, size = 11) => {
    page.drawText(text.slice(0, 110), { x: 40, y, size, font });
    y -= size + 6;
  };

  write(profile.fullName, 16);
  write(`${profile.email} | ${profile.phone}`);
  write('Summary', 13);
  write(profile.summary || '');

  write('Skills', 13);
  write((profile.skills || []).join(', ') || '-');

  write('Education', 13);
  (profile.education || []).forEach((edu) => write(`${edu.degree} | ${edu.institute} | ${edu.year} | ${edu.score}`));

  write('Projects', 13);
  (profile.projects || []).forEach((proj) => write(`${proj.title}: ${proj.description}`));

  const bytes = await pdfDoc.save();
  const outputPath = path.join(uploadsDir, `resume-${profile._id}.pdf`);
  await fs.writeFile(outputPath, bytes);

  profile.pdfPath = outputPath;
  await profile.save();

  res.download(outputPath, `${profile.fullName.replace(/\s+/g, '-')}-resume.pdf`);
});

module.exports = {
  createProfile,
  listProfiles,
  exportResumePdf,
};
