import mongoose from 'mongoose';

const measurementSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    // Standard measurement identifier (e.g., 'waist_circumference') or 'custom'
    measurementType: {
      type: String,
      required: true,
      trim: true
    },
    // For custom measurements, a custom user-defined label
    customLabel: {
      type: String,
      trim: true,
      default: null
    },
    // Always canonically stored in centimetres (cm)
    valueInCm: {
      type: Number,
      required: true,
      min: 0.1
    },
    // The unit in which the user entered or originally saved this measurement
    enteredUnit: {
      type: String,
      enum: ['cm', 'in', 'm', 'ft'],
      default: 'cm'
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

// Compound unique index for standard measurements per user.
// Uses partial filter expression so that multiple custom measurements with null customLabel can still exist if needed,
// but for standard measurements (customLabel is null or not set), only one record per measurementType per user.
measurementSchema.index(
  { user: 1, measurementType: 1 },
  { 
    unique: true, 
    partialFilterExpression: { customLabel: { $eq: null } }
  }
);

// Index for custom measurements to enforce uniqueness if the customLabel is specified
measurementSchema.index(
  { user: 1, customLabel: 1 },
  { 
    unique: true, 
    partialFilterExpression: { customLabel: { $type: 'string' } }
  }
);

export const Measurement = mongoose.model('Measurement', measurementSchema);
