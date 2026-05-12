import { TriageResult, TriageLevel } from '../types/chat';

interface EmergencyPattern {
  keywords: string[];
  combinedWith?: string[];
  level: TriageLevel;
  condition: string;
  instruction: string;
}

const EMERGENCY_PATTERNS: EmergencyPattern[] = [
  {
    keywords: ['ألم في الصدر', 'صدري يعورني', 'وجع صدر', 'يوجعني صدري', 'ألم بالصدر'],
    combinedWith: ['ضيق تنفس', 'تنميل', 'يد اليسار', 'عرق', 'غثيان', 'فك', 'كتف'],
    level: 'emergency',
    condition: 'احتمال نوبة قلبية',
    instruction: 'اتصل بالإسعاف ١١٢ فوراً! لا تقود بنفسك',
  },
  {
    keywords: ['فقدان الوعي', 'أغمي عليه', 'أغمي علي', 'ما يستوعب', 'فاقد الوعي', 'ما يرد'],
    level: 'emergency',
    condition: 'فقدان الوعي',
    instruction: 'اتصل بالإسعاف ١١٢ فوراً! ضع المريض على جانبه',
  },
  {
    keywords: ['ما أقدر أتنفس', 'اختناق', 'ما يتنفس', 'توقف التنفس', 'أختنق', 'صعوبة شديدة في التنفس'],
    level: 'emergency',
    condition: 'صعوبة حادة في التنفس',
    instruction: 'اتصل بالإسعاف ١١٢ فوراً!',
  },
  {
    keywords: ['استفراغ دم', 'دم بالاستفراغ', 'يستفرغ دم', 'تقيأ دم'],
    level: 'emergency',
    condition: 'نزيف داخلي محتمل',
    instruction: 'اتصل بالإسعاف ١١٢ فوراً! لا تأكل أو تشرب شيئاً',
  },
  {
    keywords: ['نزيف شديد', 'نزف كثير', 'ما يوقف الدم', 'نزيف ما يوقف'],
    level: 'emergency',
    condition: 'نزيف حاد',
    instruction: 'اضغط على الجرح بقطعة قماش نظيفة واتصل ١١٢',
  },
  {
    keywords: ['تسمم', 'شرب مبيد', 'بلع دواء كثير', 'جرعة زائدة', 'أكل شي سام'],
    level: 'emergency',
    condition: 'تسمم',
    instruction: 'اتصل بمكافحة التسمم أو ١١٢ فوراً! لا تحاول إجبار الاستفراغ',
  },
  {
    keywords: ['شلل', 'ما أقدر أحرك', 'وجهي مايل', 'ثقل لسان', 'كلامي ثقيل', 'ما أحس بيدي', 'نص جسمي'],
    level: 'emergency',
    condition: 'احتمال سكتة دماغية',
    instruction: 'اتصل بالإسعاف ١١٢ فوراً! كل دقيقة مهمة',
  },
  {
    keywords: ['تشنج', 'صرع', 'يرتجف كله', 'حركات لا إرادية شديدة'],
    level: 'emergency',
    condition: 'تشنجات / نوبة صرع',
    instruction: 'لا تضع شيئاً في فمه! أبعد الأشياء الخطرة واتصل ١١٢',
  },
  {
    keywords: ['أفكار انتحارية', 'أبي أنتحر', 'ما أبي أعيش', 'أبي أموت', 'كرهت الحياة', 'ما لي فايدة'],
    level: 'emergency',
    condition: 'أزمة نفسية',
    instruction: 'أنت مهم وحياتك غالية. اتصل بخط الدعم النفسي أو ١١٢ فوراً',
  },
  // Urgent patterns
  {
    keywords: ['حرارة فوق ٤٠', 'حرارة ٤٠', 'حرارة ٤١', 'حرارة عالية جداً'],
    level: 'urgent',
    condition: 'حمى شديدة',
    instruction: 'راجع الطوارئ خلال ساعات. استخدم كمادات باردة وباراسيتامول',
  },
  {
    keywords: ['كسر', 'عظمي مكسور', 'ما أقدر أحرك يدي', 'طحت وما أقدر أمشي', 'تورم شديد بعد سقوط'],
    level: 'urgent',
    condition: 'كسر محتمل',
    instruction: 'ثبت المنطقة المصابة وراجع الطوارئ',
  },
  {
    keywords: ['حرق', 'انحرقت', 'فقاعات', 'حرق شديد'],
    level: 'urgent',
    condition: 'حروق',
    instruction: 'ضع ماء بارد (ليس ثلج) لمدة ١٠ دقائق وراجع الطوارئ',
  },
  {
    keywords: ['جفاف شديد', 'ما أقدر أشرب', 'لون البول غامق جداً', 'ما بولت من الصبح'],
    level: 'urgent',
    condition: 'جفاف شديد',
    instruction: 'حاول شرب سوائل بملعقة صغيرة وراجع الطوارئ إذا لم تتحسن',
  },
  {
    keywords: ['ردة فعل تحسسية', 'تورم الشفاه', 'تورم اللسان', 'حساسية شديدة', 'وجهي ورم'],
    level: 'emergency',
    condition: 'صدمة تحسسية',
    instruction: 'اتصل ١١٢ فوراً! استخدم حقنة الأدرينالين إذا متوفرة',
  },
];

export interface EmergencyDetectionResult {
  isEmergency: boolean;
  isUrgent: boolean;
  detectedPattern: EmergencyPattern | null;
  triage: TriageResult | null;
  emergencyMessage: string | null;
}

export function detectEmergency(text: string): EmergencyDetectionResult {
  const normalizedText = text.toLowerCase().replace(/[إأآ]/g, 'ا');

  for (const pattern of EMERGENCY_PATTERNS) {
    const keywordMatch = pattern.keywords.some(kw => normalizedText.includes(kw));

    if (keywordMatch) {
      if (pattern.combinedWith) {
        const comboMatch = pattern.combinedWith.some(kw => normalizedText.includes(kw));
        if (!comboMatch && pattern.level === 'emergency') {
          return buildResult(pattern, 'urgent');
        }
      }

      return buildResult(pattern, pattern.level);
    }
  }

  return {
    isEmergency: false,
    isUrgent: false,
    detectedPattern: null,
    triage: null,
    emergencyMessage: null,
  };
}

function buildResult(pattern: EmergencyPattern, level: TriageLevel): EmergencyDetectionResult {
  const triageConfig: Record<TriageLevel, Omit<TriageResult, 'specialist' | 'timeframe'>> = {
    emergency: { level: 'emergency', labelAr: 'حالة طوارئ', icon: '🚨', color: '#DC2626' },
    urgent: { level: 'urgent', labelAr: 'حالة عاجلة', icon: '⚠️', color: '#D97706' },
    routine: { level: 'routine', labelAr: 'موعد روتيني', icon: '📋', color: '#0284C7' },
    self_care: { level: 'self_care', labelAr: 'عناية منزلية', icon: '🏠', color: '#059669' },
  };

  const emergencyMessage = level === 'emergency'
    ? `🚨 تنبيه طوارئ 🚨\n\n${pattern.condition}\n\n${pattern.instruction}\n\n📞 اتصل بالإسعاف: ١١٢`
    : `⚠️ حالة تستدعي الانتباه\n\n${pattern.condition}\n\n${pattern.instruction}`;

  return {
    isEmergency: level === 'emergency',
    isUrgent: level === 'urgent',
    detectedPattern: pattern,
    triage: {
      ...triageConfig[level],
      timeframe: level === 'emergency' ? 'فوراً' : level === 'urgent' ? 'خلال ساعات' : undefined,
    },
    emergencyMessage,
  };
}
