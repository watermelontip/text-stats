export interface TextStats {
  characters: number;
  charactersNoSpace: number;
  words: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  chineseChars: number;
  englishWords: number;
  numbers: number;
  punctuation: number;
  avgWordLength: number;
  avgSentenceLength: number;
  readingTime: number;
  speakingTime: number;
  longestWord: string;
  mostFrequentWords: { word: string; count: number }[];
}

export function analyzeText(text: string): TextStats {
  if (!text.trim()) {
    return {
      characters: 0, charactersNoSpace: 0, words: 0, sentences: 0,
      paragraphs: 0, lines: 0, chineseChars: 0, englishWords: 0,
      numbers: 0, punctuation: 0, avgWordLength: 0, avgSentenceLength: 0,
      readingTime: 0, speakingTime: 0, longestWord: '', mostFrequentWords: [],
    };
  }

  const characters = text.length;
  const charactersNoSpace = text.replace(/\s/g, '').length;
  const lines = text.split('\n').length;
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim()).length || 1;

  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;
  const numbers = (text.match(/\d+/g) || []).length;
  const punctuation = (text.match(/[.,;:!?\u3002\uff01\uff1f\uff0c\uff1b\uff1a]/g) || []).length;

  const words = chineseChars + englishWords + numbers;
  const sentences = (text.match(/[.!?\u3002\uff01\uff1f]+/g) || []).length || 1;

  const allWords = text.match(/[a-zA-Z]+/g) || [];
  const longestWord = allWords.reduce((a, b) => a.length >= b.length ? a : b, '');
  const avgWordLength = allWords.length > 0 ? allWords.reduce((sum, w) => sum + w.length, 0) / allWords.length : 0;
  const avgSentenceLength = sentences > 0 ? words / sentences : 0;

  const readingTime = Math.ceil((chineseChars / 400) + (englishWords / 200));
  const speakingTime = Math.ceil((chineseChars / 250) + (englishWords / 150));

  // Word frequency
  const wordFreq: Record<string, number> = {};
  for (const w of allWords.map(w => w.toLowerCase())) {
    if (w.length > 2) wordFreq[w] = (wordFreq[w] || 0) + 1;
  }
  const mostFrequentWords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word, count]) => ({ word, count }));

  return {
    characters, charactersNoSpace, words, sentences, paragraphs, lines,
    chineseChars, englishWords, numbers, punctuation,
    avgWordLength, avgSentenceLength, readingTime, speakingTime,
    longestWord, mostFrequentWords,
  };
}
