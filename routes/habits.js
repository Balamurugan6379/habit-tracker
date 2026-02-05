const express = require('express');
const router = express.Router();
const { getHabits, getHabit, createHabit, updateHabit, deleteHabit } = require('../controllers/habitController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', getHabits);
router.post('/', createHabit);
router.get('/:id', getHabit);
router.put('/:id', updateHabit);
router.delete('/:id', deleteHabit);

module.exports = router;
