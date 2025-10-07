import mongoose from 'mongoose';

const statisticsSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: [
      'daily_reports',
      'admin_performance', 
      'category_stats',
      'user_engagement',
      'regional_stats'
    ],
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  data: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  commune: {
    type: String,
    default: null
  },
  region: {
    type: String,
    default: null
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    default: null
  },
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', 'yearly'],
    default: 'daily'
  }
}, {
  timestamps: true
});

// Indexes
statisticsSchema.index({ type: 1, date: -1 });
statisticsSchema.index({ commune: 1, date: -1 });
statisticsSchema.index({ region: 1, date: -1 });
statisticsSchema.index({ category: 1, date: -1 });
statisticsSchema.index({ period: 1 });

export default mongoose.model('Statistics', statisticsSchema);