import React from 'react';
import { AgeStats } from '../types';

interface AgeDisplayProps {
  stats: AgeStats;
}

const StatCard: React.FC<{ label: string; value: string | number; colorClass: string }> = ({ label, value, colorClass }) => (
  <div className={`p-6 rounded-2xl shadow-sm border border-gray-100 bg-white flex flex-col items-center justify-center transform transition-all hover:scale-105 hover:shadow-md ${colorClass}`}>
    <span className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{value}</span>
    <span className="text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wider">{label}</span>
  </div>
);

export const AgeDisplay: React.FC<AgeDisplayProps> = ({ stats }) => {
  return (
    <div className="w-full space-y-8 animate-fade-in-up">
      
      {/* Main Age Big Display */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white text-center shadow-lg">
        <h2 className="text-lg opacity-90 mb-2">You are exactly</h2>
        <div className="flex flex-wrap justify-center items-end gap-4 text-center">
          <div>
            <span className="text-5xl md:text-6xl font-extrabold">{stats.years}</span>
            <span className="text-xl ml-1 opacity-80">years</span>
          </div>
          <div>
            <span className="text-5xl md:text-6xl font-extrabold">{stats.months}</span>
            <span className="text-xl ml-1 opacity-80">months</span>
          </div>
          <div>
            <span className="text-5xl md:text-6xl font-extrabold">{stats.days}</span>
            <span className="text-xl ml-1 opacity-80">days</span>
          </div>
        </div>
        <p className="mt-4 text-indigo-100 font-medium">old today</p>
      </div>

      {/* Detailed Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          label="Total Days" 
          value={stats.totalDays.toLocaleString()} 
          colorClass="border-l-4 border-l-blue-400"
        />
        <StatCard 
          label="Total Hours" 
          value={stats.hours.toLocaleString()} 
          colorClass="border-l-4 border-l-green-400"
        />
        <StatCard 
          label="Born On" 
          value={stats.dayOfWeekBorn} 
          colorClass="border-l-4 border-l-yellow-400"
        />
        <StatCard 
          label="Next B-Day In" 
          value={`${stats.nextBirthdayDays} Days`} 
          colorClass="border-l-4 border-l-pink-400"
        />
      </div>
    </div>
  );
};