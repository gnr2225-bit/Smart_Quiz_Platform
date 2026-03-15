import mongoose from 'mongoose';

const attemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  score: { type: Number, required: true },
  correct: { type: Number, required: true },
  total: { type: Number, required: true },
  timeSpent: { type: String, required: true },
  answers: [{ type: Number, required: true }]
}, {
  timestamps: true
});

export default mongoose.model('Attempt', attemptSchema);