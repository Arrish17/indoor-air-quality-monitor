import React from 'react';
import { Sun, Sunset, Moon, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';
import { TimeOfDay } from '../hooks/useTimeOfDay';

interface TimeGreetingProps {
  timeOfDay: TimeOfDay;
  userName?: string;
}

export const TimeGreeting: React.FC<TimeGreetingProps> = ({ timeOfDay, userName = 'User' }) => {
  const getGreeting = () => {
    switch (timeOfDay) {
      case 'morning':
        return 'Good Morning';
      case 'afternoon':
        return 'Good Afternoon';
      case 'evening':
        return 'Good Evening';
      case 'night':
        return 'Good Night';
      default:
        return 'Hello';
    }
  };

  const getIcon = () => {
    switch (timeOfDay) {
      case 'morning':
        return <Sun className="w-8 h-8 text-yellow-500" />;
      case 'afternoon':
        return <Sun className="w-8 h-8 text-orange-500" />;
      case 'evening':
        return <Sunset className="w-8 h-8 text-orange-600" />;
      case 'night':
        return <Moon className="w-8 h-8 text-indigo-400" />;
      default:
        return <Cloud className="w-8 h-8 text-gray-500" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-8"
    >
      <motion.div
        animate={{ rotate: timeOfDay === 'morning' ? [0, 10, -10, 0] : 0 }}
        transition={{ repeat: Infinity, duration: 3 }}
        className="mb-4"
      >
        {getIcon()}
      </motion.div>
      <h1 className="text-3xl font-bold text-white mb-2">
        {getGreeting()}, {userName}!
      </h1>
      <p className="text-white/80">
        Let's check your air quality today
      </p>
    </motion.div>
  );
};