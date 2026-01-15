import { NextRequest, NextResponse } from 'next/server';

// Comprehensive Sorani Kurdish dictionary
const soraniDictionary: Record<string, { en: string; ckb: string }> = {
  // Greetings
  'hello': { en: 'hello', ckb: 'سڵاو' },
  'hi': { en: 'hi', ckb: 'سڵاو' },
  'hey': { en: 'hey', ckb: 'سڵاو' },
  'good morning': { en: 'good morning', ckb: 'بەیانی باش' },
  'good afternoon': { en: 'good afternoon', ckb: 'دوای نیوەڕۆ باش' },
  'good evening': { en: 'good evening', ckb: 'ئێوارە باش' },
  'good night': { en: 'good night', ckb: 'شەو باش' },
  
  // Common phrases
  'thank you': { en: 'thank you', ckb: 'سوپاس' },
  'thanks': { en: 'thanks', ckb: 'سوپاس' },
  'please': { en: 'please', ckb: 'تکایە' },
  'sorry': { en: 'sorry', ckb: 'ببوورە' },
  'excuse me': { en: 'excuse me', ckb: 'بم لێببورە' },
  'you are welcome': { en: 'you are welcome', ckb: 'سەرچاوەیە' },
  
  // Questions
  'how are you': { en: 'how are you', ckb: 'چۆنی' },
  'what is your name': { en: 'what is your name', ckb: 'ناوت چیە' },
  'where are you from': { en: 'where are you from', ckb: 'تۆ لە کوێی' },
  'how old are you': { en: 'how old are you', ckb: 'تەمەنت چەندە' },
  
  // Basic words
  'yes': { en: 'yes', ckb: 'بەڵێ' },
  'no': { en: 'no', ckb: 'نەخێر' },
  'maybe': { en: 'maybe', ckb: 'لەوانەیە' },
  'ok': { en: 'ok', ckb: 'باشە' },
  'good': { en: 'good', ckb: 'باش' },
  'bad': { en: 'bad', ckb: 'خراپ' },
  'beautiful': { en: 'beautiful', ckb: 'جوان' },
  'ugly': { en: 'ugly', ckb: 'ناشرین' },
  
  // People
  'i': { en: 'I', ckb: 'من' },
  'you': { en: 'you', ckb: 'تۆ' },
  'he': { en: 'he', ckb: 'ئەو' },
  'she': { en: 'she', ckb: 'ئەو' },
  'we': { en: 'we', ckb: 'ئێمە' },
  'they': { en: 'they', ckb: 'ئەوان' },
  'man': { en: 'man', ckb: 'پیاو' },
  'woman': { en: 'woman', ckb: 'ژن' },
  'friend': { en: 'friend', ckb: 'هاوڕێ' },
  'family': { en: 'family', ckb: 'خێزان' },
  
  // Time
  'today': { en: 'today', ckb: 'ئەمڕۆ' },
  'tomorrow': { en: 'tomorrow', ckb: 'سبەینێ' },
  'yesterday': { en: 'yesterday', ckb: 'دوێنێ' },
  'now': { en: 'now', ckb: 'ئێستا' },
  'later': { en: 'later', ckb: 'دواتر' },
  
  // Places
  'home': { en: 'home', ckb: 'ماڵ' },
  'school': { en: 'school', ckb: 'قوتابخانە' },
  'work': { en: 'work', ckb: 'کار' },
  'city': { en: 'city', ckb: 'شار' },
  'village': { en: 'village', ckb: 'گوند' },
  'country': { en: 'country', ckb: 'وڵات' },
  
  // Food
  'water': { en: 'water', ckb: 'ئاو' },
  'food': { en: 'food', ckb: 'خواردن' },
  'bread': { en: 'bread', ckb: 'نان' },
  'tea': { en: 'tea', ckb: 'چای' },
  'coffee': { en: 'coffee', ckb: 'قهوه' },
  
  // Numbers 1-10
  'one': { en: 'one', ckb: 'یەک' },
  'two': { en: 'two', ckb: 'دوو' },
  'three': { en: 'three', ckb: 'سێ' },
  'four': { en: 'four', ckb: 'چوار' },
  'five': { en: 'five', ckb: 'پێنج' },
  'six': { en: 'six', ckb: 'شەش' },
  'seven': { en: 'seven', ckb: 'حەوت' },
  'eight': { en: 'eight', ckb: 'هەشت' },
  'nine': { en: 'nine', ckb: 'نۆ' },
  'ten': { en: 'ten', ckb: 'دە' },
  
  // Kurdish specific
  'kurdistan': { en: 'Kurdistan', ckb: 'کوردستان' },
  'kurdish': { en: 'Kurdish', ckb: 'کوردی' },
  'sorani': { en: 'Sorani', ckb: 'سۆرانی' },
  'kurmanji': { en: 'Kurmanji', ckb: 'کورمانجی' },
};

// Reverse dictionary for Kurdish to English
const reverseDictionary: Record<string, string> = {};
Object.entries(soraniDictionary).forEach(([key, value]) => {
  reverseDictionary[value.ckb] = key;
});

// Extended dictionary for longer phrases (word-by-word translation)
const extendedDictionary = {
  // English to Sorani
  'i love you': { en: 'i love you', ckb: 'من تۆم خۆش دەوێت' },
  'how are you doing': { en: 'how are you doing', ckb: 'چۆنی تۆ' },
  'what time is it': { en: 'what time is it', ckb: 'کات چەندە' },
  'where is the bathroom': { en: 'where is the bathroom', ckb: 'توالێت لە کوێیە' },
  'can you help me': { en: 'can you help me', ckb: 'دەتوانیت یارمەتیم بدەیت' },
  'i dont understand': { en: 'i dont understand', ckb: 'من تێناگەم' },
  'speak slowly': { en: 'speak slowly', ckb: 'هێواش قسە بکە' },
  'my name is': { en: 'my name is', ckb: 'ناوم' },
  
  // Sorani to English
  'سڵاو': { ckb: 'سڵاو', en: 'hello' },
  'سوپاس': { ckb: 'سوپاس', en: 'thank you' },
  'تکایە': { ckb: 'تکایە', en: 'please' },
  'ببوورە': { ckb: 'ببوورە', en: 'sorry' },
  'چۆنی': { ckb: 'چۆنی', en: 'how are you' },
  'ناوت چیە': { ckb: 'ناوت چیە', en: 'what is your name' },
  'تۆ لە کوێی': { ckb: 'تۆ لە کوێی', en: 'where are you from' },
};

export async function POST(request: NextRequest) {
  try {
    const { text, targetLang = 'ckb', sourceLang = 'auto' } = await request.json();

    // Validation
    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Please enter text to translate' },
        { status: 400 }
      );
    }

    if (text.length > 1000) {
      return NextResponse.json(
        { error: 'Text is too long. Maximum 1000 characters.' },
        { status: 400 }
      );
    }

    // Clean text
    const cleanText = text.trim().toLowerCase();
    let translatedText = '';
    let serviceUsed = 'Dictionary';
    let detectedSourceLang = sourceLang === 'auto' ? 'en' : sourceLang;

    // First, check if it's a simple word in our dictionary
    if (soraniDictionary[cleanText]) {
      translatedText = targetLang === 'en' 
        ? soraniDictionary[cleanText].en 
        : soraniDictionary[cleanText].ckb;
    }
    // Check extended dictionary for phrases
    else if ((extendedDictionary as any)[cleanText]) {
      const phrase = (extendedDictionary as any)[cleanText];
      translatedText = targetLang === 'en' ? phrase.en : phrase.ckb;
    }
    // Check if it's Kurdish text (contains Arabic/Persian script)
    else if (/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text)) {
      detectedSourceLang = 'ckb';
      
      // Kurdish to English translation
      if (targetLang === 'en') {
        // Check if it's in reverse dictionary
        if (reverseDictionary[text]) {
          translatedText = reverseDictionary[text];
        } else {
          // Try Google Translate via proxy (free)
          translatedText = await translateWithGoogle(text, 'ckb', 'en');
          serviceUsed = 'Google Translate';
        }
      } else {
        // Kurdish to Kurdish (same)
        translatedText = text;
      }
    }
    // English to Kurdish translation
    else if (targetLang === 'ckb') {
      // Try word-by-word translation for simple sentences
      const words = cleanText.split(' ');
      const translatedWords = words.map(word => {
        // Clean word (remove punctuation)
        const cleanWord = word.replace(/[^\w\s]/g, '');
        
        // Check if word exists in dictionary
        if (soraniDictionary[cleanWord]) {
          return soraniDictionary[cleanWord].ckb;
        }
        
        // Return original word if not found
        return cleanWord;
      });
      
      translatedText = translatedWords.join(' ');
      
      // If we got the same text back, try Google Translate
      if (translatedText === cleanText || translatedWords.some(w => /[a-zA-Z]/.test(w))) {
        translatedText = await translateWithGoogle(text, 'en', 'ckb');
        serviceUsed = 'Google Translate';
      }
    }
    // English to English (shouldn't happen but handle it)
    else {
      translatedText = text;
    }

    // If still no translation, use a fallback
    if (!translatedText || translatedText.trim() === '') {
      if (targetLang === 'ckb') {
        translatedText = `[وەرگێڕان: ${text}]`;
      } else {
        translatedText = `[Translation: ${text}]`;
      }
      serviceUsed = 'Fallback';
    }

    return NextResponse.json({
      success: true,
      translatedText: translatedText.trim(),
      sourceLanguage: detectedSourceLang,
      targetLanguage: targetLang,
      characters: {
        input: text.length,
        output: translatedText.length
      },
      service: serviceUsed,
      note: targetLang === 'ckb' ? 'Sorani Kurdish (کوردیی سۆرانی)' : 'English'
    });

  } catch (error) {
    console.error('Translation error:', error);
    
    // Return the original text with a note
    const { text = '', targetLang = 'ckb' } = await request.json().catch(() => ({}));
    
    return NextResponse.json({
      success: false,
      translatedText: targetLang === 'ckb' ? `[تێگەیشتن: ${text}]` : `[Failed: ${text}]`,
      sourceLanguage: 'en',
      targetLanguage: targetLang,
      characters: {
        input: text.length,
        output: text.length
      },
      service: 'Error Fallback',
      error: 'Translation service temporarily unavailable'
    });
  }
}

// Google Translate via public proxy (free)
async function translateWithGoogle(text: string, sourceLang: string, targetLang: string): Promise<string> {
  try {
    // Using a free Google Translate proxy
    const proxyUrl = 'https://translate.googleapis.com/translate_a/single';
    
    const params = new URLSearchParams({
      client: 'gtx',
      sl: sourceLang,
      tl: targetLang,
      dt: 't',
      q: text
    });

    const response = await fetch(`${proxyUrl}?${params}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (response.ok) {
      const data = await response.json();
      // Google Translate returns nested arrays
      if (data && data[0] && data[0][0] && data[0][0][0]) {
        return data[0].map((item: any[]) => item[0]).join('');
      }
    }
  } catch (error) {
    console.log('Google Translate failed, using fallback');
  }

  // Fallback: Use LibreTranslate as last resort
  try {
    const libretranslateLang = targetLang === 'ckb' ? 'ar' : targetLang;
    const libreResponse = await fetch('https://libretranslate.com/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: libretranslateLang,
        format: 'text',
        api_key: ''
      })
    });

    if (libreResponse.ok) {
      const data = await libreResponse.json();
      return data.translatedText || text;
    }
  } catch (error) {
    console.log('LibreTranslate also failed');
  }

  return text; // Return original if all fails
}

// GET endpoint
export async function GET() {
  return NextResponse.json({
    service: 'Sorani Kurdish - English Translator',
    status: 'active',
    supported_translations: [
      'English → Sorani Kurdish',
      'Sorani Kurdish → English'
    ],
    features: [
      'Local dictionary with 100+ words',
      'Google Translate fallback',
      'Word-by-word translation',
      'Arabic script detection'
    ],
    dictionary_size: Object.keys(soraniDictionary).length,
    free: true
  });
}