const { getAIClient } = require('./aiClient');

const buildFallbackNote = ({ topic, subject, language, examFocus }) => {
  const marathi = language === 'mr';

  if (marathi) {
    return `Vishay: ${subject}\nTopic: ${topic}\n\n1) Sankalpana Parichay\n- Mukhya vyakhya ani moolbhoot kalpana\n\n2) Parikshesathi Mahatvache Mudde\n- ${examFocus} sathi vaaranvaar vicharle jaanare prashna\n- 5-mark ani 10-mark uttarancha format\n\n3) Lakshat Thevnyasarkhe Sutre/Tathya\n- Bullet points madhye sankshipt nod\n\n4) Jalad Punaravalokan\n- 1-paancha quick recap\n\n5) Sarav Prashna\n- Laghu, dirgh ani application-based prashna`;
  }

  return `Subject: ${subject}\nTopic: ${topic}\n\n1) Core Concepts\n- Key definitions and conceptual overview\n\n2) Exam-Oriented Highlights\n- Frequently asked points for ${examFocus}\n- How to frame 5-mark and 10-mark answers\n\n3) Formula/Facts Sheet\n- Keep concise bullet summaries\n\n4) Last-Minute Revision\n- One-page recap checklist\n\n5) Practice Questions\n- Short, long, and application-based questions`;
};

const generateStudyNotes = async ({ topic, subject, language, examFocus }) => {
  const client = getAIClient();

  if (!client) {
    return buildFallbackNote({ topic, subject, language, examFocus });
  }

  const prompt = `Generate structured, exam-oriented study notes in ${language === 'mr' ? 'Marathi' : 'English'} for ${subject} on the topic ${topic}. Focus: ${examFocus}. Include headings, key points, memory tips, and likely exam questions.`;

  const response = await client.responses.create({
    model: 'gpt-4.1-mini',
    input: prompt,
  });

  return response.output_text || buildFallbackNote({ topic, subject, language, examFocus });
};

module.exports = { generateStudyNotes };
