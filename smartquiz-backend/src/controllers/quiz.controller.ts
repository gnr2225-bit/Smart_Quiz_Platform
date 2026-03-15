import { Request, Response } from 'express';
import Quiz from '../models/Quiz.model';
import Question from '../models/Question.model';

export const getQuizzes = async (req: Request, res: Response) => {
  try {
    const quizzes = await Quiz.find({ isActive: true }).populate('categoryId');
    res.json({ success: true, data: quizzes });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getQuizById = async (req: Request, res: Response) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('categoryId');
    if (!quiz) {
      return res.status(404).json({ success: false, error: 'Quiz not found' });
    }
    
    const questions = await Question.find({ quizId: quiz._id });
    res.json({ success: true, data: { ...quiz.toObject(), questions } });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};