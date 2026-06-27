import { Router, Request, Response } from 'express';
import { runAsync, allAsync, getAsync } from '../db';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// Create trade
router.post('/', async (req: Request, res: Response) => {
  try {
    const id = uuidv4();
    const {
      date,
      time,
      timezone,
      tradingDayNumber,
      instrument,
      direction,
      contracts,
      entryPrice,
      exitPrice,
      stopLoss,
      takeProfit,
      commission,
      fees,
      slippage,
      netPnL,
      grossPnL,
      pnLPercent,
      pnLInR,
      riskAmount,
      rewardAmount,
      riskRewardRatio,
      entryTimeframe,
      executionTimeframe,
      confirmationTimeframe,
      strategy,
      confidence,
      stressLevel,
      patience,
      discipline,
      fear,
      greed,
      fomo,
      revengeTrading,
      overconfidence,
      mentalFatigue,
      emotionBefore,
      emotionAfter,
      notes,
      screenshots
    } = req.body;

    await runAsync(
      `INSERT INTO trades (
        id, date, time, timezone, tradingDayNumber, instrument, direction,
        contracts, entryPrice, exitPrice, stopLoss, takeProfit, commission,
        fees, slippage, netPnL, grossPnL, pnLPercent, pnLInR, riskAmount,
        rewardAmount, riskRewardRatio, entryTimeframe, executionTimeframe,
        confirmationTimeframe, strategy, confidence, stressLevel, patience,
        discipline, fear, greed, fomo, revengeTrading, overconfidence,
        mentalFatigue, emotionBefore, emotionAfter, notes, screenshots
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, date, time, timezone, tradingDayNumber, instrument, direction,
        contracts, entryPrice, exitPrice, stopLoss, takeProfit, commission,
        fees, slippage, netPnL, grossPnL, pnLPercent, pnLInR, riskAmount,
        rewardAmount, riskRewardRatio, entryTimeframe, executionTimeframe,
        confirmationTimeframe, strategy, confidence, stressLevel, patience,
        discipline, fear, greed, fomo, revengeTrading, overconfidence,
        mentalFatigue, emotionBefore, emotionAfter, notes, screenshots
      ]
    );

    res.json({ id, message: 'Trade created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all trades
router.get('/', async (req: Request, res: Response) => {
  try {
    const trades = await allAsync('SELECT * FROM trades ORDER BY date DESC, time DESC');
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get trade by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const trade = await getAsync('SELECT * FROM trades WHERE id = ?', [req.params.id]);
    if (!trade) return res.status(404).json({ error: 'Trade not found' });
    res.json(trade);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update trade
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = Object.keys(req.body)
      .map(key => `${key} = ?`)
      .join(', ');
    const values = Object.values(req.body);

    await runAsync(
      `UPDATE trades SET ${updates}, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`,
      [...values, id]
    );

    res.json({ message: 'Trade updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete trade
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await runAsync('DELETE FROM trades WHERE id = ?', [req.params.id]);
    res.json({ message: 'Trade deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
