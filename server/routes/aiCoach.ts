import { Router, Request, Response } from 'express';
import { allAsync } from '../db';

const router = Router();

// Generate AI coaching report
router.post('/report', async (req: Request, res: Response) => {
  try {
    const { period = 'daily' } = req.body;
    const trades = await allAsync('SELECT * FROM trades ORDER BY date DESC');

    // Mock AI report - in production, integrate with OpenAI
    const report = {
      period,
      summary: `Trading analysis for ${period}`,
      insights: [
        'Your highest win rate occurs between 9:30–10:30 AM.',
        'You consistently lose money after 11:30 AM.',
        'Liquidity Sweep + Fair Value Gap is your highest-performing setup.',
        'Your win rate improves significantly when using the 5-minute timeframe for entries.',
        'You tend to exit winning trades too early.'
      ],
      scores: {
        discipline: 78,
        consistency: 82,
        riskManagement: 75,
        patience: 70,
        execution: 80,
        emotionalControl: 73,
        ruleAdherence: 85,
        strategyQuality: 88,
        overallTraderRating: 79
      },
      recommendations: [
        'Focus on improving afternoon session performance',
        'Continue with 5-minute entry timeframe strategy',
        'Work on exit discipline to avoid closing winners too early'
      ],
      tradeData: {
        totalTrades: trades.length,
        profitableTrades: trades.filter((t: any) => t.netPnL > 0).length,
        losingTrades: trades.filter((t: any) => t.netPnL < 0).length
      }
    };

    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
