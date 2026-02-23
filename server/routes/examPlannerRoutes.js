const express = require('express');
const { createExamPlan, listExamPlans, updateRevisionTask, deleteExamPlan } = require('../controllers/examPlannerController');

const router = express.Router();

router.post('/', createExamPlan);
router.get('/', listExamPlans);
router.patch('/:planId/tasks/:taskId', updateRevisionTask);
router.delete('/:id', deleteExamPlan);

module.exports = router;
