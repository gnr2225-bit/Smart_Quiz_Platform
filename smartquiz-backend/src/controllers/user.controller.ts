import { Request, Response } from 'express';
import User from '../models/User.model';

export const getProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ success: false, error: 'Not authenticated' });
      return;
    }
    const user = await User.findById(req.user._id).select('-password');  
    res.json({ success: true, data: user });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });      
  }
};

export const getUserStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.params.userId || req.user?._id;
    if (!userId) {
      res.status(400).json({ success: false, error: 'User ID required' });
      return;
    }
    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ success: false, error: 'User not found' });
      return;
    }
    res.json({
      success: true,
      data: {
        streak: user.streak,
        totalScore: user.totalScore,
        quizzesTaken: user.quizzesTaken,
        accuracy: user.accuracy,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};