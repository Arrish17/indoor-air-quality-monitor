import React from 'react';
import { TrendingUp, Home, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { PredictionData } from '../types';

interface PredictionCardProps {
  prediction: PredictionData;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({ prediction }) => {
  const chartData = prediction.futureToc.map((toc, index) => ({
    day: `Day ${index + 1}`,
    toc,
    co2: prediction.futureCo2[index]
  }));

  const getHabitabilityIcon = () => {
    switch (prediction.habitabilityLevel) {
      case 'Excellent':
      case 'Good':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'Fair':
        return <Home className="w-6 h-6 text-yellow-500" />;
      case 'Poor':
      case 'Hazardous':
        return <AlertTriangle className="w-6 h-6 text-red-500" />;
      default:
        return <Home className="w-6 h-6 text-gray-500" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          <h2 className="text-xl font-bold text-gray-800">7-Day Forecast</h2>
        </div>
        <div className="flex items-center space-x-2">
          {getHabitabilityIcon()}
          <span className="text-sm font-medium text-gray-700">
            {prediction.habitabilityLevel}
          </span>
        </div>
      </div>

      <div className="mb-6">
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="day" hide />
              <YAxis hide />
              <Line
                type="monotone"
                dataKey="toc"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="co2"
                stroke="#06B6D4"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-cyan-50 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600">Habitability Score</span>
          <span className="text-2xl font-bold text-purple-600">
            {prediction.habitabilityScore}/100
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${prediction.habitabilityScore}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full"
          />
        </div>
        <p className="text-sm text-gray-600">{prediction.recommendation}</p>
      </div>
    </motion.div>
  );
};