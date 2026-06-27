import { Router, Request, Response } from 'express';
import { runAsync, allAsync, getAsync } from '../db';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// Create evaluation
router.post('/', async (req: Request, res: Response) => {
  try {
    const id = uuidv4();
    const {
      mode,
      startingBalance,
      profitTarget,
      maxContractsAllowed,
      minTradingDaysRequired
    } = req.body;

    await runAsync(
      `INSERT INTO evaluations (
        id, mode, startDate, status, startingBalance, currentBalance,
        highestBalance, profitTarget, maxContractsAllowed, minTradingDaysRequired
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        mode,
        new Date().toISOString(),
        'In Progress',
        startingBalance,
        startingBalance,
        startingBalance,
        profitTarget,
        maxContractsAllowed,
        minTradingDaysRequired
      ]
    );

    res.json({ id, message: 'Evaluation started' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get evaluation
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const evaluation = await getAsync(
      'SELECT * FROM evaluations WHERE id = ?',
      [req.params.id]
    );
    if (!evaluation) return res.status(404).json({ error: 'Evaluation not found' });
    res.json(evaluation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all evaluations
router.get('/', async (req: Request, res: Response) => {
  try {
    const evaluations = await allAsync('SELECT * FROM evaluations ORDER BY createdAt DESC');
    res.json(evaluations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
