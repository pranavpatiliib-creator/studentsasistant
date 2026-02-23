const asyncHandler = require('../utils/asyncHandler');

const toRadians = (deg) => (deg * Math.PI) / 180;

const evaluateExpression = (expression) => {
  const sanitized = expression
    .replace(/sin\(([^)]+)\)/gi, (_, x) => `Math.sin(toRadians(${x}))`)
    .replace(/cos\(([^)]+)\)/gi, (_, x) => `Math.cos(toRadians(${x}))`)
    .replace(/tan\(([^)]+)\)/gi, (_, x) => `Math.tan(toRadians(${x}))`)
    .replace(/log\(([^)]+)\)/gi, (_, x) => `Math.log10(${x})`)
    .replace(/ln\(([^)]+)\)/gi, (_, x) => `Math.log(${x})`)
    .replace(/sqrt\(([^)]+)\)/gi, (_, x) => `Math.sqrt(${x})`)
    .replace(/\^/g, '**');

  // Controlled evaluator for simple academic expressions.
  // eslint-disable-next-line no-new-func
  return Function('Math', 'toRadians', `return ${sanitized};`)(Math, toRadians);
};

const calculate = asyncHandler(async (req, res) => {
  const { expression } = req.body;

  if (!expression) {
    res.status(400);
    throw new Error('Expression is required');
  }

  const result = evaluateExpression(expression);
  res.json({ expression, result });
});

module.exports = { calculate };
