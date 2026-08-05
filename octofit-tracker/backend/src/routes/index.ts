import { Router } from 'express';
import activitiesRouter from './activities';
import leaderboardRouter from './leaderboard';
import teamsRouter from './teams';
import usersRouter from './users';
import workoutsRouter from './workouts';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'OctoFit Tracker API', baseUrl: req.app.locals.baseUrl });
});

router.use('/users', usersRouter);
router.use('/teams', teamsRouter);
router.use('/activities', activitiesRouter);
router.use('/leaderboard', leaderboardRouter);
router.use('/workouts', workoutsRouter);

export default router;