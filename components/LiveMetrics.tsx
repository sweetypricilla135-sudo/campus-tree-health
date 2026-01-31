
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { SensorData } from '../types';
import { THRESHOLDS } from '../constants';

interface Props {
  data: SensorData;
  history: any[];
}

const LiveMetrics: React.FC<Props> = ({ data, history }) => {
  const getStatusColor = (val: number, type: 'moisture' | 'tilt') => {
    if (type === 'moisture') {
      if (val < THRESHOLDS.MOISTURE_CRITICAL) return 'text-red-500';
      if (val < THRESHOLDS.MOISTURE_WARNING) return 'text-amber-500';
      return 'text-emerald-500';
    }
    if (type === 'tilt') {
      if (val > THRESHOLDS.TILT_CRITICAL) return 'text-red-500';
      if (val > THRESHOLDS.TILT_WARNING) return 'text-amber-500';
      return 'text-emerald-500';
    }
    return 'text-slate-500';
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          icon="fa-tint" 
          label="Soil Moisture" 
          value={`${data.soilMoisture}%`} 
          color={getStatusColor(data.soilMoisture, 'moisture')} 
        />
        <MetricCard 
          icon="fa-thermometer-half" 
          label="Soil Temp" 
          value={`${data.soilTemp}°C`} 
          color="text-indigo-500" 
        />
        <MetricCard 
          icon="fa-compass" 
          label="Tree Stability" 
          value={`${data.tiltAngle}°`} 
          color={getStatusColor(data.tiltAngle, 'tilt')} 
        />
        <MetricCard 
          icon="fa-dove" 
          label="Bird Activity" 
          value={data.birdCount} 
          color="text-sky-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl shadow-sm border border-slate-200">
          <h4 className="text-lg font-semibold mb-4 text-slate-700">Moisture Trend (24h)</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={history}>
                <defs>
                  <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="time" hide />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="moisture" stroke="#6366f1" fillOpacity={1} fill="url(#colorMoisture)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl shadow-sm border border-slate-200">
          <h4 className="text-lg font-semibold mb-4 text-slate-700">Bird Sightings by Species</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Sparrows', count: 12 },
                { name: 'Robins', count: 8 },
                { name: 'Cardinals', count: 5 },
                { name: 'Finch', count: 15 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="count" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard = ({ icon, label, value, color }: { icon: string, label: string, value: string | number, color: string }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 transition-transform hover:scale-[1.02]">
    <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-xl ${color}`}>
      <i className={`fas ${icon}`}></i>
    </div>
    <div>
      <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  </div>
);

export default LiveMetrics;
