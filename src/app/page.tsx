'use client';

import { useState, useEffect, useRef } from 'react';
import { FiSun, FiMoon, FiCopy, FiVolume2, FiRotateCw, FiZap, FiGlobe } from 'react-icons/fi';
import { FaLanguage } from 'react-icons/fa';

interface TranslationResult {
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  characters: {
    input: number;
    output: number;
  };
  service?: string;
}

interface HistoryItem {
  id: string;
  original: string;
  translated: string;
  direction: string;
  timestamp: string; // Changed from Date to string for localStorage
}

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLang, setTargetLang] = useState<'en' | 'ckb'>('ckb');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [charCount, setCharCount] = useState(0);
  const [serviceUsed, setServiceUsed] = useState<string>('');
  const [darkMode, setDarkMode] = useState(true);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Sorani Kurdish quick phrases
  const soraniPhrases = [
    { 
      id: 1,
      text: 'سڵاو، چۆنی؟', 
      lang: 'ckb' as const,
      translation: 'Hello, how are you?'
    },
    { 
      id: 2,
      text: 'سوپاس بۆ یارمەتیت', 
      lang: 'ckb' as const,
      translation: 'Thank you for your help'
    },
    { 
      id: 3,
      text: 'ئایا ئێمە دەچین بۆ رێستورانت؟', 
      lang: 'ckb' as const,
      translation: 'Are we going to the restaurant?'
    },
    { 
      id: 4,
      text: 'ئەمڕۆ ڕۆژێکی جوانە', 
      lang: 'ckb' as const,
      translation: 'Today is a beautiful day'
    },
    { 
      id: 5,
      text: 'دەتوانیت یارمەتیم بدەیت؟', 
      lang: 'ckb' as const,
      translation: 'Can you help me?'
    },
  ];

  // English quick phrases
  const englishPhrases = [
    { 
      id: 6,
      text: 'How do you say this in Sorani Kurdish?', 
      lang: 'en' as const,
      translation: 'چۆن ئەمە بە کوردیی سۆرانی دەڵێی؟'
    },
    { 
      id: 7,
      text: 'I want to learn Kurdish', 
      lang: 'en' as const,
      translation: 'من دەمەوێت کوردی فێربم'
    },
    { 
      id: 8,
      text: 'Where can I find Kurdish resources?', 
      lang: 'en' as const,
      translation: 'لە کوێ دەتوانم سەرچاوەی کوردی بدۆزمەوە؟'
    },
    { 
      id: 9,
      text: 'Kurdish culture is beautiful', 
      lang: 'en' as const,
      translation: 'کلتووری کوردی جوانە'
    },
    { 
      id: 10,
      text: 'Can you speak English?', 
      lang: 'en' as const,
      translation: 'ئایا دەتوانیت ئینگلیزی قسە بکەیت؟'
    },
  ];

  // Auto-focus textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  // Update character count
  useEffect(() => {
    setCharCount(inputText.length);
  }, [inputText]);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('translation_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setHistory(parsed);
      } catch (e) {
        console.error('Failed to parse history:', e);
        localStorage.removeItem('translation_history');
      }
    }
  }, []);

  // Save to history
  const saveToHistory = (original: string, translated: string, direction: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      original,
      translated,
      direction,
      timestamp: new Date().toISOString()
    };
    
    const updatedHistory = [newItem, ...history.slice(0, 9)];
    setHistory(updatedHistory);
    localStorage.setItem('translation_history', JSON.stringify(updatedHistory));
  };

  // Handle translation
  const handleTranslate = async () => {
    if (!inputText.trim()) {
      setError('Please enter text to translate');
      return;
    }

    if (inputText.length > 1000) {
      setError('Text is too long. Maximum 1000 characters.');
      return;
    }

    setLoading(true);
    setError('');
    setTranslatedText('');
    setServiceUsed('');

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: inputText,
          targetLang: targetLang,
          sourceLang: 'auto'
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Translation failed. Please try again.');
      }

      setTranslatedText(data.translatedText);
      setServiceUsed(data.service || 'Free Translation Service');
      saveToHistory(inputText, data.translatedText, `${data.sourceLanguage} → ${data.targetLanguage}`);
      setError('');
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Translation failed';
      setError(errorMessage);
      setTranslatedText('');
    } finally {
      setLoading(false);
    }
  };

  // Quick phrase handler
  const handleQuickPhrase = (phrase: string, lang: 'en' | 'ckb') => {
    setInputText(phrase);
    setTargetLang(lang === 'en' ? 'ckb' : 'en');
  };

  // Swap languages and texts
  const swapLanguages = () => {
    if (translatedText) {
      const temp = inputText;
      setInputText(translatedText);
      setTranslatedText(temp);
      setTargetLang(targetLang === 'en' ? 'ckb' : 'en');
    }
  };

  // Text-to-speech
  const speakText = (text: string, lang: 'en' | 'ckb') => {
    if ('speechSynthesis' in window && text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'en' ? 'en-US' : 'ar-SA';
      utterance.rate = 0.9;
      speechSynthesis.speak(utterance);
    }
  };

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    if (!text) return;
    
    navigator.clipboard.writeText(text)
      .then(() => {
        alert('Copied to clipboard!');
      })
      .catch(() => {
        alert('Failed to copy');
      });
  };

  // Clear all
  const clearAll = () => {
    setInputText('');
    setTranslatedText('');
    setError('');
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('translation_history');
  };

  // Character count color
  const getCharCountColor = () => {
    if (charCount > 800) return 'text-red-400';
    if (charCount > 600) return 'text-yellow-400';
    return 'text-gray-400';
  };

  // Format time from ISO string
  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '--:--';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4 md:p-6">
      {/* Fixed Background Pattern */}
      <div className="fixed inset-0 opacity-20">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 md:mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <FaLanguage className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Sorani Kurdish ↔ English Translator
                </h1>
                <p className="text-gray-400 text-sm">
                  Free AI-powered translation • سەرچاوەیەکی خۆڕایی
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-purple-500 transition-all"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <FiSun className="w-5 h-5 text-yellow-400" />
              ) : (
                <FiMoon className="w-5 h-5 text-gray-300" />
              )}
            </button>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
              <div className="text-sm text-gray-400">Translations Today</div>
              <div className="text-xl font-bold text-cyan-400">{history.length}</div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
              <div className="text-sm text-gray-400">Characters Used</div>
              <div className="text-xl font-bold text-purple-400">{charCount}</div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
              <div className="text-sm text-gray-400">Current Direction</div>
              <div className="text-xl font-bold text-green-400">
                {targetLang === 'en' ? 'Sorani → English' : 'English → Sorani'}
              </div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700">
              <div className="text-sm text-gray-400">Service Status</div>
              <div className="text-xl font-bold text-green-400 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Active
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Main Translator Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Phrases */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <div className="flex items-center gap-2 mb-4">
                <FiZap className="w-5 h-5 text-yellow-500" />
                <h2 className="text-lg font-semibold text-gray-200">Quick Phrases</h2>
              </div>
              
              <div className="mb-4">
                <h3 className="text-sm text-gray-400 mb-2">Sorani Kurdish</h3>
                <div className="flex flex-wrap gap-2">
                  {soraniPhrases.map((phrase) => (
                    <button
                      key={`sorani-${phrase.id}`}
                      onClick={() => handleQuickPhrase(phrase.text, phrase.lang)}
                      className="px-3 py-2 text-sm bg-gradient-to-r from-purple-900/50 to-purple-800/30 text-purple-200 rounded-lg hover:from-purple-800 hover:to-purple-700 border border-purple-800/50 hover:border-purple-500 transition-all"
                      title={`English: ${phrase.translation}`}
                    >
                      {phrase.text}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-sm text-gray-400 mb-2">English</h3>
                <div className="flex flex-wrap gap-2">
                  {englishPhrases.map((phrase) => (
                    <button
                      key={`english-${phrase.id}`}
                      onClick={() => handleQuickPhrase(phrase.text, phrase.lang)}
                      className="px-3 py-2 text-sm bg-gradient-to-r from-cyan-900/50 to-cyan-800/30 text-cyan-200 rounded-lg hover:from-cyan-800 hover:to-cyan-700 border border-cyan-800/50 hover:border-cyan-500 transition-all"
                      title={`Sorani: ${phrase.translation}`}
                    >
                      {phrase.text}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Translation Area */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              {/* Language Direction */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`px-4 py-2 rounded-lg ${targetLang === 'ckb' ? 'bg-gradient-to-r from-purple-900 to-purple-800 border border-purple-700' : 'bg-gray-700/50 border border-gray-600'}`}>
                    <span className="text-gray-200">
                      {targetLang === 'ckb' ? 'English →' : 'سۆرانی →'}
                    </span>
                  </div>
                  
                  <button
                    onClick={swapLanguages}
                    className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 border border-gray-600 hover:border-purple-500 transition-all"
                    title="Swap languages"
                  >
                    <FiRotateCw className="w-5 h-5 text-gray-300" />
                  </button>
                  
                  <div className={`px-4 py-2 rounded-lg ${targetLang === 'en' ? 'bg-gradient-to-r from-cyan-900 to-cyan-800 border border-cyan-700' : 'bg-gray-700/50 border border-gray-600'}`}>
                    <span className="text-gray-200">
                      {targetLang === 'en' ? '← Sorani' : '← English'}
                    </span>
                  </div>
                </div>
                
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value as 'en' | 'ckb')}
                  className="px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="ckb">Translate to Sorani Kurdish</option>
                  <option value="en">Translate to English</option>
                </select>
              </div>

              {/* Text Areas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Input */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-gray-300 font-medium">
                      {targetLang === 'ckb' ? 'English Text' : 'سۆرانی'}
                    </label>
                    <span className={`text-sm ${getCharCountColor()}`}>
                      {charCount}/1000
                    </span>
                  </div>
                  <div className="relative">
                    <textarea
                      ref={textareaRef}
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder={targetLang === 'ckb' ? 'Type English text here...' : 'ئەمە بە کوردی سۆرانی بنووسە...'}
                      className="w-full h-64 p-4 bg-gray-900/70 border-2 border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 resize-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all"
                      maxLength={1000}
                      dir={targetLang === 'ckb' ? 'ltr' : 'rtl'}
                    />
                    {inputText && (
                      <button
                        onClick={clearAll}
                        className="absolute top-3 right-3 p-1.5 bg-gray-800 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-700"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => speakText(inputText, targetLang === 'ckb' ? 'en' : 'ckb')}
                      className="flex-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg border border-gray-600 flex items-center justify-center gap-2"
                      disabled={!inputText}
                    >
                      <FiVolume2 className="w-4 h-4" />
                      Listen
                    </button>
                    <button
                      onClick={() => copyToClipboard(inputText)}
                      className="flex-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg border border-gray-600 flex items-center justify-center gap-2"
                      disabled={!inputText}
                    >
                      <FiCopy className="w-4 h-4" />
                      Copy
                    </button>
                  </div>
                </div>

                {/* Output */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-gray-300 font-medium">
                      {targetLang === 'en' ? 'English Translation' : 'وەرگێڕانی سۆرانی'}
                    </label>
                    {serviceUsed && (
                      <span className="text-xs px-2 py-1 bg-gradient-to-r from-green-900/50 to-green-800/30 text-green-300 rounded border border-green-800/50">
                        {serviceUsed}
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <textarea
                      value={translatedText || (loading ? 'Translating...' : '')}
                      readOnly
                      placeholder={loading ? 'Translating...' : (error ? 'Error occurred' : 'Translation will appear here')}
                      className={`w-full h-64 p-4 rounded-xl text-gray-100 placeholder-gray-500 resize-none transition-all ${
                        error 
                          ? 'bg-red-900/20 border-2 border-red-700/50' 
                          : 'bg-gray-900/70 border-2 border-gray-700'
                      }`}
                      dir={targetLang === 'en' ? 'ltr' : 'rtl'}
                      style={{ 
                        fontFamily: targetLang === 'en' ? 'inherit' : '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
                        lineHeight: targetLang === 'en' ? '1.5' : '2',
                        letterSpacing: targetLang === 'en' ? 'normal' : '0'
                      }}
                    />
                    {loading && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/90 rounded-xl backdrop-blur-sm">
                        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-300">Translating with AI...</p>
                        <p className="text-gray-400 text-sm mt-1">Processing your text</p>
                      </div>
                    )}
                  </div>
                  
                  {translatedText && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => speakText(translatedText, targetLang)}
                        className="flex-1 px-3 py-2 bg-gradient-to-r from-cyan-700 to-cyan-600 hover:from-cyan-600 hover:to-cyan-500 text-white rounded-lg border border-cyan-600 flex items-center justify-center gap-2"
                      >
                        <FiVolume2 className="w-4 h-4" />
                        Listen
                      </button>
                      <button
                        onClick={() => copyToClipboard(translatedText)}
                        className="flex-1 px-3 py-2 bg-gradient-to-r from-purple-700 to-purple-600 hover:from-purple-600 hover:to-purple-500 text-white rounded-lg border border-purple-600 flex items-center justify-center gap-2"
                      >
                        <FiCopy className="w-4 h-4" />
                        Copy
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-6 p-4 bg-red-900/20 border border-red-700/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-900/50 flex items-center justify-center">
                      <span className="text-red-400">!</span>
                    </div>
                    <div>
                      <p className="font-medium text-red-300">Translation Error</p>
                      <p className="text-red-400 text-sm">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleTranslate}
                  disabled={loading || !inputText.trim()}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 flex items-center justify-center gap-3"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Translating...
                    </>
                  ) : (
                    <>
                      <FiGlobe className="w-5 h-5" />
                      Translate Now
                    </>
                  )}
                </button>
                
                <button
                  onClick={clearAll}
                  className="px-6 py-4 bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium rounded-xl border border-gray-600 transition-all"
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>

          {/* History & Info Panel */}
          <div className="space-y-6">
            {/* Translation History */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-200">Recent Translations</h2>
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="text-sm text-gray-400 hover:text-gray-200"
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {history.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-700/50 flex items-center justify-center">
                      <FaLanguage className="w-8 h-8 text-gray-500" />
                    </div>
                    <p className="text-gray-400">No translation history yet</p>
                    <p className="text-gray-500 text-sm mt-1">Your translations will appear here</p>
                  </div>
                ) : (
                  history.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-gray-700/30 rounded-xl border border-gray-600 hover:border-purple-500/50 cursor-pointer transition-all hover:bg-gray-700/50"
                      onClick={() => {
                        setInputText(item.original);
                        setTranslatedText(item.translated);
                        const dir = item.direction.split(' → ');
                        setTargetLang(dir[1] === 'en' ? 'en' : 'ckb');
                      }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs px-2 py-1 bg-gray-600 rounded text-gray-300">
                          {item.direction}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatTime(item.timestamp)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300 truncate mb-2">
                        {item.original}
                      </p>
                      <p className="text-sm text-cyan-300 truncate" style={{ 
                        fontFamily: item.direction.includes('→ ckb') ? '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif' : 'inherit',
                        direction: item.direction.includes('→ ckb') ? 'rtl' : 'ltr'
                      }}>
                        {item.translated}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* About Sorani Kurdish */}
            <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 backdrop-blur-sm rounded-2xl p-6 border border-purple-700/30">
              <h2 className="text-lg font-semibold text-gray-200 mb-3">About Sorani Kurdish</h2>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  <span>سۆرانی - Central Kurdish dialect</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  <span>Written in Arabic script</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  <span>Spoken in Iraq &amp; Iran</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400">•</span>
                  <span>Official language in Kurdistan Region</span>
                </li>
              </ul>
              <div className="mt-4 pt-4 border-t border-purple-700/30">
                <p className="text-xs text-gray-400">
                  This translator focuses specifically on Sorani Kurdish (کوردیی سۆرانی)
                </p>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold text-gray-200 mb-3">💡 Tips</h2>
              <div className="space-y-3 text-sm text-gray-400">
                <p>• Use simple sentences for better accuracy</p>
                <p>• Maximum 1000 characters per translation</p>
                <p>• Results are cached locally for speed</p>
                <p>• Click on history items to reload them</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-gray-700/50">
          <div className="text-center text-gray-500 text-sm">
            <p className="mb-2">
              Sorani Kurdish ↔ English Translator • 100% Free • سەرچاوەیەکی خۆڕایی
            </p>
            <p>
              Powered by LibreTranslate • دەتوانیت وەرگێڕانێکی خێرا و ڕێک بەدەست بهێنیت
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}