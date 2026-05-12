const DIALECT_MAP: Record<string, string[]> = {
  'صداع': ['وجعني راسي', 'راسي يعورني', 'صداع', 'راسي يوجعني', 'وجع راس', 'وجع رأس', 'الراس يوجع'],
  'ألم في البطن': ['بطني تعورني', 'بطني يوجعني', 'وجع بطن', 'مغص', 'بطني يعورني', 'كرشي يعورني'],
  'حمى': ['حرارتي طالعة', 'عندي حرارة', 'سخونة', 'جسمي حار', 'حرارتي مرتفعة', 'حمى'],
  'تعب شديد': ['تعبان مرة', 'تعبان وايد', 'مو قادر أقوم', 'ما فيني حيل', 'تعبان مره', 'خلص حيلي'],
  'فقدان الشهية': ['ما عندي نفس', 'ما أبي آكل', 'مو ناوي آكل', 'ما أبا آكل', 'ما عندي شهية'],
  'غثيان': ['أحس بغثيان', 'ودي استفرغ', 'ابي ارجع', 'أبي استفرغ', 'معدتي مقلوبة', 'يغثيني'],
  'دوخة': ['يدوخني', 'عندي دوخة', 'رأسي يدور', 'كل شي يدور', 'أحس بدوار', 'أدوخ'],
  'سعال': ['كحة', 'أكح', 'عندي كحه', 'كحه ناشفه', 'كحه مع بلغم', 'سعال'],
  'ضيق تنفس': ['ما أقدر أتنفس', 'صدري ضايق', 'نفسي ضيق', 'ما عندي نفس أتنفس', 'أختنق'],
  'ألم في الصدر': ['صدري يعورني', 'يوجعني صدري', 'ألم بالصدر', 'وجع صدر', 'يضايقني صدري'],
  'إسهال': ['يمشيني', 'عندي إسهال', 'بطني تمشيني', 'اسهال', 'معدتي خربانة'],
  'إمساك': ['ما أقدر أمشي', 'عندي إمساك', 'امساك', 'بطني ماسكتني'],
  'أرق': ['ما أقدر أنام', 'ما أنام', 'سهران', 'ما يجيني نوم', 'أرق'],
  'حساسية': ['عندي حساسية', 'جسمي يحكني', 'حكة', 'احمرار'],
  'ألم المفاصل': ['مفاصلي تعورني', 'ركبتي توجعني', 'ركبي تعورني', 'وجع مفاصل'],
};

const EMOJI_MAP: Record<string, string> = {
  '😷': 'مريض أو زكام',
  '🤒': 'حمى وارتفاع حرارة',
  '🤕': 'ألم أو إصابة',
  '🤢': 'غثيان',
  '🤮': 'استفراغ',
  '😴': 'تعب وإرهاق',
  '🤧': 'عطاس وزكام',
  '😵': 'دوخة',
  '😵‍💫': 'دوخة شديدة',
  '🤯': 'صداع شديد',
  '😰': 'قلق وتوتر',
  '😨': 'خوف',
  '🥵': 'حرارة عالية',
  '🥶': 'برد ورعشة',
  '💊': 'دواء',
  '🏥': 'مستشفى',
  '🩺': 'طبيب',
  '🩸': 'دم أو نزيف',
  '💔': 'ألم في القلب',
  '🦷': 'ألم أسنان',
  '👁️': 'مشكلة في العين',
  '👃': 'مشكلة في الأنف',
  '👂': 'مشكلة في الأذن',
};

export function normalizeArabicText(text: string): string {
  let normalized = text;
  normalized = normalized.replace(/[إأآ]/g, 'ا');
  normalized = normalized.replace(/ة/g, 'ه');
  normalized = normalized.replace(/ى/g, 'ي');
  normalized = normalized.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g, '');
  normalized = normalized.replace(/ـ/g, '');
  return normalized.trim();
}

export function extractEmojis(text: string): string[] {
  const meanings: string[] = [];
  for (const [emoji, meaning] of Object.entries(EMOJI_MAP)) {
    if (text.includes(emoji)) {
      meanings.push(meaning);
    }
  }
  return meanings;
}

export function normalizeDialect(text: string): string {
  let normalized = text;
  const emojiMeanings = extractEmojis(text);

  for (const [standard, variants] of Object.entries(DIALECT_MAP)) {
    for (const variant of variants) {
      if (normalized.includes(variant)) {
        normalized = normalized.replace(variant, standard);
      }
    }
  }

  if (emojiMeanings.length > 0) {
    normalized += ' (' + emojiMeanings.join('، ') + ')';
  }

  return normalized;
}

export function detectLanguage(text: string): 'ar' | 'en' | 'mixed' {
  const arabicPattern = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const latinPattern = /[a-zA-Z]/;
  const hasArabic = arabicPattern.test(text);
  const hasLatin = latinPattern.test(text);
  if (hasArabic && hasLatin) return 'mixed';
  if (hasArabic) return 'ar';
  return 'en';
}

export function calculateAge(dateOfBirth: string): number | undefined {
  if (!dateOfBirth) return undefined;
  const birth = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}
