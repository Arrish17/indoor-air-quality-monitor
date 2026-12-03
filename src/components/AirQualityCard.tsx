import React from 'react';
import { Wind, Droplets, Thermometer, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { DeviceData } from '../types';

interface AirQualityCardProps {
  device: DeviceData;
}

export const AirQualityCard: React.FC<AirQualityCardProps> = ({ device }) => {
  const getAirQualityLevel = (toc: number, co2: number) => {
    if (toc < 50 && co2 < 400) return { level: 'Excellent', color: 'text-green-500', bg: 'bg-green-100' };
    if (toc < 100 && co2 < 600) return { level: 'Good', color: 'text-blue-500', bg: 'bg-blue-100' };
    if (toc < 150 && co2 < 800) return { level: 'Moderate', color: 'text-yellow-500', bg: 'bg-yellow-100' };
    if (toc < 200 && co2 < 1000) return { level: 'Poor', color: 'text-orange-500', bg: 'bg-orange-100' };
    return { level: 'Hazardous', color: 'text-red-500', bg: 'bg-red-100' };
  };

  const airQuality = getAirQualityLevel(device.toc, device.co2);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Air Quality</h2>
        <div className={`px-3 py-1 rounded-full ${airQuality.bg}`}>
          <span className={`text-sm font-medium ${airQuality.color}`}>
            {airQuality.level}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <Wind className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-blue-600 font-medium">TOC</span>
          </div>
          <p className="text-2xl font-bold text-blue-700">{device.toc.toFixed(1)}</p>
          <p className="text-xs text-blue-600">µg/m³</p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-5 h-5 text-green-600" />
            <span className="text-xs text-green-600 font-medium">CO₂</span>
          </div>
          <p className="text-2xl font-bold text-green-700">{Math.round(device.co2)}</p>
          <p className="text-xs text-green-600">ppm</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Thermometer className="w-4 h-4 text-red-500" />
          <div>
            <p className="text-sm font-medium text-gray-700">{device.temperature.toFixed(1)}°C</p>
            <p className="text-xs text-gray-500">Temperature</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Droplets className="w-4 h-4 text-blue-500" />
          <div>
            <p className="text-sm font-medium text-gray-700">{Math.round(device.humidity)}%</p>
            <p className="text-xs text-gray-500">Humidity</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};