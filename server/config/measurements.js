/**
 * Centralized registry of all supported measurements for backend validation and schema enforcement.
 */
export const MEASUREMENT_REGISTRY = [
  { id: 'neck_circumference', name: 'Neck Circumference', category: 'upper_body', type: 'circumference', minCm: 25, maxCm: 65 },
  { id: 'shoulder_width', name: 'Shoulder Width', category: 'upper_body', type: 'width', minCm: 30, maxCm: 75 },
  { id: 'chest_circumference', name: 'Chest Circumference', category: 'upper_body', type: 'circumference', minCm: 50, maxCm: 180 },
  { id: 'torso_length', name: 'Torso Length', category: 'upper_body', type: 'length', minCm: 35, maxCm: 90 },
  { id: 'sleeve_length', name: 'Sleeve Length', category: 'upper_body', type: 'length', minCm: 40, maxCm: 105 },
  { id: 'upper_arm_length', name: 'Upper Arm Length', category: 'upper_body', type: 'length', minCm: 20, maxCm: 60 },
  { id: 'forearm_length', name: 'Forearm Length', category: 'upper_body', type: 'length', minCm: 15, maxCm: 50 },
  { id: 'bicep_circumference', name: 'Bicep Circumference', category: 'upper_body', type: 'circumference', minCm: 18, maxCm: 65 },
  { id: 'forearm_circumference', name: 'Forearm Circumference', category: 'upper_body', type: 'circumference', minCm: 15, maxCm: 50 },
  { id: 'wrist_circumference', name: 'Wrist Circumference', category: 'upper_body', type: 'circumference', minCm: 10, maxCm: 30 },
  { id: 'waist_circumference', name: 'Waist Circumference', category: 'lower_body', type: 'circumference', minCm: 45, maxCm: 180 },
  { id: 'hip_circumference', name: 'Hip Circumference', category: 'lower_body', type: 'circumference', minCm: 50, maxCm: 190 },
  { id: 'inseam_length', name: 'Inseam Length', category: 'lower_body', type: 'length', minCm: 45, maxCm: 120 },
  { id: 'outseam_length', name: 'Outseam Length', category: 'lower_body', type: 'length', minCm: 60, maxCm: 140 },
  { id: 'thigh_circumference', name: 'Thigh Circumference', category: 'lower_body', type: 'circumference', minCm: 30, maxCm: 100 },
  { id: 'calf_circumference', name: 'Calf Circumference', category: 'lower_body', type: 'circumference', minCm: 20, maxCm: 70 },
  { id: 'ankle_circumference', name: 'Ankle Circumference', category: 'lower_body', type: 'circumference', minCm: 14, maxCm: 45 },
  { id: 'height', name: 'Height', category: 'general', type: 'length', minCm: 80, maxCm: 250 }
];

export const VALID_MEASUREMENT_IDS = new Set(MEASUREMENT_REGISTRY.map(m => m.id));

export function getMeasurementDefinition(id) {
  return MEASUREMENT_REGISTRY.find(m => m.id === id);
}

export function validateMeasurementValue(id, valueInCm, isCustom = false) {
  if (valueInCm === null || valueInCm === undefined || isNaN(valueInCm)) {
    return { valid: false, message: 'Measurement value must be a valid number' };
  }

  const num = Number(valueInCm);
  if (num <= 0) {
    return { valid: false, message: 'Measurement value must be greater than zero' };
  }

  if (isCustom) {
    if (num > 300) {
      return { valid: false, message: 'Custom measurement value cannot exceed 300 cm' };
    }
    return { valid: true };
  }

  const def = getMeasurementDefinition(id);
  if (!def) {
    return { valid: false, message: `Unknown standard measurement type: ${id}` };
  }

  if (num < def.minCm || num > def.maxCm) {
    return {
      valid: false,
      message: `${def.name} must be between ${def.minCm} cm and ${def.maxCm} cm`
    };
  }

  return { valid: true };
}
