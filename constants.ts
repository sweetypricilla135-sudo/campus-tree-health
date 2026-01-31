
export const THRESHOLDS = {
  MOISTURE_CRITICAL: 25,
  MOISTURE_WARNING: 40,
  TILT_CRITICAL: 15,
  TILT_WARNING: 8,
  TEMP_HIGH: 35,
  TEMP_LOW: 5,
};

export const MOCK_TREES: any[] = [
  { id: 'T-001', species: 'Oak (Quercus robur)', location: [37.7749, -122.4194], status: 'Healthy' },
  { id: 'T-002', species: 'Maple (Acer saccharum)', location: [37.7849, -122.4294], status: 'Stressed' },
  { id: 'T-003', species: 'Pine (Pinus strobus)', location: [37.7649, -122.4094], status: 'Healthy' },
];
