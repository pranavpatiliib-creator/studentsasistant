const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const checkPlagiarism = async (inputText, corpus = []) => {
  const normalizedInput = normalize(inputText);
  const inputTokens = new Set(normalizedInput.split(' ').filter(Boolean));

  let overlapCount = 0;
  const matches = [];

  corpus.forEach((item, idx) => {
    const sourceText = normalize(item.text || '');
    const sourceTokens = sourceText.split(' ').filter(Boolean);

    sourceTokens.forEach((token) => {
      if (inputTokens.has(token)) {
        overlapCount += 1;
      }
    });

    const snippet = sourceTokens.slice(0, 25).join(' ');
    if (snippet && normalizedInput.includes(snippet)) {
      matches.push({
        source: item.source || `Source-${idx + 1}`,
        matchedText: snippet,
        startIndex: normalizedInput.indexOf(snippet),
        endIndex: normalizedInput.indexOf(snippet) + snippet.length,
      });
    }
  });

  const similarityPercent = inputTokens.size ? Math.min(100, Number(((overlapCount / inputTokens.size) * 100).toFixed(2))) : 0;

  return { similarityPercent, matches };
};

module.exports = { checkPlagiarism };
