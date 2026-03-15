import { Request, Response } from 'express';
import Attempt from '../models/Attempt.model';
import User from '../models/User.model';

export const getLeaderboard = async (req: Request, res: Response) => {
  try {
    const leaderboard = await Attempt.aggregate([
      {
        $group: {
          _id: '$userId',
          totalScore: { $sum: '$score' },
          quizzesTaken: { $sum: 1 },
          avgScore: { $avg: '$score' }
        }
      },
      { $sort: { totalScore: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' }
    ]);

    res.json({ success: true, data: leaderboard });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};