import { Router } from 'express';
import { getProfile, getUserStats } from '../controllers/user.controller';
import { protect } from '../middleware/auth.middleware';

const router = Router();

router.use(protect);
router.get('/profile', getProfile);
router.get('/stats', getUserStats);
router.get('/stats/:userId', getUserStats);

export default router;