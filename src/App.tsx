import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { analyzeText } from './lib/analyzer';

const sampleText = 'This is a sample text for analysis. It contains multiple sentences, words, and paragraphs.\n\n这是一段中文文本，用于演示文本统计功能。它包含多个句子和段落。\n\nThe quick brown fox jumps over the lazy dog. 12345 67890. Hello World!';

function App() {
  const [text, setText] = useState(sampleText);

  const stats = useMemo(() => analyzeText(text), [text]);

  const handleClear = useCallback(() => { setText(''); }, []);

  const statItems = [
    { label: '字符数', value: stats.characters, color: 'from-blue-500 to-cyan-500' },
    { label: '字符数(不含空格)', value: stats.charactersNoSpace, color: 'from-indigo-500 to-blue-500' },
    { label: '词数', value: stats.words, color: 'from-primary-500 to-accent-500' },
    { label: '句子数', value: stats.sentences, color: 'from-green-500 to-emerald-500' },
    { label: '段落数', value: stats.paragraphs, color: 'from-yellow-500 to-orange-500' },
    { label: '行数', value: stats.lines, color: 'from-purple-500 to-violet-500' },
    { label: '中文字符', value: stats.chineseChars, color: 'from-red-500 to-pink-500' },
    { label: '英文单词', value: stats.englishWords, color: 'from-teal-500 to-cyan-500' },
    { label: '数字', value: stats.numbers, color: 'from-orange-500 to-amber-500' },
    { label: '标点符号', value: stats.punctuation, color: 'from-pink-500 to-rose-500' },
    { label: '平均词长', value: stats.avgWordLength.toFixed(1), color: 'from-cyan-500 to-blue-500' },
    { label: '平均句长', value: stats.avgSentenceLength.toFixed(1), color: 'from-violet-500 to-purple-500' },
    { label: '阅读时间(分)', value: stats.readingTime, color: 'from-emerald-500 to-green-500' },
    { label: '朗读时间(分)', value: stats.speakingTime, color: 'from-amber-500 to-yellow-500' },
  ];

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">文本统计</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">详细分析文本数据，包含字符、词汇、句子、段落统计</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-6">
          {statItems.map(item => (
            <div key={item.label} className="glass-card p-4 animate-fade-in text-center">
              <p className="text-xs text-dark-400 dark:text-dark-500 mb-1">{item.label}</p>
              <p className={'text-2xl font-bold bg-gradient-to-r ' + item.color + ' bg-clip-text text-transparent'}>
                {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Text editor */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300">输入文本</h3>
            {text && <button onClick={handleClear} className="px-3 py-1.5 text-xs rounded-lg bg-dark-100 dark:bg-dark-800 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">清空</button>}
          </div>
          <textarea value={text} onChange={(e) => setText(e.target.value)}
            placeholder="在此输入或粘贴文本..."
            className="w-full min-h-[300px] p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 placeholder-dark-400 transition-all"
            spellCheck={false} />
        </div>

        {/* Word frequency */}
        {stats.mostFrequentWords.length > 0 && (
          <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">高频词汇 (Top 10)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {stats.mostFrequentWords.map((w, i) => (
                <div key={w.word} className="flex items-center gap-2 p-2 rounded-lg bg-dark-50 dark:bg-dark-900">
                  <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-xs font-medium text-primary-600 dark:text-primary-400">{i + 1}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-dark-700 dark:text-dark-300 truncate">{w.word}</p>
                    <p className="text-[10px] text-dark-400">{w.count} 次</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            TextStats — 文本统计器 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/text-stats" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;