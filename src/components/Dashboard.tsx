import React from 'react';
import { motion } from 'framer-motion';
import { DeviceStatus } from './DeviceStatus';
import { TimeGreeting } from './TimeGreeting';
import { AirQualityCard } from './AirQualityCard';
import { PredictionCard } from './PredictionCard';
import { Navigation } from './Navigation';
import { useTimeOfDay } from '../hooks/useTimeOfDay';
import { useDeviceData } from '../hooks/useDeviceData';

interface DashboardProps {
  user: { name: string; email: string };
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, currentPage, onPageChange }) => {
  const timeOfDay = useTimeOfDay();
  const { deviceData, predictionData } = useDeviceData();

  const getGradientForTime = () => {
    switch (timeOfDay) {
      case 'morning':
        return 'from-orange-400 via-pink-400 to-purple-600';
      case 'afternoon':
        return 'from-blue-400 via-cyan-400 to-teal-600';
      case 'evening':
        return 'from-purple-600 via-pink-600 to-red-600';
      case 'night':
        return 'from-gray-800 via-purple-900 to-blue-900';
      default:
        return 'from-blue-400 via-purple-500 to-purple-600';
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getGradientForTime()} p-4 transition-all duration-1000`}>
      <DeviceStatus device={deviceData} />
      
      <div className="max-w-4xl mx-auto pt-16 pb-24">
        <TimeGreeting timeOfDay={timeOfDay} userName={user.name} />
        
        <div className="space-y-6">
          <AirQualityCard device={deviceData} />
          <PredictionCard prediction={predictionData} />
          
          {/* Additional Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Device Info</h3>
              <p className="text-sm text-gray-600 mb-1">{deviceData.name}</p>
              <p className="text-xs text-gray-500">
                Last updated: {deviceData.lastUpdate.toLocaleTimeString()}
              </p>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Quick Tips</h3>
              <p className="text-sm text-gray-600">
                Keep windows open during low pollution hours for better air circulation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <Navigation currentPage={currentPage} onPageChange={onPageChange} />
    </div>
  );
};