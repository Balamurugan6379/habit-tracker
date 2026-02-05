const express = require('express');
const router = express.Router();
const { 
  getWeeklyProgress, 
  getMonthlyProgress, 
  getHabitProgress, 
  getOverviewStats 
} = require('../controllers/statsController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/overview', getOverviewStats);
router.get('/weekly', getWeeklyProgress);
router.get('/monthly', getMonthlyProgress);
router.get('/habit/:habitId', getHabitProgress);

module.exports = router;
