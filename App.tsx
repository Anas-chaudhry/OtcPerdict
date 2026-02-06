import React, { useState, useEffect, useRef } from 'react';
import { Candle, Signal, AppConfig } from './types';
import { generateInitialData, generateNextCandle } from './services/marketSimulator';
import { StrategyEngine } from './services/strategy';
import { getIndicators } from './services/indicators';
import MarketChart from './components/MarketChart';
import SignalFeed from './components/SignalFeed';
import StatsPanel from './components/StatsPanel';
import DisclaimerModal from './components/DisclaimerModal';
import { Settings2, PlayCircle, PauseCircle } from 'lucide-react';

// Default Configuration
const DEFAULT_CONFIG: AppConfig = {
  maxSignalsPerDay: 30,
  rsiPeriod: 14,
  rsiOverbought: 70,
  rsiOversold: 30,
  cooldownCandles: 3
};

const App: React.FC = () => {
  const [candles, setCandles] = useState<Candle[]>([]);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [isRunning, setIsRunning] = useState(true);
  
  // Strategy Engine Ref to persist state between renders
  const strategyRef = useRef(new StrategyEngine(DEFAULT_CONFIG));
  
  // Initialize Data
  useEffect(() => {
    const initial = generateInitialData(100); // 100 historical candles
    setCandles(initial);
  }, []);

  // Main Simulation Loop
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setCandles(prevCandles => {
        if (prevCandles.length === 0) return prevCandles;
        
        const lastCandle = prevCandles[prevCandles.length - 1];
        const newCandle = generateNextCandle(lastCandle);
        const updatedCandles = [...prevCandles.slice(1), newCandle]; // Keep fixed length window
        
        // Analyze for signals
        const newSignal = strategyRef.current.analyze(updatedCandles);
        
        if (newSignal) {
          setSignals(prevSignals => [newSignal, ...prevSignals].slice(0, 50));
        }

        // Check outcomes of pending signals (Simulation Logic)
        setSignals(prevSignals => prevSignals.map(sig => {
          if (sig.result !== 'PENDING') return sig;
          
          // Check if 5 candles have passed since signal
          const timeElapsed = newCandle.time - sig.timestamp;
          if (timeElapsed > 5 * 60 * 1000 * 5) { // 5 simulated candles later
             // Determine result based on price movement
             const isWin = sig.direction === 'UP' 
               ? newCandle.close > sig.price 
               : newCandle.close < sig.price;
             return { ...sig, result: isWin ? 'WIN' : 'LOSS' };
          }
          return sig;
        }));

        return updatedCandles;
      });
    }, 2000); // 2 seconds = 1 candle (Speed up simulation)

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 font-sans selection:bg-emerald-500/30">
      <DisclaimerModal />
      
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center font-bold text-white">
              S
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              OTC Signal <span className="text-emerald-500">Pro</span>
            </h1>
          </div>

          <div className="flex items-center space-x-4">
             <div className="hidden md:flex items-center space-x-2 text-xs text-gray-500 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-800">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
               <span>System Active</span>
             </div>
             
             <button 
               onClick={() => setIsRunning(!isRunning)}
               className="p-2 text-gray-400 hover:text-white transition-colors"
               title={isRunning ? "Pause Simulation" : "Resume Simulation"}
             >
               {isRunning ? <PauseCircle /> : <PlayCircle />}
             </button>
             
             <button className="p-2 text-gray-400 hover:text-white transition-colors">
               <Settings2 size={20} />
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        <StatsPanel 
          signals={signals} 
          config={DEFAULT_CONFIG}
          marketStatus={isRunning ? 'OPEN' : 'PAUSED'}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          
          {/* Chart Section */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <MarketChart data={candles} signals={signals} />
            
            <div className="grid grid-cols-3 gap-4">
               <div className="bg-gray-900 p-4 rounded-xl border border-gray-800">
                 <p className="text-gray-500 text-xs mb-1">RSI (14)</p>
                 <p className="text-lg font-mono font-medium text-blue-400">
                   {candles.length > 0 ? getIndicators(candles).rsi.toFixed(2) : '--'}
                 </p>
               </div>
               <div className="bg-gray-900 p-4 rounded-xl border border-gray-800">
                 <p className="text-gray-500 text-xs mb-1">MACD Hist</p>
                 <p className="text-lg font-mono font-medium text-purple-400">
                   {candles.length > 0 ? getIndicators(candles).macd.histogram.toFixed(4) : '--'}
                 </p>
               </div>
               <div className="bg-gray-900 p-4 rounded-xl border border-gray-800">
                 <p className="text-gray-500 text-xs mb-1">Current Price</p>
                 <p className="text-lg font-mono font-medium text-emerald-400">
                   {candles.length > 0 ? candles[candles.length -1].close.toFixed(2) : '--'}
                 </p>
               </div>
            </div>
          </div>

          {/* Signals Feed */}
          <div className="lg:col-span-1 h-full">
            <SignalFeed signals={signals} />
          </div>

        </div>

        {/* Footer info */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-xs text-gray-600">
          <p>
            Powered by Technical Analysis Engine v1.0 • Max 30 Signals/Day Limit Active
          </p>
          <p className="mt-2">
            Warning: Trading involves significant risk. This tool uses historical statistical probability which does not guarantee future performance.
          </p>
        </div>

      </main>
    </div>
  );
};

export default App;