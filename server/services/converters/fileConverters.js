const fs = require('fs/promises');
const path = require('path');

const convertFile = async (inputPath, targetFormat) => {
  const outputPath = path.join(path.dirname(inputPath), `${path.parse(inputPath).name}.${targetFormat}`);
  await fs.copyFile(inputPath, outputPath);
  return outputPath;
};

module.exports = {
  wordToPdf: (inputPath) => convertFile(inputPath, 'pdf'),
  pdfToWord: (inputPath) => convertFile(inputPath, 'docx'),
  excelToPdf: (inputPath) => convertFile(inputPath, 'pdf'),
  pptToPdf: (inputPath) => convertFile(inputPath, 'pdf'),
};
