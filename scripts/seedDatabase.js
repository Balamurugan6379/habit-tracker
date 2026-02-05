require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Habit = require('../models/Habit');
const connectDB = require('../config/db');

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Habit.deleteMany({});

    // Create a demo user
    const demoUser = await User.create({
      name: 'Demo User',
      email: 'demo@example.com',
      password: 'demo123456'
    });

    console.log('✓ Demo user created:', demoUser.email);

    // Create example habits
    const exampleHabits = [
      {
        userId: demoUser._id,
        name: 'Exercise',
        description: '30 minutes of physical exercise (running, gym, yoga, etc.)',
        frequency: 'daily',
        category: 'fitness'
      },
      {
        userId: demoUser._id,
        name: 'Study',
        description: 'Dedicate 1 hour to learning something new',
        frequency: 'daily',
        category: 'learning'
      },
      {
        userId: demoUser._id,
        name: 'Meditation',
        description: '10 minutes of mindfulness meditation',
        frequency: 'daily',
        category: 'health'
      },
      {
        userId: demoUser._id,
        name: 'Read',
        description: 'Read 20 pages of a book',
        frequency: 'daily',
        category: 'learning'
      },
      {
        userId: demoUser._id,
        name: 'Drink Water',
        description: 'Drink 8 glasses of water throughout the day',
        frequency: 'daily',
        category: 'health'
      },
      {
        userId: demoUser._id,
        name: 'Sleep Early',
        description: 'Go to bed before 11 PM',
        frequency: 'daily',
        category: 'health'
      },
      {
        userId: demoUser._id,
        name: 'Journaling',
        description: 'Write about your thoughts and reflections',
        frequency: 'daily',
        category: 'productivity'
      },
      {
        userId: demoUser._id,
        name: 'Coding Practice',
        description: 'Practice coding problems or build a project',
        frequency: 'daily',
        category: 'productivity'
      }
    ];

    const habits = await Habit.insertMany(exampleHabits);
    console.log(`✓ ${habits.length} example habits created`);

    console.log('\n========== Database Seeding Complete ==========');
    console.log(`Demo User Credentials:`);
    console.log(`Email: ${demoUser.email}`);
    console.log(`Password: demo123456`);
    console.log(`\nUse these credentials to login and test the API!`);
    console.log('==============================================\n');

    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err.message);
    process.exit(1);
  }
};

seedDatabase();
