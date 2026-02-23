const { getAIClient } = require('./aiClient');

const disclaimer = 'AI-generated help is for learning support. Submit only your own original work and follow your institution\'s academic integrity policy.';

const buildFallbackSolution = ({ question, questionType, format, language }) => {
  const isMarathi = language === 'mr';
  const level = format === 'short' ? 3 : 6;
  const steps = [];

  for (let i = 1; i <= level; i += 1) {
    steps.push(
      isMarathi
        ? `Paaul ${i}: Prashnacha bhaag ${i} samjun yogya sankalpana lagu kara.`
        : `Step ${i}: Break down part ${i} of the question and apply the concept.`
    );
  }

  const solution = isMarathi
    ? `Prashna Prakar: ${questionType}\nPrashna: ${question}\n\nSaaransh: Mool sankalpana olakha, yogya paddhat niwada, ani shevatcha uttara padtala.`
    : `Question Type: ${questionType}\nQuestion: ${question}\n\nSummary: Identify the governing concept, apply the right method, and verify the final result.`;

  return { solution, steps, disclaimer };
};

const solveAssignment = async ({ question, subject, questionType, language, format }) => {
  const client = getAIClient();

  if (!client) {
    return buildFallbackSolution({ question, questionType, format, language });
  }

  const prompt = `You are an academic tutor. Solve this ${questionType} question for ${subject}. Language: ${language === 'mr' ? 'Marathi' : 'English'}. Format: ${format}. Give step-by-step explanation and concise final answer. Add a reminder to maintain academic integrity.`;

  const response = await client.responses.create({
    model: 'gpt-4.1-mini',
    input: `${prompt}\n\nQuestion:\n${question}`,
  });

  const output = response.output_text || '';
  const steps = output
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => /^(\d+\.|step)/i.test(line));

  return {
    solution: output || buildFallbackSolution({ question, questionType, format, language }).solution,
    steps: steps.length ? steps : buildFallbackSolution({ question, questionType, format, language }).steps,
    disclaimer,
  };
};

module.exports = { solveAssignment, disclaimer };
