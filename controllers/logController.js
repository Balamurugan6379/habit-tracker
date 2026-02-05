const HabitLog = require('../models/HabitLog');

// @desc    Log a habit completion
// @route   POST /api/logs
// @access  Private
exports.logHabit = async (req, res) => {
  try {
    const { habitId, date, completed, notes } = req.body;

    if (!habitId) {
      return res.status(400).json({ success: false, message: 'Please provide habitId' });
    }

    const log = await HabitLog.create({
      habitId,
      userId: req.user.id,
      date: date || new Date(),
      completed: completed || false,
      notes
    });

    res.status(201).json({
      success: true,
      data: log
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all logs for a user
// @route   GET /api/logs
// @access  Private
exports.getLogs = async (req, res) => {
  try {
    const logs = await HabitLog.find({ userId: req.user.id }).populate('habitId');

    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get logs for a specific habit
// @route   GET /api/logs/habit/:habitId
// @access  Private
exports.getHabitLogs = async (req, res) => {
  try {
    const logs = await HabitLog.find({
      habitId: req.params.habitId,
      userId: req.user.id
    });

    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Update a log entry
// @route   PUT /api/logs/:id
// @access  Private
exports.updateLog = async (req, res) => {
  try {
    let log = await HabitLog.findById(req.params.id);

    if (!log) {
      return res.status(404).json({ success: false, message: 'Log not found' });
    }

    if (log.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this log' });
    }

    log = await HabitLog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: log
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Delete a log entry
// @route   DELETE /api/logs/:id
// @access  Private
exports.deleteLog = async (req, res) => {
  try {
    const log = await HabitLog.findById(req.params.id);

    if (!log) {
      return res.status(404).json({ success: false, message: 'Log not found' });
    }

    if (log.userId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this log' });
    }

    await HabitLog.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
