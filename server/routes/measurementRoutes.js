import express from 'express';
import { Measurement } from '../models/Measurement.js';
import { User } from '../models/User.js';
import { ensureAuthenticated } from '../middleware/auth.js';
import { validateMeasurementValue, VALID_MEASUREMENT_IDS } from '../config/measurements.js';
import { toCanonicalCm, fromCanonicalCm, formatDisplayValue } from '../utils/conversions.js';

const router = express.Router();

// All measurement routes require an authenticated user
router.use(ensureAuthenticated);

// @route   GET /api/measurements
// @desc    Get all measurements owned by the logged-in user
router.get('/', async (req, res, next) => {
  try {
    const measurements = await Measurement.find({ user: req.user._id }).sort({ updatedAt: -1 });
    return res.json({ success: true, count: measurements.length, data: measurements });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/measurements
// @desc    Create or update a measurement for the logged-in user
router.post('/', async (req, res, next) => {
  try {
    const { measurementType, customLabel, value, unit = 'cm', notes = '' } = req.body;

    if (!measurementType) {
      return res.status(400).json({ success: false, message: 'measurementType is required' });
    }

    if (value === undefined || value === null || isNaN(value)) {
      return res.status(400).json({ success: false, message: 'A numeric measurement value is required' });
    }

    const isCustom = measurementType === 'custom';
    if (isCustom && (!customLabel || !customLabel.trim())) {
      return res.status(400).json({ success: false, message: 'customLabel is required for custom measurements' });
    }

    // Convert input value into canonical cm
    let canonicalCm;
    try {
      canonicalCm = toCanonicalCm(Number(value), unit);
    } catch (conversionErr) {
      return res.status(400).json({ success: false, message: conversionErr.message });
    }

    // Validate realistic bounds
    const validation = validateMeasurementValue(measurementType, canonicalCm, isCustom);
    if (!validation.valid) {
      return res.status(400).json({ success: false, message: validation.message });
    }

    // Upsert logic: If standard, find by user + measurementType; if custom, by user + customLabel
    const query = {
      user: req.user._id,
      ...(isCustom ? { customLabel: customLabel.trim() } : { measurementType })
    };

    const updateData = {
      measurementType,
      customLabel: isCustom ? customLabel.trim() : null,
      valueInCm: canonicalCm,
      enteredUnit: unit,
      notes: notes ? notes.trim() : ''
    };

    const measurement = await Measurement.findOneAndUpdate(query, updateData, {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true
    });

    return res.status(200).json({
      success: true,
      message: 'Measurement saved successfully',
      data: measurement
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/measurements/:id
// @desc    Delete a measurement strictly owned by the logged-in user
router.delete('/:id', async (req, res, next) => {
  try {
    const measurement = await Measurement.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!measurement) {
      return res.status(404).json({
        success: false,
        message: 'Measurement not found or you are not authorized to delete it'
      });
    }

    return res.json({ success: true, message: 'Measurement deleted successfully' });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/measurements/export
// @desc    Export measurements as CSV or JSON
router.get('/export', async (req, res, next) => {
  try {
    const format = req.query.format === 'csv' ? 'csv' : 'json';
    const measurements = await Measurement.find({ user: req.user._id }).sort({ measurementType: 1 });

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename="body_measurements.json"');
      return res.send(JSON.stringify(measurements, null, 2));
    }

    // CSV format
    const targetUnit = req.user.preferredUnit || 'cm';
    const csvHeader = 'Measurement,Custom Label,Canonical Value (cm),Display Value,Display Unit,Notes,Updated At\n';
    const csvRows = measurements.map((m) => {
      const displayVal = formatDisplayValue(fromCanonicalCm(m.valueInCm, targetUnit));
      const cleanNotes = (m.notes || '').replace(/"/g, '""');
      return `"${m.measurementType}","${m.customLabel || ''}","${m.valueInCm}","${displayVal}","${targetUnit}","${cleanNotes}","${m.updatedAt.toISOString()}"`;
    });

    const csvContent = csvHeader + csvRows.join('\n');
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="body_measurements.csv"');
    return res.send(csvContent);
  } catch (error) {
    next(error);
  }
});

export default router;
