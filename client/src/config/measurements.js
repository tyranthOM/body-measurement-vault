/**
 * Centralized registry of all supported measurements.
 * Shared across frontend and backend for schema validation, UI rendering,
 * and body-diagram mapping.
 */
export const MEASUREMENT_REGISTRY = [
  // Upper body
  {
    id: 'neck_circumference',
    name: 'Neck Circumference',
    category: 'upper_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'neck',
    description: 'Circumference around the base of the neck where a shirt collar sits.',
    instructions: 'Wrap the tape measure around the lower part of your neck, just below your Adam\'s apple. Keep one finger between the tape and neck for comfort.',
    minCm: 25,
    maxCm: 65,
    isFitness: false
  },
  {
    id: 'shoulder_width',
    name: 'Shoulder Width',
    category: 'upper_body',
    type: 'width',
    views: ['front', 'back'],
    bodyRegion: 'shoulders',
    description: 'Distance between the tips of the shoulders across the upper back.',
    instructions: 'Stand straight with relaxed shoulders. Measure from the prominent bone at the tip of one shoulder straight across the curve of your back to the opposite shoulder tip.',
    minCm: 30,
    maxCm: 75,
    isFitness: false
  },
  {
    id: 'chest_circumference',
    name: 'Chest Circumference',
    category: 'upper_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'chest',
    description: 'Circumference of the widest part of your chest or bust.',
    instructions: 'Stand naturally and breathe out gently. Wrap the measuring tape around the fullest part of your chest, keeping it level and straight under your armpits.',
    minCm: 50,
    maxCm: 180,
    isFitness: true
  },
  {
    id: 'torso_length',
    name: 'Torso Length',
    category: 'upper_body',
    type: 'length',
    views: ['front', 'back'],
    bodyRegion: 'torso',
    description: 'Vertical distance from the base of the neck down to the natural waistline.',
    instructions: 'Locate the prominent vertebra at the back base of your neck (C7) and measure straight down along your spine to your natural waistline level.',
    minCm: 35,
    maxCm: 90,
    isFitness: false
  },
  {
    id: 'sleeve_length',
    name: 'Sleeve Length',
    category: 'upper_body',
    type: 'length',
    views: ['front', 'back'],
    bodyRegion: 'arms',
    description: 'Full sleeve length measured from shoulder point to the wrist bone.',
    instructions: 'Bend your elbow slightly. Measure from the tip of your shoulder, over the outer edge of your elbow, down to your prominent wrist bone.',
    minCm: 40,
    maxCm: 105,
    isFitness: false
  },
  {
    id: 'upper_arm_length',
    name: 'Upper Arm Length',
    category: 'upper_body',
    type: 'length',
    views: ['front', 'back'],
    bodyRegion: 'bicep',
    description: 'Length from shoulder edge to the point of the elbow.',
    instructions: 'With your arm hanging naturally, measure along the outer arm from the tip of the shoulder to the elbow joint.',
    minCm: 20,
    maxCm: 60,
    isFitness: false
  },
  {
    id: 'forearm_length',
    name: 'Forearm Length',
    category: 'upper_body',
    type: 'length',
    views: ['front', 'back'],
    bodyRegion: 'forearm',
    description: 'Distance from the elbow joint to the wrist bone.',
    instructions: 'Measure from the bony tip of your elbow straight along the outside edge of your forearm down to the wrist bone.',
    minCm: 15,
    maxCm: 50,
    isFitness: false
  },
  {
    id: 'bicep_circumference',
    name: 'Bicep Circumference',
    category: 'upper_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'bicep',
    description: 'Circumference around the thickest part of the upper arm.',
    instructions: 'Flex your arm slightly or keep relaxed depending on your goal. Wrap the measuring tape around the thickest mid-portion of your bicep.',
    minCm: 18,
    maxCm: 65,
    isFitness: true
  },
  {
    id: 'forearm_circumference',
    name: 'Forearm Circumference',
    category: 'upper_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'forearm',
    description: 'Circumference around the thickest part of the forearm below the elbow.',
    instructions: 'Wrap the tape around the widest section of your forearm, approximately 2 inches below your elbow crease.',
    minCm: 15,
    maxCm: 50,
    isFitness: true
  },
  {
    id: 'wrist_circumference',
    name: 'Wrist Circumference',
    category: 'upper_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'wrist',
    description: 'Circumference around the wrist joint above the bone.',
    instructions: 'Wrap the tape snugly around your wrist just above the prominent wrist bone towards the elbow.',
    minCm: 10,
    maxCm: 30,
    isFitness: true
  },

  // Lower body
  {
    id: 'waist_circumference',
    name: 'Waist Circumference',
    category: 'lower_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'waist',
    description: 'Circumference around your natural waistline, typically above the belly button.',
    instructions: 'Find the narrowest part of your torso between your ribcage and hips (usually 1-2 inches above the navel). Measure after gently exhaling.',
    minCm: 45,
    maxCm: 180,
    isFitness: true
  },
  {
    id: 'hip_circumference',
    name: 'Hip Circumference',
    category: 'lower_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'hips',
    description: 'Circumference around the fullest part of your hips and buttocks.',
    instructions: 'Stand with your feet together. Wrap the measuring tape around the widest part of your hips and glutes, keeping the tape level parallel to the floor.',
    minCm: 50,
    maxCm: 190,
    isFitness: true
  },
  {
    id: 'inseam_length',
    name: 'Inseam Length',
    category: 'lower_body',
    type: 'length',
    views: ['front'],
    bodyRegion: 'legs',
    description: 'Inside leg length from the highest point of the crotch to the floor or ankle.',
    instructions: 'Stand straight against a wall with feet shoulder-width apart without shoes. Measure from the highest point of your inner groin down to the bottom of your ankle or floor.',
    minCm: 45,
    maxCm: 120,
    isFitness: false
  },
  {
    id: 'outseam_length',
    name: 'Outseam Length',
    category: 'lower_body',
    type: 'length',
    views: ['front', 'back'],
    bodyRegion: 'legs',
    description: 'Outer leg length from waistband to the ankle or hemline.',
    instructions: 'Measure from the top of your waistband on the outer side of your hip down along the side seam to the base of your ankle.',
    minCm: 60,
    maxCm: 140,
    isFitness: false
  },
  {
    id: 'thigh_circumference',
    name: 'Thigh Circumference',
    category: 'lower_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'thighs',
    description: 'Circumference around the fullest part of the upper thigh.',
    instructions: 'Stand with your weight evenly distributed. Wrap the tape around the thickest part of your upper thigh, just below the gluteal fold.',
    minCm: 30,
    maxCm: 100,
    isFitness: true
  },
  {
    id: 'calf_circumference',
    name: 'Calf Circumference',
    category: 'lower_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'calves',
    description: 'Circumference around the widest portion of the lower leg.',
    instructions: 'Stand with your weight distributed on both legs. Wrap the measuring tape around the fullest point of your calf muscle.',
    minCm: 20,
    maxCm: 70,
    isFitness: true
  },
  {
    id: 'ankle_circumference',
    name: 'Ankle Circumference',
    category: 'lower_body',
    type: 'circumference',
    views: ['front', 'back'],
    bodyRegion: 'ankles',
    description: 'Circumference around the narrowest part of the leg just above the ankle bone.',
    instructions: 'Wrap the tape measure around the narrowest point of your lower leg, just above the ankle bone.',
    minCm: 14,
    maxCm: 45,
    isFitness: false
  },

  // General
  {
    id: 'height',
    name: 'Height',
    category: 'general',
    type: 'length',
    views: ['front', 'back'],
    bodyRegion: 'head',
    description: 'Total standing vertical stature from the top of the head to the floor.',
    instructions: 'Stand barefoot with heels, back, and head against a flat wall. Keep your chin parallel to the floor and measure from floor to the top of your head.',
    minCm: 80,
    maxCm: 250,
    isFitness: false
  }
];

export const MEASUREMENT_MAP = new Map(MEASUREMENT_REGISTRY.map(m => [m.id, m]));

export function getMeasurementDefinition(id) {
  return MEASUREMENT_MAP.get(id);
}

export function validateMeasurementValue(id, valueInCm) {
  const def = MEASUREMENT_MAP.get(id);
  if (!def) {
    // Custom measurement validation: ensure positive realistic number
    if (valueInCm <= 0 || valueInCm > 300) {
      return { valid: false, message: 'Custom measurement must be between 0.1 and 300 cm' };
    }
    return { valid: true };
  }

  if (valueInCm < def.minCm || valueInCm > def.maxCm) {
    return {
      valid: false,
      message: `${def.name} value must be realistic (between ${def.minCm} cm and ${def.maxCm} cm)`
    };
  }

  return { valid: true };
}
