const asyncHandler = require('../utils/asyncHandler');
const ExamPlan = require('../models/ExamPlan');

const createExamPlan = asyncHandler(async (req, res) => {
  const plan = await ExamPlan.create(req.body);
  res.status(201).json(plan);
});

const listExamPlans = asyncHandler(async (req, res) => {
  const plans = await ExamPlan.find().sort({ examDate: 1 });
  res.json(plans);
});

const updateRevisionTask = asyncHandler(async (req, res) => {
  const { planId, taskId } = req.params;
  const plan = await ExamPlan.findById(planId);

  if (!plan) {
    res.status(404);
    throw new Error('Exam plan not found');
  }

  const task = plan.revisionTasks.id(taskId);
  if (!task) {
    res.status(404);
    throw new Error('Revision task not found');
  }

  task.status = req.body.status || task.status;
  await plan.save();

  res.json(plan);
});

const deleteExamPlan = asyncHandler(async (req, res) => {
  const plan = await ExamPlan.findById(req.params.id);

  if (!plan) {
    res.status(404);
    throw new Error('Exam plan not found');
  }

  await plan.deleteOne();
  res.json({ message: 'Exam plan deleted' });
});

module.exports = {
  createExamPlan,
  listExamPlans,
  updateRevisionTask,
  deleteExamPlan,
};
