const asyncHandler = require('../utils/asyncHandler');
const Reminder = require('../models/Reminder');

const createReminder = asyncHandler(async (req, res) => {
  const reminder = await Reminder.create(req.body);
  res.status(201).json(reminder);
});

const listReminders = asyncHandler(async (req, res) => {
  const reminders = await Reminder.find().sort({ dueDate: 1 });
  res.json(reminders);
});

const updateReminderStatus = asyncHandler(async (req, res) => {
  const reminder = await Reminder.findById(req.params.id);

  if (!reminder) {
    res.status(404);
    throw new Error('Reminder not found');
  }

  reminder.status = req.body.status || reminder.status;
  await reminder.save();

  res.json(reminder);
});

const deleteReminder = asyncHandler(async (req, res) => {
  const reminder = await Reminder.findById(req.params.id);
  if (!reminder) {
    res.status(404);
    throw new Error('Reminder not found');
  }

  await reminder.deleteOne();
  res.json({ message: 'Reminder deleted' });
});

module.exports = {
  createReminder,
  listReminders,
  updateReminderStatus,
  deleteReminder,
};
