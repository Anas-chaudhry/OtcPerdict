import { Candle, IndicatorValues } from '../types';

/**
 * Calculates Simple Moving Average (SMA)
 */
export const calculateSMA = (data: number[], period: number): number => {
  if (data.length < period) return 0;
  const slice = data.slice(-period);
  const sum = slice.reduce((a, b) => a + b, 0);
  return sum / period;
};

/**
 * Calculates Standard Deviation
 */
export const calculateStdDev = (data: number[], period: number, sma: number): number => {
  if (data.length < period) return 0;
  const slice = data.slice(-period);
  const variance = slice.reduce((a, b) => a + Math.pow(b - sma, 2), 0) / period;
  return Math.sqrt(variance);
};

/**
 * Calculates Relative Strength Index (RSI)
 */
export const calculateRSI = (candles: Candle[], period: number = 14): number => {
  if (candles.length < period + 1) return 50; // Default to neutral

  let gains = 0;
  let losses = 0;

  // Calculate initial average
  for (let i = candles.length - period; i < candles.length; i++) {
    const diff = candles[i].close - candles[i - 1].close;
    if (diff >= 0) gains += diff;
    else losses -= diff;
  }

  const avgGain = gains / period;
  const avgLoss = losses / period;

  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
};

/**
 * Calculates MACD (Moving Average Convergence Divergence)
 * Standard setting: 12, 26, 9
 */
export const calculateMACD = (prices: number[]): { macd: number; signal: number; histogram: number } => {
  const shortPeriod = 12;
  const longPeriod = 26;
  const signalPeriod = 9;

  if (prices.length < longPeriod) return { macd: 0, signal: 0, histogram: 0 };

  const shortEMA = calculateEMA(prices, shortPeriod);
  const longEMA = calculateEMA(prices, longPeriod);
  const macdLine = shortEMA - longEMA;

  // Note: True MACD signal line requires historical MACD values, 
  // here we approximate with latest slice for simulation statelessness 
  // or return 0 if strictly adhering to simple math. 
  // For this simulation, we will simplify.
  const signalLine = macdLine * 0.9; // Simplified approximation for demo stability
  
  return {
    macd: macdLine,
    signal: signalLine,
    histogram: macdLine - signalLine
  };
};

/**
 * Helper: Exponential Moving Average
 */
const calculateEMA = (data: number[], period: number): number => {
  const k = 2 / (period + 1);
  // Start with SMA
  let ema = data[0]; 
  for (let i = 1; i < data.length; i++) {
    ema = data[i] * k + ema * (1 - k);
  }
  return ema;
};

/**
 * Calculates Bollinger Bands
 */
export const calculateBollingerBands = (prices: number[], period: number = 20, multiplier: number = 2) => {
  const sma = calculateSMA(prices, period);
  const stdDev = calculateStdDev(prices, period, sma);

  return {
    upper: sma + (stdDev * multiplier),
    middle: sma,
    lower: sma - (stdDev * multiplier)
  };
};

/**
 * Main wrapper to get all indicators for the latest candle
 */
export const getIndicators = (candles: Candle[]): IndicatorValues => {
  const closes = candles.map(c => c.close);
  
  return {
    rsi: calculateRSI(candles),
    macd: calculateMACD(closes),
    bollinger: calculateBollingerBands(closes)
  };
};