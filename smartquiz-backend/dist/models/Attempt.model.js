"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const attemptSchema = new mongoose_1.default.Schema({
    userId: { type: mongoose_1.default.Schema.Types.ObjectId, ref: 'User', required: true },
    quizId: { type: mongoose_1.default.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    score: { type: Number, required: true },
    correct: { type: Number, required: true },
    total: { type: Number, required: true },
    timeSpent: { type: String, required: true },
    answers: [{ type: Number, required: true }]
}, {
    timestamps: true
});
exports.default = mongoose_1.default.model('Attempt', attemptSchema);
