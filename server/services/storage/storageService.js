const fs = require('fs/promises');
const path = require('path');

const saveBuffer = async (buffer, fileName) => {
  const dir = path.join(__dirname, '..', '..', 'uploads');
  await fs.mkdir(dir, { recursive: true });
  const outputPath = path.join(dir, fileName);
  await fs.writeFile(outputPath, buffer);
  return outputPath;
};

module.exports = {
  saveBuffer,
};
