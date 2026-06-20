const mongoose = require('mongoose');

const reportSnapshotSchema = new mongoose.Schema(
  {
    reportType: {
      type: String,
      required: true,
      enum: ['sales', 'customer-success', 'leadership'],
    },

    metrics: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    syncedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model('ReportSnapshot', reportSnapshotSchema);
