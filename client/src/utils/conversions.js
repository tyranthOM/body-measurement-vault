/**
 * Exact unit conversion constants as specified:
 * 1 inch = 2.54 cm
 * 1 foot = 30.48 cm
 * 1 metre = 100 cm
 */
export const CONVERSION_CONSTANTS = {
  CM_PER_INCH: 2.54,
  CM_PER_FOOT: 30.48,
  CM_PER_METER: 100.0,
  INCHES_PER_FOOT: 12.0
};

/**
 * Converts a measurement value from a specified unit to canonical centimetres (cm).
 * Preserves full numerical precision.
 * 
 * @param {number} value - The input measurement value
 * @param {string} unit - 'cm' | 'in' | 'm' | 'ft'
 * @returns {number} Value in canonical centimetres (cm)
 */
export function toCanonicalCm(value, unit) {
  if (value === null || value === undefined || isNaN(value)) {
    throw new Error('Invalid measurement value provided for conversion');
  }

  const num = Number(value);
  if (num < 0) {
    throw new Error('Measurement value cannot be negative');
  }

  switch (unit) {
    case 'cm':
      return num;
    case 'in':
      return num * CONVERSION_CONSTANTS.CM_PER_INCH;
    case 'm':
      return num * CONVERSION_CONSTANTS.CM_PER_METER;
    case 'ft':
      return num * CONVERSION_CONSTANTS.CM_PER_FOOT;
    default:
      throw new Error(`Unsupported measurement unit: ${unit}`);
  }
}

/**
 * Converts a canonical centimetre (cm) value into a target display unit.
 * Does not pre-round the raw value so that full precision is retained.
 * 
 * @param {number} cmValue - The canonical value in cm
 * @param {string} targetUnit - 'cm' | 'in' | 'm' | 'ft'
 * @returns {number} Value in target unit
 */
export function fromCanonicalCm(cmValue, targetUnit) {
  if (cmValue === null || cmValue === undefined || isNaN(cmValue)) {
    throw new Error('Invalid canonical cm value provided for conversion');
  }

  const num = Number(cmValue);
  if (num < 0) {
    throw new Error('Canonical cm value cannot be negative');
  }

  switch (targetUnit) {
    case 'cm':
      return num;
    case 'in':
      return num / CONVERSION_CONSTANTS.CM_PER_INCH;
    case 'm':
      return num / CONVERSION_CONSTANTS.CM_PER_METER;
    case 'ft':
      return num / CONVERSION_CONSTANTS.CM_PER_FOOT;
    default:
      throw new Error(`Unsupported target unit: ${targetUnit}`);
  }
}

/**
 * Converts feet and inches compound height to canonical centimetres.
 * Example: 5 ft 9 in -> (5 * 30.48) + (9 * 2.54) = 152.4 + 22.86 = 175.26 cm
 * 
 * @param {number} feet 
 * @param {number} inches 
 * @returns {number} canonical value in cm
 */
export function feetInchesToCm(feet, inches = 0) {
  const ft = Number(feet) || 0;
  const inc = Number(inches) || 0;

  if (ft < 0 || inc < 0) {
    throw new Error('Feet and inches must be non-negative');
  }
  if (inc >= 12) {
    throw new Error('Inches in compound feet-inch input must be less than 12');
  }

  return (ft * CONVERSION_CONSTANTS.CM_PER_FOOT) + (inc * CONVERSION_CONSTANTS.CM_PER_INCH);
}

/**
 * Converts canonical cm value into compound feet and inches representation.
 * 
 * @param {number} cmValue 
 * @returns {{ feet: number, inches: number, formatted: string }}
 */
export function cmToFeetInches(cmValue) {
  if (cmValue === null || cmValue === undefined || isNaN(cmValue) || cmValue < 0) {
    throw new Error('Invalid canonical cm value for feet/inches conversion');
  }

  const totalInches = cmValue / CONVERSION_CONSTANTS.CM_PER_INCH;
  const feet = Math.floor(totalInches / 12);
  const inches = Number((totalInches % 12).toFixed(2));

  return {
    feet,
    inches,
    formatted: `${feet} ft ${inches} in`
  };
}

/**
 * Formats a measurement value to 2 decimal places for UI presentation without
 * modifying or corrupting the underlying canonical precision.
 * 
 * @param {number} value 
 * @param {number} decimals - Default is 2
 * @returns {string} Formatted string
 */
export function formatDisplayValue(value, decimals = 2) {
  if (value === null || value === undefined || isNaN(value)) {
    return '0.00';
  }
  return Number(value).toFixed(decimals);
}
