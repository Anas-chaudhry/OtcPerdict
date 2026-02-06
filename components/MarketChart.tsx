import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { Candle, Signal } from '../types';
import { format } from 'date-fns';

interface MarketChartProps {
  data: Candle[];
  signals: Signal[];
}

const MarketChart: React.FC<MarketChartProps> = ({ data, signals }) => {
  // Format data for chart
  const chartData = data.map(c => ({
    ...c,
    formattedTime: format(new Date(c.time), 'HH:mm'),
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 p-3 rounded shadow-xl text-xs">
          <p className="text-gray-400 mb-1">{label}</p>
          <p className="text-emerald-400">High: {payload[0].payload.high.toFixed(2)}</p>
          <p className="text-rose-400">Low: {payload[0].payload.low.toFixed(2)}</p>
          <p className="text-white font-bold">Close: {payload[0].value.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-[400px] w-full bg-gray-900 rounded-xl border border-gray-800 p-4 relative overflow-hidden">
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
        <span className="inline-flex items-center px-2 py-1 rounded-md bg-yellow-500/10 text-yellow-500 text-xs font-medium border border-yellow-500/20">
          OTC-USD (Simulated)
        </span>
        <span className="text-gray-500 text-xs">M5 Interval</span>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
          <XAxis 
            dataKey="formattedTime" 
            stroke="#6b7280" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            minTickGap={30}
          />
          <YAxis 
            domain={['auto', 'auto']} 
            stroke="#6b7280" 
            fontSize={12} 
            tickLine={false}
            axisLine={false}
            tickFormatter={(val) => val.toFixed(2)}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="close" 
            stroke="#3b82f6" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            isAnimationActive={false}
          />
          
          {/* Render Signals on Chart */}
          {signals.map((sig) => {
             // Find close match in data to place dot
             const match = chartData.find(c => Math.abs(c.time - sig.timestamp) < 60000 * 5);
             if(!match) return null;

             return (
               <ReferenceDot
                 key={sig.id}
                 x={match.formattedTime}
                 y={sig.price}
                 r={6}
                 fill={sig.direction === 'UP' ? '#10b981' : '#f43f5e'}
                 stroke="#fff"
                 strokeWidth={2}
               />
             );
          })}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;