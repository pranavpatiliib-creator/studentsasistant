const fs = require('fs/promises');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

const ensureOutputDir = async () => {
  const outDir = path.join(__dirname, '..', '..', 'uploads');
  await fs.mkdir(outDir, { recursive: true });
  return outDir;
};

const mergePdfFiles = async (filePaths, outputName) => {
  const outputDir = await ensureOutputDir();
  const mergedPdf = await PDFDocument.create();

  for (const filePath of filePaths) {
    const pdfBytes = await fs.readFile(filePath);
    const sourcePdf = await PDFDocument.load(pdfBytes);
    const pages = await mergedPdf.copyPages(sourcePdf, sourcePdf.getPageIndices());
    pages.forEach((page) => mergedPdf.addPage(page));
  }

  const mergedBytes = await mergedPdf.save();
  const outputPath = path.join(outputDir, outputName);
  await fs.writeFile(outputPath, mergedBytes);
  return outputPath;
};

const splitPdfFile = async (filePath, ranges = [{ start: 1, end: 1 }]) => {
  const outputDir = await ensureOutputDir();
  const sourceBytes = await fs.readFile(filePath);
  const sourcePdf = await PDFDocument.load(sourceBytes);
  const outputs = [];

  for (const [index, range] of ranges.entries()) {
    const outPdf = await PDFDocument.create();
    const start = Math.max(1, range.start);
    const end = Math.min(sourcePdf.getPageCount(), range.end);
    const pageIndices = [];

    for (let i = start - 1; i <= end - 1; i += 1) {
      pageIndices.push(i);
    }

    const pages = await outPdf.copyPages(sourcePdf, pageIndices);
    pages.forEach((page) => outPdf.addPage(page));

    const bytes = await outPdf.save();
    const outputPath = path.join(outputDir, `split-${Date.now()}-${index + 1}.pdf`);
    await fs.writeFile(outputPath, bytes);
    outputs.push(outputPath);
  }

  return outputs;
};

const imageToPdf = async (imagePath, outputName) => {
  const outputDir = await ensureOutputDir();
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  const imageBytes = await fs.readFile(imagePath);
  const ext = path.extname(imagePath).toLowerCase();
  const image = ext === '.png' ? await pdfDoc.embedPng(imageBytes) : await pdfDoc.embedJpg(imageBytes);
  const scaled = image.scale(0.5);
  page.drawImage(image, { x: 40, y: page.getHeight() - scaled.height - 40, width: scaled.width, height: scaled.height });
  const bytes = await pdfDoc.save();
  const outputPath = path.join(outputDir, outputName);
  await fs.writeFile(outputPath, bytes);
  return outputPath;
};

const placeholderTransform = async (inputPath, suffix) => {
  const outputDir = await ensureOutputDir();
  const outputPath = path.join(outputDir, `${path.parse(inputPath).name}-${suffix}.pdf`);
  await fs.copyFile(inputPath, outputPath);
  return outputPath;
};

module.exports = {
  mergePdfFiles,
  splitPdfFile,
  imageToPdf,
  compressPdf: (filePath) => placeholderTransform(filePath, 'compressed'),
  lockPdf: (filePath) => placeholderTransform(filePath, 'locked'),
  unlockPdf: (filePath) => placeholderTransform(filePath, 'unlocked'),
};
