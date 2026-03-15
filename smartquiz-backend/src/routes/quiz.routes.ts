import { Router } from 'express';
import { getQuizzes, getQuizById } from '../controllers/quiz.controller';

const router = Router();

router.get('/', getQuizzes);
router.get('/:id', getQuizById);

export default router;