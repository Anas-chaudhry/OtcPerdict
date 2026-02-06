import React from 'react';
import { Signal } from '../types';
import { ArrowUp, ArrowDown, Activity, ShieldCheck } from 'lucide-react';
import { format } from 'date-fns';

interface SignalFeedProps {
  signals: Signal[];
}

const SignalFeed: React.FC<SignalFeedProps> = ({ signals }) => {
  // Sort by newest first
  const sortedSignals = [...signals].reverse();

  if (signals.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-gray-500 bg-gray-900 rounded-xl border border-gray-800">
        <Activity className="w-12 h-12 mb-4 opacity-20" />
        <p>Waiting for market conditions...</p>
        <p className="text-xs mt-2">AI Analyzing RSI, MACD & Bollinger Bands</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-gray-800 flex justify-between items-center">
        <h3 className="font-semibold text-gray-200">Recent Signals</h3>
        <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-full">
          {signals.length} Today
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {sortedSignals.map((signal) => (
          <div key={signal.id} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50 flex items-center justify-between hover:bg-gray-800 transition-colors">
            
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-full ${
                signal.direction === 'UP' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
              }`}>
                {signal.direction === 'UP' ? <ArrowUp size={20} /> : <ArrowDown size={20} />}
              </div>
              
              <div>
                <div className="flex items-center space-x-2">
                  <span className={`font-bold ${
                    signal.direction === 'UP' ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {signal.direction}
                  </span>
                  <span className="text-gray-500 text-sm">@ {signal.price.toFixed(2)}</span>
                </div>
                <div className="text-xs text-gray-400 mt-1 flex items-center space-x-2">
                  <span>{format(new Date(signal.timestamp), 'HH:mm:ss')}</span>
                  <span>•</span>
                  <span>RSI: {signal.indicators.rsi.toFixed(0)}</span>
                  <span>•</span>
                  <span className={`font-medium ${
                    signal.confidence === 'HIGH' ? 'text-yellow-400' : 'text-gray-400'
                  }`}>
                    {signal.confidence} Conf.
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Result Indicator */}
            {signal.result === 'PENDING' ? (
              <div className="flex flex-col items-end">
                <span className="text-xs text-blue-400 animate-pulse">Active</span>
              </div>
            ) : (
               <div className={`text-xs font-bold px-2 py-1 rounded ${
                 signal.result === 'WIN' ? 'bg-emerald-900 text-emerald-400' : 'bg-rose-900 text-rose-400'
               }`}>
                 {signal.result}
               </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
};

export default SignalFeed;