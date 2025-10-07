import mongoose from 'mongoose';

const photoSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    required: true
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

const statusHistorySchema = new mongoose.Schema({
  status: {
    type: String,
    required: true
  },
  changedAt: {
    type: Date,
    default: Date.now
  },
  changedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  comment: {
    type: String,
    default: ''
  }
});

const adminCommentSchema = new mongoose.Schema({
  comment: {
    type: String,
    required: true
  },
  commentedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  commentedAt: {
    type: Date,
    default: Date.now
  },
  internal: {
    type: Boolean,
    default: false
  }
});

const reportSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  photos: [photoSchema],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
      validate: {
        validator: function(v) {
          return v.length === 2 && 
                 v[0] >= -180 && v[0] <= 180 && 
                 v[1] >= -90 && v[1] <= 90;
        },
        message: 'Coordonnées GPS invalides'
      }
    },
    address: {
      type: String,
      required: true
    },
    commune: {
      type: String,
      required: true
    },
    region: {
      type: String,
      required: true
    }
  },
  status: {
    type: String,
    enum: ['pending', 'in_progress', 'resolved', 'rejected', 'closed'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  adminComments: [adminCommentSchema],
  statusHistory: [statusHistorySchema],
  resolutionDate: {
    type: Date,
    default: null
  },
  citizenRating: {
    type: Number,
    min: 1,
    max: 5,
    default: null
  },
  citizenFeedback: {
    type: String,
    default: ''
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  isAnonymous: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes géospatiaux et autres
reportSchema.index({ 'location.coordinates': '2dsphere' });
reportSchema.index({ createdBy: 1 });
reportSchema.index({ assignedTo: 1 });
reportSchema.index({ category: 1 });
reportSchema.index({ status: 1 });
reportSchema.index({ priority: 1 });
reportSchema.index({ commune: 1 });
reportSchema.index({ createdAt: -1 });
reportSchema.index({ 'statusHistory.changedAt': -1 });

// Middleware pour mettre à jour l'historique des statuts
reportSchema.pre('save', function(next) {
  if (this.isModified('status')) {
    this.statusHistory.push({
      status: this.status,
      changedBy: this.assignedTo || this.createdBy
    });
  }
  next();
});

export default mongoose.model('Report', reportSchema);