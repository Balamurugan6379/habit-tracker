const HabitLog = require('../models/HabitLog');
const Habit = require('../models/Habit');

// @desc    Get weekly progress for all habits
// @route   GET /api/stats/weekly
// @access  Private
exports.getWeeklyProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Get all habits for the user
    const habits = await Habit.find({ userId });

    const weeklyStats = await Promise.all(
      habits.map(async (habit) => {
        const logs = await HabitLog.find({
          habitId: habit._id,
          userId,
          date: { $gte: sevenDaysAgo, $lte: today }
        });

        const completedDays = logs.filter(log => log.completed).length;
        const totalDays = 7;
        const completionRate = ((completedDays / totalDays) * 100).toFixed(2);

        return {
          habitId: habit._id,
          habitName: habit.name,
          category: habit.category,
          completedDays,
          totalDays,
          completionRate: `${completionRate}%`,
          logs: logs.sort((a, b) => new Date(a.date) - new Date(b.date))
        };
      })
    );

    res.status(200).json({
      success: true,
      period: 'Last 7 days',
      data: weeklyStats
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get monthly progress for all habits
// @route   GET /api/stats/monthly
// @access  Private
exports.getMonthlyProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Get all habits for the user
    const habits = await Habit.find({ userId });

    const monthlyStats = await Promise.all(
      habits.map(async (habit) => {
        const logs = await HabitLog.find({
          habitId: habit._id,
          userId,
          date: { $gte: thirtyDaysAgo, $lte: today }
        });

        const completedDays = logs.filter(log => log.completed).length;
        const totalDays = 30;
        const completionRate = ((completedDays / totalDays) * 100).toFixed(2);

        // Group logs by week
        const weeklyBreakdown = {};
        logs.forEach(log => {
          const weekStart = new Date(log.date);
          weekStart.setDate(weekStart.getDate() - weekStart.getDay());
          const weekKey = weekStart.toISOString().split('T')[0];
          
          if (!weeklyBreakdown[weekKey]) {
            weeklyBreakdown[weekKey] = { completed: 0, total: 0 };
          }
          weeklyBreakdown[weekKey].total++;
          if (log.completed) weeklyBreakdown[weekKey].completed++;
        });

        return {
          habitId: habit._id,
          habitName: habit.name,
          category: habit.category,
          completedDays,
          totalDays,
          completionRate: `${completionRate}%`,
          weeklyBreakdown,
          totalLogs: logs.length
        };
      })
    );

    res.status(200).json({
      success: true,
      period: 'Last 30 days',
      data: monthlyStats
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get progress for a specific habit
// @route   GET /api/stats/habit/:habitId
// @access  Private
exports.getHabitProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const habitId = req.params.habitId;
    const days = req.query.days || 30;

    // Verify habit belongs to user
    const habit = await Habit.findById(habitId);
    if (!habit || habit.userId.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized to access this habit' });
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    const endDate = new Date();

    const logs = await HabitLog.find({
      habitId,
      userId,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });

    const completedCount = logs.filter(log => log.completed).length;
    const completionRate = ((completedCount / parseInt(days)) * 100).toFixed(2);

    // Calculate streak
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    const sortedLogs = logs.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    for (let i = sortedLogs.length - 1; i >= 0; i--) {
      if (sortedLogs[i].completed) {
        currentStreak++;
      } else {
        break;
      }
    }

    sortedLogs.forEach(log => {
      if (log.completed) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 0;
      }
    });

    res.status(200).json({
      success: true,
      habit: {
        id: habit._id,
        name: habit.name,
        category: habit.category
      },
      period: `Last ${days} days`,
      stats: {
        completedDays: completedCount,
        totalDays: parseInt(days),
        completionRate: `${completionRate}%`,
        currentStreak,
        longestStreak,
        totalLogs: logs.length
      },
      logs: logs
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get overall user statistics
// @route   GET /api/stats/overview
// @access  Private
exports.getOverviewStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Get all habits
    const totalHabits = await Habit.countDocuments({ userId });

    // Get all logs for the month
    const monthLogs = await HabitLog.find({
      userId,
      date: { $gte: thirtyDaysAgo, $lte: today }
    });

    const completedCount = monthLogs.filter(log => log.completed).length;
    const overallCompletionRate = ((completedCount / Math.max(monthLogs.length, 1)) * 100).toFixed(2);

    // Get today's completion
    const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const todayLogs = await HabitLog.find({
      userId,
      date: { $gte: todayStart, $lte: today }
    });

    const todayCompleted = todayLogs.filter(log => log.completed).length;

    // Get category breakdown
    const habits = await Habit.find({ userId });
    const categoryStats = {};

    for (const habit of habits) {
      if (!categoryStats[habit.category]) {
        categoryStats[habit.category] = { count: 0, completed: 0 };
      }
      categoryStats[habit.category].count++;

      const categoryLogs = monthLogs.filter(
        log => log.habitId.toString() === habit._id.toString() && log.completed
      );
      categoryStats[habit.category].completed += categoryLogs.length;
    }

    res.status(200).json({
      success: true,
      overview: {
        totalHabits,
        totalLogs: monthLogs.length,
        completedLogs: completedCount,
        overallCompletionRate: `${overallCompletionRate}%`,
        todayCompletedHabits: todayCompleted,
        categoryBreakdown: categoryStats
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
