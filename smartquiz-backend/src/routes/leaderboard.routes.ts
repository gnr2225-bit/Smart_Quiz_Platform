import { Router } from 'express';
import { getLeaderboard } from '../controllers/leaderboard.controller';

const router = Router();

router.get('/:period', getLeaderboard);

export default router;