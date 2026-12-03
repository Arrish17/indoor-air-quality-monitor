import { useState, useEffect } from 'react';
import { DeviceData, PredictionData } from '../types';

export const useDeviceData = () => {
  const [deviceData, setDeviceData] = useState<DeviceData>({
    id: 'device-001',
    name: 'Air Quality Monitor Pro',
    isConnected: true,
    lastUpdate: new Date(),
    toc: 45.2,
    co2: 420,
    temperature: 23.5,
    humidity: 55
  });

  const [predictionData, setPredictionData] = useState<PredictionData>({
    futureToc: [45.2, 46.1, 47.3, 48.8, 49.2, 50.1, 51.5],
    futureCo2: [420, 425, 430, 440, 445, 450, 460],
    habitabilityScore: 85,
    habitabilityLevel: 'Good',
    recommendation: 'Air quality is generally good. Consider ventilation during peak hours.'
  });

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setDeviceData(prev => ({
        ...prev,
        lastUpdate: new Date(),
        toc: prev.toc + (Math.random() - 0.5) * 2,
        co2: prev.co2 + (Math.random() - 0.5) * 10,
        temperature: prev.temperature + (Math.random() - 0.5) * 0.5,
        humidity: prev.humidity + (Math.random() - 0.5) * 2
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return { deviceData, predictionData };
};