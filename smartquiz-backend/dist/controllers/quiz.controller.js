"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getQuizById = exports.getQuizzes = void 0;
const Quiz_model_1 = __importDefault(require("../models/Quiz.model"));
const Question_model_1 = __importDefault(require("../models/Question.model"));
const getQuizzes = async (req, res) => {
    try {
        const quizzes = await Quiz_model_1.default.find({ isActive: true }).populate('categoryId');
        res.json({ success: true, data: quizzes });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getQuizzes = getQuizzes;
const getQuizById = async (req, res) => {
    try {
        const quiz = await Quiz_model_1.default.findById(req.params.id).populate('categoryId');
        if (!quiz) {
            return res.status(404).json({ success: false, error: 'Quiz not found' });
        }
        const questions = await Question_model_1.default.find({ quizId: quiz._id });
        res.json({ success: true, data: { ...quiz.toObject(), questions } });
    }
    catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
exports.getQuizById = getQuizById;
