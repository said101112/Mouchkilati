import mongoose from 'mongoose';

const adminAssignmentSchema = new mongoose.Schema({
  adminId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  commune: {
    type: String,
    required: true
  },
  region: {
    type: String,
    required: true
  },
  assignedCategories: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  }],
  maxReports: {
    type: Number,
    default: 100,
    min: 1
  },
  currentReports: {
    type: Number,
    default: 0,
    min: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Indexes
adminAssignmentSchema.index({ adminId: 1 }, { unique: true });
adminAssignmentSchema.index({ commune: 1 });
adminAssignmentSchema.index({ region: 1 });
adminAssignmentSchema.index({ isActive: 1 });

// Méthode pour vérifier si l'admin peut prendre plus de signalements
adminAssignmentSchema.methods.canAcceptMoreReports = function() {
  return this.currentReports < this.maxReports;
};

// Méthode pour incrémenter le compteur de signalements
adminAssignmentSchema.methods.incrementReports = function() {
  if (this.canAcceptMoreReports()) {
    this.currentReports += 1;
    return this.save();
  }
  throw new Error('Charge de travail maximale atteinte');
};

// Méthode pour décrémenter le compteur de signalements
adminAssignmentSchema.methods.decrementReports = function() {
  if (this.currentReports > 0) {
    this.currentReports -= 1;
    return this.save();
  }
};

export default mongoose.model('AdminAssignment', adminAssignmentSchema);