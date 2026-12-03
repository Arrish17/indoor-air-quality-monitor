import React from 'react';
import { Wifi, WifiOff, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { DeviceData } from '../types';

interface DeviceStatusProps {
  device: DeviceData;
}

export const DeviceStatus: React.FC<DeviceStatusProps> = ({ device }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 right-4 z-50 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-gray-200"
    >
      <div className="flex items-center space-x-2">
        <motion.div
          animate={device.isConnected ? { scale: [1, 1.2, 1] } : {}}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          {device.isConnected ? (
            <Wifi className="w-4 h-4 text-green-500" />
          ) : (
            <WifiOff className="w-4 h-4 text-red-500" />
          )}
        </motion.div>
        <div className="flex items-center space-x-1">
          <Activity className="w-3 h-3 text-blue-500" />
          <span className="text-xs font-medium text-gray-700">
            {device.isConnected ? 'Connected' : 'Offline'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};