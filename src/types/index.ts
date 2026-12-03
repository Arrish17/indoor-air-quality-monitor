export interface DeviceData {
  id: string;
  name: string;
  isConnected: boolean;
  lastUpdate: Date;
  toc: number; // Total Organic Compounds
  co2: number; // CO2 levels
  temperature: number;
  humidity: number;
}

export interface PredictionData {
  futureToc: number[];
  futureCo2: number[];
  habitabilityScore: number;
  habitabilityLevel: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Hazardous';
  recommendation: string;
}

export interface WeatherData {
  date: string;
  temperature: number;
  humidity: number;
  condition: string;
  icon: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}