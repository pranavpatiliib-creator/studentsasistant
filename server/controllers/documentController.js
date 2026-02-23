const fs = require('fs');
const path = require('path');

const asyncHandler = require('../utils/asyncHandler');
const DocumentJob = require('../models/DocumentJob');
const converters = require('../services/converters/fileConverters');
const pdfService = require('../services/pdf/pdfService');

const resolveAbsolute = (file) => path.isAbsolute(file.path) ? file.path : path.join(process.cwd(), file.path);
const getExtension = (fileName = '') => path.extname(fileName).toLowerCase();

const toolRules = {
  'word-to-pdf': { minFiles: 1, maxFiles: 1, extensions: ['.docx'], message: 'Word to PDF accepts only .docx files.' },
  'pdf-to-word': { minFiles: 1, maxFiles: 1, extensions: ['.pdf'], message: 'PDF to Word accepts only .pdf files.' },
  'excel-to-pdf': { minFiles: 1, maxFiles: 1, extensions: ['.xls', '.xlsx'], message: 'Excel to PDF accepts only .xls or .xlsx files.' },
  'ppt-to-pdf': { minFiles: 1, maxFiles: 1, extensions: ['.ppt'], message: 'PPT to PDF accepts only .ppt files.' },
  'image-to-pdf': { minFiles: 1, maxFiles: 1, extensions: ['.png', '.jpg', '.jpeg'], message: 'Image to PDF accepts .png, .jpg, or .jpeg files.' },
  compress: { minFiles: 1, maxFiles: 1, extensions: ['.pdf'], message: 'PDF compressor accepts only .pdf files.' },
  merge: { minFiles: 2, maxFiles: 10, extensions: ['.pdf'], message: 'Merge PDF accepts two or more .pdf files.' },
  split: { minFiles: 1, maxFiles: 1, extensions: ['.pdf'], message: 'Split PDF accepts only .pdf files.' },
  lock: { minFiles: 1, maxFiles: 1, extensions: ['.pdf'], message: 'Lock PDF accepts only .pdf files.' },
  unlock: { minFiles: 1, maxFiles: 1, extensions: ['.pdf'], message: 'Unlock PDF accepts only .pdf files.' },
};

const parseOutputPaths = (outputFileValue) =>
  String(outputFileValue || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const getDownloadItems = (jobId, output) => {
  const outputPaths = Array.isArray(output) ? output : [output];
  return outputPaths.map((outputPath, index) => ({
    index,
    fileName: path.basename(outputPath),
    url: `/documents/jobs/${jobId}/download?index=${index}`,
  }));
};

const validateFilesForTool = (tool, files) => {
  const rule = toolRules[tool];

  if (!rule) {
    throw new Error(`Unsupported tool: ${tool}`);
  }

  if (files.length < rule.minFiles || files.length > rule.maxFiles) {
    throw new Error(rule.message);
  }

  const allValid = files.every((file) => rule.extensions.includes(getExtension(file.originalname || file.filename || '')));
  if (!allValid) {
    throw new Error(rule.message);
  }
};

const runTool = async (tool, files, body) => {
  const first = files[0];

  switch (tool) {
    case 'word-to-pdf':
      return converters.wordToPdf(resolveAbsolute(first));
    case 'pdf-to-word':
      return converters.pdfToWord(resolveAbsolute(first));
    case 'excel-to-pdf':
      return converters.excelToPdf(resolveAbsolute(first));
    case 'ppt-to-pdf':
      return converters.pptToPdf(resolveAbsolute(first));
    case 'image-to-pdf':
      return pdfService.imageToPdf(resolveAbsolute(first), `image-${Date.now()}.pdf`);
    case 'compress':
      return pdfService.compressPdf(resolveAbsolute(first));
    case 'merge':
      return pdfService.mergePdfFiles(files.map((f) => resolveAbsolute(f)), `merge-${Date.now()}.pdf`);
    case 'split': {
      const ranges = Array.isArray(body.ranges) ? body.ranges : [{ start: 1, end: 1 }];
      return pdfService.splitPdfFile(resolveAbsolute(first), ranges);
    }
    case 'lock':
      return pdfService.lockPdf(resolveAbsolute(first));
    case 'unlock':
      return pdfService.unlockPdf(resolveAbsolute(first));
    default:
      throw new Error(`Unsupported tool: ${tool}`);
  }
};

const processDocumentTool = asyncHandler(async (req, res) => {
  const tool = req.params.tool;
  const files = req.files && req.files.length ? req.files : req.file ? [req.file] : [];

  if (!files.length) {
    res.status(400);
    throw new Error('At least one file is required');
  }

  validateFilesForTool(tool, files);

  const job = await DocumentJob.create({
    tool,
    inputFiles: files.map((f) => f.path),
    status: 'processing',
  });

  try {
    const output = await runTool(tool, files, req.body);
    job.outputFile = Array.isArray(output) ? output.join(',') : output;
    job.status = 'completed';
    await job.save();

    res.json({
      message: 'Tool processed successfully',
      job,
      output,
      downloads: getDownloadItems(job._id, output),
    });
  } catch (error) {
    job.status = 'failed';
    job.error = error.message;
    await job.save();
    throw error;
  }
});

const getDocumentJob = asyncHandler(async (req, res) => {
  const job = await DocumentJob.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error('Document job not found');
  }
  res.json(job);
});

const downloadDocumentOutput = asyncHandler(async (req, res) => {
  const job = await DocumentJob.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error('Document job not found');
  }

  const outputs = parseOutputPaths(job.outputFile);
  if (!outputs.length) {
    res.status(404);
    throw new Error('No output file available for this job');
  }

  const parsedIndex = Number.parseInt(req.query.index, 10);
  const index = Number.isNaN(parsedIndex) ? 0 : parsedIndex;

  if (index < 0 || index >= outputs.length) {
    res.status(400);
    throw new Error('Invalid output index');
  }

  const outputPath = outputs[index];
  if (!fs.existsSync(outputPath)) {
    res.status(404);
    throw new Error('Output file not found on server');
  }

  return res.download(outputPath, path.basename(outputPath));
});

module.exports = {
  processDocumentTool,
  getDocumentJob,
  downloadDocumentOutput,
};
