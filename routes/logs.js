const express = require('express');
const router = express.Router();
const { logHabit, getLogs, getHabitLogs, updateLog, deleteLog } = require('../controllers/logController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.post('/', logHabit);
router.get('/', getLogs);
router.get('/habit/:habitId', getHabitLogs);
router.put('/:id', updateLog);
router.delete('/:id', deleteLog);

module.exports = router;
