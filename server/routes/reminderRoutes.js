const express = require('express');
const { createReminder, listReminders, updateReminderStatus, deleteReminder } = require('../controllers/reminderController');

const router = express.Router();

router.post('/', createReminder);
router.get('/', listReminders);
router.patch('/:id/status', updateReminderStatus);
router.delete('/:id', deleteReminder);

module.exports = router;
