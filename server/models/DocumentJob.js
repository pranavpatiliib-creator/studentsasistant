const mongoose = require('mongoose');

const documentJobSchema = new mongoose.Schema(
  {
    tool: {
      type: String,
      enum: [
        'word-to-pdf',
        'pdf-to-word',
        'excel-to-pdf',
        'ppt-to-pdf',
        'image-to-pdf',
        'compress',
        'merge',
        'split',
        'lock',
        'unlock',
      ],
      required: true,
    },
    inputFiles: [{ type: String, required: true }],
    outputFile: { type: String },
    status: { type: String, enum: ['queued', 'processing', 'completed', 'failed'], default: 'queued' },
    error: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DocumentJob', documentJobSchema);
