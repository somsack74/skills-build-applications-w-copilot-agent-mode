import mongoose from 'mongoose';
import Activity from '../models/Activity';
import Leaderboard from '../models/Leaderboard';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

const users = [
  {
    username: 'maya_runner',
    email: 'maya.runner@example.com',
    displayName: 'Maya Chen',
    fitnessGoal: 'Run a faster 10K',
    weeklyMinutesGoal: 240,
  },
  {
    username: 'leo_lifts',
    email: 'leo.lifts@example.com',
    displayName: 'Leo Grant',
    fitnessGoal: 'Build full-body strength',
    weeklyMinutesGoal: 210,
  },
  {
    username: 'nina_flow',
    email: 'nina.flow@example.com',
    displayName: 'Nina Patel',
    fitnessGoal: 'Improve mobility and recovery',
    weeklyMinutesGoal: 180,
  },
];

const teams = [
  {
    name: 'Trail Blazers',
    city: 'Portland',
    captain: 'maya_runner',
    members: ['maya_runner', 'nina_flow'],
    weeklyGoalMinutes: 420,
  },
  {
    name: 'Iron Core',
    city: 'Austin',
    captain: 'leo_lifts',
    members: ['leo_lifts'],
    weeklyGoalMinutes: 300,
  },
];

const activities = [
  {
    userName: 'maya_runner',
    teamName: 'Trail Blazers',
    type: 'Outdoor Run',
    durationMinutes: 52,
    caloriesBurned: 510,
    completedAt: new Date('2026-08-01T14:30:00Z'),
  },
  {
    userName: 'leo_lifts',
    teamName: 'Iron Core',
    type: 'Strength Training',
    durationMinutes: 45,
    caloriesBurned: 380,
    completedAt: new Date('2026-08-02T12:00:00Z'),
  },
  {
    userName: 'nina_flow',
    teamName: 'Trail Blazers',
    type: 'Yoga Flow',
    durationMinutes: 35,
    caloriesBurned: 160,
    completedAt: new Date('2026-08-03T16:15:00Z'),
  },
];

const leaderboard = [
  {
    rank: 1,
    userName: 'maya_runner',
    teamName: 'Trail Blazers',
    points: 1540,
    weeklyMinutes: 246,
  },
  {
    rank: 2,
    userName: 'leo_lifts',
    teamName: 'Iron Core',
    points: 1325,
    weeklyMinutes: 215,
  },
  {
    rank: 3,
    userName: 'nina_flow',
    teamName: 'Trail Blazers',
    points: 980,
    weeklyMinutes: 176,
  },
];

const workouts = [
  {
    title: '10K Tempo Builder',
    focus: 'Running endurance',
    difficulty: 'Intermediate',
    durationMinutes: 50,
    exercises: ['10 minute warmup jog', '4 x 6 minute tempo intervals', 'Cooldown stretch'],
  },
  {
    title: 'Foundational Strength Circuit',
    focus: 'Total-body strength',
    difficulty: 'Beginner',
    durationMinutes: 40,
    exercises: ['Goblet squats', 'Pushups', 'Bent-over rows', 'Farmer carries'],
  },
  {
    title: 'Recovery Mobility Reset',
    focus: 'Mobility and recovery',
    difficulty: 'All levels',
    durationMinutes: 30,
    exercises: ['Hip openers', 'Thoracic rotations', 'Hamstring flossing', 'Breathwork'],
  },
];

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    await User.insertMany(users);
    await Team.insertMany(teams);
    await Activity.insertMany(activities);
    await Leaderboard.insertMany(leaderboard);
    await Workout.insertMany(workouts);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
