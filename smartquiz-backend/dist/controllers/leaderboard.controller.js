"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeaderboard = void 0;
const Attempt_model_1 = __importDefault(require("../models/Attempt.model"));
const getLeaderboard = async (req, res) => {
    try {
        const leaderboard = await Attempt_model_1.default.aggregate([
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
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getLeaderboard = getLeaderboard;
