export type SignalDirection = 'UP' | 'DOWN';
export type ConfidenceLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Signal {
  id: string;
  timestamp: number;
  direction: SignalDirection;
  price: number;
  confidence: ConfidenceLevel;
  indicators: {
    rsi: number;
    macdHist: number;
    bbPosition: 'UPPER' | 'LOWER' | 'MIDDLE';
  };
  result?: 'WIN' | 'LOSS' | 'PENDING'; // For simulation tracking
}

export interface AppConfig {
  maxSignalsPerDay: number;
  rsiPeriod: number;
  rsiOverbought: number;
  rsiOversold: number;
  cooldownCandles: number; // How many candles to wait after a signal
}

export interface IndicatorValues {
  rsi: number;
  macd: {
    macd: number;
    signal: number;
    histogram: number;
  };
  bollinger: {
    upper: number;
    middle: number;
    lower: number;
  };
}