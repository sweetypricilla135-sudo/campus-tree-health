
export interface SensorData {
  soilMoisture: number; // Percentage 0-100
  soilTemp: number; // Celsius
  tiltAngle: number; // Degrees from vertical
  birdCount: number; // Cumulative or per hour
  lastUpdated: string;
}

export interface TreeInfo {
  id: string;
  species: string;
  location: [number, number];
  status: 'Healthy' | 'Stressed' | 'Critical';
}

export interface Alert {
  id: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  message: string;
  type: 'moisture' | 'stability' | 'biodiversity';
}

export interface Recommendation {
  action: string;
  reason: string;
  urgency: 'Immediate' | 'Scheduled' | 'Monitoring';
}
