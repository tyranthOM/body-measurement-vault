import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONVERSION_CONSTANTS,
  toCanonicalCm,
  fromCanonicalCm,
  feetInchesToCm,
  cmToFeetInches,
  formatDisplayValue
} from '../utils/conversions.js';
import { validateMeasurementValue } from '../config/measurements.js';

test('Unit Conversion Constants Verification', () => {
  assert.equal(CONVERSION_CONSTANTS.CM_PER_INCH, 2.54);
  assert.equal(CONVERSION_CONSTANTS.CM_PER_FOOT, 30.48);
  assert.equal(CONVERSION_CONSTANTS.CM_PER_METER, 100.0);
});

test('Bidirectional Accurate Conversions (Inches to CM and back)', () => {
  // 30 inches should be exactly 76.2 cm
  const inchesInput = 30;
  const canonicalCm = toCanonicalCm(inchesInput, 'in');
  assert.equal(canonicalCm, 76.2);

  // Converted back to inches
  const inchesBack = fromCanonicalCm(canonicalCm, 'in');
  assert.equal(inchesBack, 30);

  // Format display
  assert.equal(formatDisplayValue(canonicalCm), '76.20');
  assert.equal(formatDisplayValue(inchesBack), '30.00');
});

test('Compound Height Conversion: 5 ft 9 in = 175.26 cm', () => {
  const cm = feetInchesToCm(5, 9);
  // (5 * 30.48) + (9 * 2.54) = 152.4 + 22.86 = 175.26
  assert.equal(cm, 175.26);

  const compound = cmToFeetInches(cm);
  assert.equal(compound.feet, 5);
  assert.equal(compound.inches, 9);
  assert.equal(compound.formatted, '5 ft 9 in');
});

test('Decimal precision preservation across conversions', () => {
  const preciseCm = 83.4567;
  const inVal = fromCanonicalCm(preciseCm, 'in');
  const restoredCm = toCanonicalCm(inVal, 'in');
  assert.ok(Math.abs(restoredCm - preciseCm) < 0.000001);
});

test('Validation of realistic measurement bounds', () => {
  // Realistic waist: 76.2 cm (30 in) is valid
  const validWaist = validateMeasurementValue('waist_circumference', 76.2);
  assert.equal(validWaist.valid, true);

  // Unrealistic waist: 10 cm is rejected
  const tinyWaist = validateMeasurementValue('waist_circumference', 10);
  assert.equal(tinyWaist.valid, false);

  // Negative value is rejected
  const negVal = validateMeasurementValue('chest_circumference', -5);
  assert.equal(negVal.valid, false);
});
