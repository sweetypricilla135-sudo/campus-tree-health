
import React, { useState, useEffect, useCallback } from 'react';
import LiveMetrics from './components/LiveMetrics';
import ArchitectureBlueprint from './components/ArchitectureBlueprint';
import { getAIRecommendation } from './services/geminiService';
import { SensorData, TreeInfo, Alert } from './types';
import { MOCK_TREES, THRESHOLDS } from './constants';

const App: React.FC = () => {
  const [selectedTree, setSelectedTree] = useState<TreeInfo>(MOCK_TREES[0]);
  const [sensorData, setSensorData] = useState<SensorData>({
    soilMoisture: 38,
    soilTemp: 22.4,
    tiltAngle: 2.1,
    birdCount: 42,
    lastUpdated: new Date().toLocaleTimeString()
  });
  const [history, setHistory] = useState<any[]>([]);
  const [recommendation, setRecommendation] = useState<any>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'blueprint'>('dashboard');

  // Simulation logic
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prev => {
        const newVal = {
          ...prev,
          soilMoisture: Math.max(0, Math.min(100, prev.soilMoisture + (Math.random() - 0.52))),
          soilTemp: prev.soilTemp + (Math.random() - 0.5) * 0.1,
          tiltAngle: Math.max(0, prev.tiltAngle + (Math.random() - 0.5) * 0.05),
          lastUpdated: new Date().toLocaleTimeString()
        };
        
        setHistory(h => [...h, { time: newVal.lastUpdated, moisture: newVal.soilMoisture }].slice(-20));
        return newVal;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchAiReport = async () => {
    setIsAiLoading(true);
    const result = await getAIRecommendation(sensorData, selectedTree);
    setRecommendation(result);
    setIsAiLoading(false);
  };

  useEffect(() => {
    // Check for alerts
    if (sensorData.soilMoisture < THRESHOLDS.MOISTURE_CRITICAL) {
      const newAlert: Alert = {
        id: Math.random().toString(),
        timestamp: new Date(),
        severity: 'high',
        message: 'Critical Soil Moisture Detected. Immediate irrigation required.',
        type: 'moisture'
      };
      setAlerts(prev => [newAlert, ...prev].slice(0, 5));
    }
  }, [sensorData.soilMoisture]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <i className="fas fa-tree text-lg"></i>
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-lg leading-tight">ArborIntel</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">Campus Tree Health AI</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('blueprint')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'blueprint' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              System Blueprint
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {activeTab === 'dashboard' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-8 space-y-8">
              {/* Tree Selector */}
              <div className="flex flex-wrap gap-2">
                {MOCK_TREES.map(tree => (
                  <button 
                    key={tree.id}
                    onClick={() => setSelectedTree(tree)}
                    className={`px-4 py-2 rounded-xl border text-sm transition-all ${selectedTree.id === tree.id ? 'border-indigo-500 bg-indigo-500 text-white shadow-md' : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-200'}`}
                  >
                    {tree.species.split(' ')[0]} - {tree.id}
                  </button>
                ))}
              </div>

              <LiveMetrics data={sensorData} history={history} />

              {/* Alerts Section */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-700 flex items-center gap-2">
                    <i className="fas fa-bell text-red-400"></i>
                    Recent Alerts
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">{alerts.length} Active</span>
                </div>
                {alerts.length === 0 ? (
                  <div className="text-center py-8 text-slate-400 text-sm italic">
                    All systems nominal. No active alerts.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {alerts.map(alert => (
                      <div key={alert.id} className="flex items-start gap-4 p-3 bg-red-50 rounded-xl border border-red-100">
                        <div className="mt-1 w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                        <div>
                          <p className="text-sm font-semibold text-red-900">{alert.message}</p>
                          <p className="text-[10px] text-red-700 mt-1">{alert.timestamp.toLocaleTimeString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* AI Side Column */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <i className="fas fa-robot"></i>
                  </div>
                  <div>
                    <h3 className="font-bold">AI Arborist</h3>
                    <p className="text-xs text-white/70">Powered by Gemini 3</p>
                  </div>
                </div>

                {!recommendation && !isAiLoading ? (
                  <div className="text-center space-y-4">
                    <p className="text-sm text-indigo-100">Generate a custom health report and maintenance schedule for this specific tree.</p>
                    <button 
                      onClick={fetchAiReport}
                      className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-colors"
                    >
                      Run AI Analysis
                    </button>
                  </div>
                ) : isAiLoading ? (
                  <div className="flex flex-col items-center py-12 gap-4">
                    <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <p className="text-sm font-medium animate-pulse">Analyzing sensor data...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-white/10 rounded-xl p-4 border border-white/10">
                      <p className="text-xs uppercase tracking-widest text-indigo-200 font-bold mb-1">Recommended Action</p>
                      <p className="text-lg font-bold">{recommendation.action}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-widest text-indigo-200 font-bold">Scientific Context</p>
                      <p className="text-sm leading-relaxed">{recommendation.ecologicalInsight}</p>
                    </div>
                    <div className="pt-4 flex items-center justify-between border-t border-white/10">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${recommendation.urgency === 'Immediate' ? 'bg-red-400 text-white' : 'bg-emerald-400 text-white'}`}>
                        {recommendation.urgency}
                      </span>
                      <button onClick={fetchAiReport} className="text-xs text-indigo-100 hover:underline">Refresh</button>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <i className="fas fa-map-marker-alt text-emerald-500"></i>
                  Campus Location
                </h4>
                <div className="aspect-square bg-slate-100 rounded-xl relative overflow-hidden flex items-center justify-center text-slate-400 border border-slate-100">
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/400/400')] opacity-50 grayscale contrast-125"></div>
                  <div className="relative z-10 w-4 h-4 bg-indigo-600 rounded-full ring-4 ring-indigo-200 animate-bounce"></div>
                  <p className="absolute bottom-2 right-2 bg-white/80 px-2 py-1 rounded text-[10px] font-bold shadow-sm">{selectedTree.location[0]}, {selectedTree.location[1]}</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <ArchitectureBlueprint />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm">ArborIntel IoT Prototype &copy; 2024</p>
          <div className="flex justify-center gap-6 mt-4">
            <span className="text-[10px] text-slate-300 flex items-center gap-1 uppercase tracking-widest"><i className="fas fa-microchip"></i> ESP32 Enabled</span>
            <span className="text-[10px] text-slate-300 flex items-center gap-1 uppercase tracking-widest"><i className="fas fa-cloud"></i> Firebase Sync</span>
            <span className="text-[10px] text-slate-300 flex items-center gap-1 uppercase tracking-widest"><i className="fas fa-brain"></i> Gemini AI Insights</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
