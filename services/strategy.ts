import { Candle, Signal, AppConfig, IndicatorValues, ConfidenceLevel } from '../types';
import { getIndicators } from './indicators';

export class StrategyEngine {
  private lastSignalTime: number = 0;
  private signalsToday: number = 0;
  private currentDay: string = new Date().toDateString();

  constructor(private config: AppConfig) {}

  public analyze(candles: Candle[]): Signal | null {
    const now = Date.now();
    const currentPrice = candles[candles.length - 1].close;

    // 1. Reset daily counter if new day
    if (new Date().toDateString() !== this.currentDay) {
      this.signalsToday = 0;
      this.currentDay = new Date().toDateString();
    }

    // 2. Check Constraints
    if (this.signalsToday >= this.config.maxSignalsPerDay) return null;
    
    // Check cooldown (assume 5 min candles = 300000ms, but simulated faster)
    // We use candle count diff for simulation consistency
    const candlesSinceLastSignal = (now - this.lastSignalTime) / 1000; // Simplified for demo
    if (this.lastSignalTime !== 0 && candlesSinceLastSignal < this.config.cooldownCandles) {
       // logic handled by caller usually, but here we just check if enough time passed
       // For this simulated engine, we'll enforce a strict timestamp check
       const timeDiff = now - this.lastSignalTime;
       if (timeDiff < 60000 * 5) return null; // Hard 5 min cooldown real-time
    }

    // 3. Calculate Indicators
    const indicators = getIndicators(candles);

    // 4. Logic Gates
    let direction: 'UP' | 'DOWN' | null = null;
    let confidenceScore = 0;

    // --- UP Logic ---
    // RSI Oversold
    if (indicators.rsi < this.config.rsiOversold) confidenceScore++;
    // Bollinger Lower Touch
    if (currentPrice <= indicators.bollinger.lower * 1.001) confidenceScore++;
    // MACD Bullish crossover (histogram turned positive)
    if (indicators.macd.histogram > 0 && indicators.macd.histogram < 0.2) confidenceScore++;

    if (confidenceScore >= 2) direction = 'UP';

    // --- DOWN Logic ---
    let downScore = 0;
    // RSI Overbought
    if (indicators.rsi > this.config.rsiOverbought) downScore++;
    // Bollinger Upper Touch
    if (currentPrice >= indicators.bollinger.upper * 0.999) downScore++;
    // MACD Bearish
    if (indicators.macd.histogram < 0 && indicators.macd.histogram > -0.2) downScore++;

    if (downScore >= 2) {
      direction = 'DOWN';
      confidenceScore = downScore; // Swap score for confidence calculation
    }

    // 5. Generate Signal
    if (direction) {
      this.lastSignalTime = now;
      this.signalsToday++;

      let confidence: ConfidenceLevel = 'LOW';
      if (confidenceScore === 2) confidence = 'MEDIUM';
      if (confidenceScore >= 3) confidence = 'HIGH';

      return {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: now,
        direction,
        price: currentPrice,
        confidence,
        indicators: {
          rsi: indicators.rsi,
          macdHist: indicators.macd.histogram,
          bbPosition: direction === 'UP' ? 'LOWER' : 'UPPER'
        },
        result: 'PENDING'
      };
    }

    return null;
  }

  public getDailyCount() {
    return this.signalsToday;
  }
}