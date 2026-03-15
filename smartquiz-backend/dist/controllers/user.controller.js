"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserStats = exports.getProfile = void 0;
const User_model_1 = __importDefault(require("../models/User.model"));
const getProfile = async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ success: false, error: 'Not authenticated' });
            return;
        }
        const user = await User_model_1.default.findById(req.user._id).select('-password');
        res.json({ success: true, data: user });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getProfile = getProfile;
const getUserStats = async (req, res) => {
    try {
        const userId = req.params.userId || req.user?._id;
        if (!userId) {
            res.status(400).json({ success: false, error: 'User ID required' });
            return;
        }
        const user = await User_model_1.default.findById(userId);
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
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getUserStats = getUserStats;
