import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    displayName: { type: String, required: true },
    fitnessGoal: { type: String, required: true },
    weeklyMinutesGoal: { type: Number, required: true },
  },
  { timestamps: true },
);

export default model('User', userSchema);