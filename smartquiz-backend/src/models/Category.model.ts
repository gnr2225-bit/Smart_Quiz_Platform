import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  icon: { type: String, required: true },
  color: { type: String, required: true },
  description: { type: String, required: true },
  quizCount: { type: Number, default: 0 }
}, {
  timestamps: true
});

export default mongoose.model('Category', categorySchema);