
import React from 'react';

const ArchitectureBlueprint: React.FC = () => {
  const layers = [
    {
      title: 'Hardware (Edge)',
      items: ['ESP32-WROOM (Core MCU)', 'Capacitive Soil Moisture Sensor', 'DS18B20 Temp Probe', 'MPU6050 (Tilt/Acc)', 'ESP32-CAM (Bird ML)']
    },
    {
      title: 'Firmware (C++/Arduino)',
      items: ['WiFiManager for credentials', 'FreeRTOS Task Scheduling', 'MQTT/HTTP Client', 'Deep Sleep (Low Power Logic)']
    },
    {
      title: 'Cloud / Backend',
      items: ['Firebase Realtime DB', 'Cloud Functions for Alerts', 'Secure API Endpoint for Dashboard']
    },
    {
      title: 'Dashboard (Intelligence)',
      items: ['React SPA', 'Tailwind CSS UI', 'Gemini AI Recommendation Engine', 'Recharts Analytics']
    }
  ];

  return (
    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <i className="fas fa-sitemap text-indigo-500"></i>
        System Architecture Blueprint
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {layers.map((layer, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100 relative">
            <h4 className="font-semibold text-indigo-600 mb-2">{layer.title}</h4>
            <ul className="space-y-1">
              {layer.items.map((item, i) => (
                <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                  <span className="text-indigo-400 mt-1">•</span> {item}
                </li>
              ))}
            </ul>
            {idx < 3 && (
              <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-slate-300">
                <i className="fas fa-chevron-right"></i>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="font-bold text-slate-700">Threshold & Logic (Rule-based)</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-2 text-left">Sensor</th>
                  <th className="p-2 text-left">Threshold</th>
                  <th className="p-2 text-left">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="p-2">Moisture</td><td className="p-2">&lt; 30%</td><td className="p-2">Trigger Solenoid/Notify</td></tr>
                <tr><td className="p-2">Stability</td><td className="p-2">&gt; 15° Tilt</td><td className="p-2">Emergency SMS/Safety Alert</td></tr>
                <tr><td className="p-2">Camera</td><td className="p-2">Bird Logic</td><td className="p-2">Increment counter/Snapshot</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-bold text-slate-700">Development Roadmap</h4>
          <div className="flex flex-col gap-2">
            {[
              'Phase 1: Hardware Breadboarding & Sensor Calibration',
              'Phase 2: ESP32 WiFi & Cloud Connectivity (Firebase)',
              'Phase 3: AI Studio Integration (Logic & Predictions)',
              'Phase 4: Multi-Tree Deployment & Solar Integration'
            ].map((p, i) => (
              <div key={i} className="flex items-center gap-3 text-sm bg-indigo-50 text-indigo-700 p-2 rounded-lg">
                <span className="w-6 h-6 flex items-center justify-center bg-indigo-200 rounded-full font-bold">{i+1}</span>
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureBlueprint;
