const path = require('path');

const asyncHandler = require('../utils/asyncHandler');
const DocumentJob = require('../models/DocumentJob');
const converters = require('../services/converters/fileConverters');
const pdfService = require('../services/pdf/pdfService');

const resolveAbsolute = (file) => path.isAbsolute(file.path) ? file.path : path.join(process.cwd(), file.path);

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

module.exports = {
  processDocumentTool,
  getDocumentJob,
};
