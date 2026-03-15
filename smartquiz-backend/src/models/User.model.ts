// ...existing code...
import mongoose, { Document } from 'mongoose';
import * as bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'teacher';
  avatar?: string;
  grade?: string;
  subject?: string;
  streak: number;
  totalScore: number;
  quizzesTaken: number;
  accuracy: number;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new mongoose.Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'teacher'], required: true },
  avatar: String,
  grade: String,
  subject: String,
  streak: { type: Number, default: 0 },
  totalScore: { type: Number, default: 0 },
  quizzesTaken: { type: Number, default: 0 },
  accuracy: { type: Number, default: 0 },
}, { timestamps: true });

// use an async pre hook without `next` to avoid incorrect typing of `next`
userSchema.pre<IUser>('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model<IUser>('User', userSchema);
// ...existing code...