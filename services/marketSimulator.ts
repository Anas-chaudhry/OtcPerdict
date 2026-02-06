import { Candle } from '../types';

/**
 * Generates the initial history of candles
 */
export const generateInitialData = (count: number = 100): Candle[] => {
  const candles: Candle[] = [];
  let price = 1000;
  let time = Date.now() - (count * 5 * 60 * 1000); // Back in time 5 min intervals

  for (let i = 0; i < count; i++) {
    const isUp = Math.random() > 0.5;
    const volatility = price * 0.002;
    const change = Math.random() * volatility;
    
    const open = price;
    const close = isUp ? open + change : open - change;
    const high = Math.max(open, close) + (Math.random() * volatility * 0.5);
    const low = Math.min(open, close) - (Math.random() * volatility * 0.5);

    candles.push({
      time,
      open,
      high,
      low,
      close,
      volume: Math.floor(Math.random() * 1000)
    });

    price = close;
    time += 5 * 60 * 1000;
  }

  return candles;
};

/**
 * Generates the next tick based on previous candle
 */
export const generateNextCandle = (prev: Candle): Candle => {
  // Random Walk with slight mean reversion tendency for OTC feel
  const volatility = prev.close * 0.003; // 0.3% volatility
  const change = (Math.random() - 0.5) * volatility * 2;
  
  const open = prev.close;
  const close = open + change;
  
  // Wicks
  const high = Math.max(open, close) + Math.random() * (volatility * 0.2);
  const low = Math.min(open, close) - Math.random() * (volatility * 0.2);

  return {
    time: Date.now(),
    open,
    high,
    low,
    close,
    volume: Math.floor(Math.random() * 500 + 500)
  };
};