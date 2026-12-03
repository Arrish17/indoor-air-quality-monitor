import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, Calendar, TrendingUp } from 'lucide-react';
import { format, addDays, subDays } from 'date-fns';

export const Weather: React.FC = () => {
  const generateWeatherData = (baseDate: Date, daysOffset: number) => {
    const date = daysOffset >= 0 ? addDays(baseDate, daysOffset) : subDays(baseDate, Math.abs(daysOffset));
    const temp = 20 + Math.random() * 15;
    const humidity = 40 + Math.random() * 40;
    const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Clear'];
    
    return {
      date: format(date, 'MMM dd'),
      temperature: Math.round(temp),
      humidity: Math.round(humidity),
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      windSpeed: Math.round(5 + Math.random() * 15)
    };
  };

  const today = new Date();
  const pastDays = Array.from({ length: 5 }, (_, i) => generateWeatherData(today, -(i + 1))).reverse();
  const futureDays = Array.from({ length: 5 }, (_, i) => generateWeatherData(today, i + 1));
  const todayWeather = generateWeatherData(today, 0);

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return <Sun className="w-6 h-6 text-yellow-500" />;
      case 'partly cloudy':
        return <Cloud className="w-6 h-6 text-gray-500" />;
      case 'cloudy':
        return <Cloud className="w-6 h-6 text-gray-600" />;
      case 'light rain':
        return <CloudRain className="w-6 h-6 text-blue-500" />;
      default:
        return <Sun className="w-6 h-6 text-yellow-500" />;
    }
  };

  const weatherNews = [
    {
      title: "Air Quality Improvement Initiative Launched",
      summary: "City announces new measures to reduce air pollution by 30% over the next year.",
      time: "2 hours ago"
    },
    {
      title: "Seasonal Weather Patterns Affecting Air Quality",
      summary: "Meteorologists explain how recent weather changes impact local air conditions.",
      time: "5 hours ago"
    },
    {
      title: "Health Advisory: Sensitive Groups",
      summary: "Recommendations for people with respiratory conditions during high pollution days.",
      time: "1 day ago"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 p-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 pt-16"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Weather Forecast</h1>
          <p className="text-white/80">5-day historical and future weather data</p>
        </motion.div>

        {/* Today's Weather */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-6"
        >
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              {getWeatherIcon(todayWeather.condition)}
              <span className="ml-2 text-lg font-medium text-gray-700">Today</span>
            </div>
            <div className="text-4xl font-bold text-gray-800 mb-2">{todayWeather.temperature}°C</div>
            <div className="text-gray-600 mb-4">{todayWeather.condition}</div>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex items-center justify-center space-x-2">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-gray-600">{todayWeather.humidity}%</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Wind className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{todayWeather.windSpeed} km/h</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Calendar className="w-4 h-4 text-purple-500" />
                <span className="text-sm text-gray-600">{format(today, 'MMM dd')}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Historical Weather */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Past 5 Days
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {pastDays.map((day, index) => (
              <motion.div
                key={`past-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg"
              >
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">{day.date}</div>
                  <div className="flex justify-center mb-2">
                    {getWeatherIcon(day.condition)}
                  </div>
                  <div className="text-lg font-bold text-gray-800">{day.temperature}°C</div>
                  <div className="text-xs text-gray-600 mt-2">{day.condition}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Future Weather */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6"
        >
          <h2 className="text-xl font-bold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Next 5 Days
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {futureDays.map((day, index) => (
              <motion.div
                key={`future-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg"
              >
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-2">{day.date}</div>
                  <div className="flex justify-center mb-2">
                    {getWeatherIcon(day.condition)}
                  </div>
                  <div className="text-lg font-bold text-gray-800">{day.temperature}°C</div>
                  <div className="text-xs text-gray-600 mt-2">{day.condition}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Weather News */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4">Weather & Air Quality News</h2>
          <div className="space-y-4">
            {weatherNews.map((news, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="border-l-4 border-blue-500 pl-4 py-2"
              >
                <h3 className="font-semibold text-gray-800 mb-1">{news.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{news.summary}</p>
                <span className="text-xs text-gray-500">{news.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};