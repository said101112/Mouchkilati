import mongoose from 'mongoose';

const moderationActionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    enum: ['suspension', 'activation', 'deletion', 'warning'],
    required: true
  },
  reason: {
    type: String,
    required: true,
    maxlength: 500
  },
  duration: {
    type: Number, // en jours
    default: null
  },
  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  details: {
    reportsCount: { type: Number, default: 0 },
    rejectedReports: { type: Number, default: 0 },
    lastReport: { type: mongoose.Schema.Types.ObjectId, ref: 'Report' },
    previousWarnings: { type: Number, default: 0 }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  notes: {
    type: String,
    default: '',
    maxlength: 1000
  }
}, {
  timestamps: true
});

// Indexes
moderationActionSchema.index({ userId: 1, performedAt: -1 });
moderationActionSchema.index({ performedBy: 1 });
moderationActionSchema.index({ isActive: 1 });
moderationActionSchema.index({ action: 1 });

export default mongoose.model('ModerationAction', moderationActionSchema);