import { Router } from 'express';
import Activity from '../models/Activity';

const router = Router();

router.get('/', async (_req, res) => {
  try {
    const activities = await Activity.find().sort({ completedAt: -1 }).lean();
    res.json({ activities });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load activities' });
  }
});

export default router;