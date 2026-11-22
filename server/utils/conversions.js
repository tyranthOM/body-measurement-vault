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

export function formatDisplayValue(value, decimals = 2) {
  if (value === null || value === undefined || isNaN(value)) {
    return '0.00';
  }
  return Number(value).toFixed(decimals);
}
