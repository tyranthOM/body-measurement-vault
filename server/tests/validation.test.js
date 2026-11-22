import test from 'node:test';
import assert from 'node:assert/strict';
import { validateMeasurementValue, VALID_MEASUREMENT_IDS } from '../config/measurements.js';
import { toCanonicalCm, fromCanonicalCm, feetInchesToCm, cmToFeetInches } from '../utils/conversions.js';

test('Security & Data Validation: Measurement Registry Integrity', () => {
  assert.ok(VALID_MEASUREMENT_IDS.has('chest_circumference'));
  assert.ok(VALID_MEASUREMENT_IDS.has('waist_circumference'));
  assert.ok(VALID_MEASUREMENT_IDS.has('shoulder_width'));
  assert.ok(VALID_MEASUREMENT_IDS.has('inseam_length'));
  assert.ok(VALID_MEASUREMENT_IDS.has('height'));
});

test('Security & Data Validation: Reject Out-of-bounds or Malicious Inputs', () => {
  // Negative chest
  assert.equal(validateMeasurementValue('chest_circumference', -10).valid, false);

  // Excessive zero value
  assert.equal(validateMeasurementValue('chest_circumference', 0).valid, false);

  // Unrealistic height (350 cm)
  assert.equal(validateMeasurementValue('height', 350).valid, false);

  // Realistic height (178 cm)
  assert.equal(validateMeasurementValue('height', 178).valid, true);

  // Custom measurement limits
  assert.equal(validateMeasurementValue('custom', 450, true).valid, false);
  assert.equal(validateMeasurementValue('custom', 25, true).valid, true);
});

test('Conversion Precision: Round-trip Inches -> CM -> Inches', () => {
  const originalInches = 34.5;
  const canonicalCm = toCanonicalCm(originalInches, 'in');
  const restoredInches = fromCanonicalCm(canonicalCm, 'in');
  assert.equal(restoredInches, originalInches);
});

test('Height compound conversion: 6 ft 2 in', () => {
  // (6 * 30.48) + (2 * 2.54) = 182.88 + 5.08 = 187.96 cm
  const canonicalCm = feetInchesToCm(6, 2);
  assert.equal(canonicalCm, 187.96);

  const restored = cmToFeetInches(canonicalCm);
  assert.equal(restored.feet, 6);
  assert.equal(restored.inches, 2);
});
