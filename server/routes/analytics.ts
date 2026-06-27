import { Router, Request, Response } from 'express';
import { allAsync } from '../db';

const router = Router();

// Get trading statistics
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const trades = await allAsync('SELECT * FROM trades');

    const stats = {
      totalTrades: trades.length,
      winningTrades: trades.filter((t: any) => t.netPnL > 0).length,
      losingTrades: trades.filter((t: any) => t.netPnL < 0).length,
      breakEvenTrades: trades.filter((t: any) => t.netPnL === 0).length,
      winRate: trades.length > 0 ? (trades.filter((t: any) => t.netPnL > 0).length / trades.length * 100).toFixed(2) : 0,
      totalProfit: trades.reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0),
      totalLoss: trades.filter((t: any) => t.netPnL < 0).reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0),
      averageWin: trades.filter((t: any) => t.netPnL > 0).length > 0
        ? (trades.filter((t: any) => t.netPnL > 0).reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0) / trades.filter((t: any) => t.netPnL > 0).length).toFixed(2)
        : 0,
      averageLoss: trades.filter((t: any) => t.netPnL < 0).length > 0
        ? (trades.filter((t: any) => t.netPnL < 0).reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0) / trades.filter((t: any) => t.netPnL < 0).length).toFixed(2)
        : 0,
      profitFactor: trades.filter((t: any) => t.netPnL < 0).reduce((sum: number, t: any) => sum + Math.abs(t.netPnL || 0), 0) > 0
        ? (trades.filter((t: any) => t.netPnL > 0).reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0) / trades.filter((t: any) => t.netPnL < 0).reduce((sum: number, t: any) => sum + Math.abs(t.netPnL || 0), 0)).toFixed(2)
        : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get performance by strategy
router.get('/strategy-performance', async (req: Request, res: Response) => {
  try {
    const trades = await allAsync('SELECT * FROM trades');
    const strategies = [...new Set(trades.map((t: any) => t.strategy))];

    const strategyStats = strategies.map((strategy: string) => {
      const strategyTrades = trades.filter((t: any) => t.strategy === strategy);
      return {
        strategy,
        totalTrades: strategyTrades.length,
        winRate: strategyTrades.length > 0
          ? (strategyTrades.filter((t: any) => t.netPnL > 0).length / strategyTrades.length * 100).toFixed(2)
          : 0,
        totalProfit: strategyTrades.reduce((sum: number, t: any) => sum + (t.netPnL || 0), 0),
        averageR: strategyTrades.reduce((sum: number, t: any) => sum + (t.pnLInR || 0), 0) / strategyTrades.length
      };
    });

    res.json(strategyStats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
