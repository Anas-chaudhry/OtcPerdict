import React from 'react';
import { Signal, AppConfig } from '../types';
import { BarChart3, Target, Clock, AlertTriangle } from 'lucide-react';

interface StatsPanelProps {
  signals: Signal[];
  config: AppConfig;
  marketStatus: string;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ signals, config, marketStatus }) => {
  const wins = signals.filter(s => s.result === 'WIN').length;
  const losses = signals.filter(s => s.result === 'LOSS').length;
  // Simple logic to set result for demo after 5 ticks
  const winRate = wins + losses > 0 ? Math.round((wins / (wins + losses)) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex items-center space-x-4">
        <div className="p-3 bg-blue-500/10 text-blue-500 rounded-lg">
          <Target size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs uppercase tracking-wider">Daily Signals</p>
          <p className="text-2xl font-bold text-gray-100">
            {signals.length} <span className="text-gray-600 text-sm">/ {config.maxSignalsPerDay}</span>
          </p>
        </div>
      </div>

      <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex items-center space-x-4">
        <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-lg">
          <BarChart3 size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs uppercase tracking-wider">Est. Win Rate</p>
          <div className="flex items-end space-x-2">
            <p className="text-2xl font-bold text-gray-100">{winRate}%</p>
            <span className="text-xs text-gray-500 mb-1">(Simulated)</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex items-center space-x-4">
        <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg">
          <Clock size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs uppercase tracking-wider">Interval</p>
          <p className="text-2xl font-bold text-gray-100">5 Min</p>
        </div>
      </div>

      <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex items-center space-x-4">
        <div className={`p-3 rounded-lg ${marketStatus === 'OPEN' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
          <AlertTriangle size={24} />
        </div>
        <div>
          <p className="text-gray-400 text-xs uppercase tracking-wider">Market Status</p>
          <p className="text-xl font-bold text-gray-100">{marketStatus}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;