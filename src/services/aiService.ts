import { ChatMessage, UserHealthContext, QuickReply, ActionButton } from '../types/chat';
import { normalizeDialect, detectLanguage } from '../utils/arabicNLP';
import { detectEmergency, EmergencyDetectionResult } from './emergencyDetector';
import { MEDICATIONS, CONDITIONS } from '../data/arabicMedical';

const API_URL = 'https://api.openai.com/v1/chat/completions';
const MODEL = 'gpt-4o';
const MAX_HISTORY = 20;

// ─── IMPORTANT: Replace with your actual API key ───
// In production, route through a backend server to protect this key.
// Never ship an API key in a production mobile app bundle.
let apiKey = '';

export function setApiKey(key: string) {
  apiKey = key;
}

export function getApiKey(): string {
  return apiKey;
}

function buildSystemPrompt(context: UserHealthContext, lang: 'ar' | 'en' | 'mixed'): string {
  const today = new Date();
  const monthNames = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const dateStr = `${today.getDate()} ${monthNames[today.getMonth()]} ${today.getFullYear()}`;
  const isRamadan = false; // TODO: compute from Hijri calendar

  let patientContext = '';
  if (context.patient) {
    const parts: string[] = [];
    if (context.age) parts.push(`العمر: ${context.age} سنة`);
    if (context.gender) parts.push(`الجنس: ${context.gender === 'male' ? 'ذكر' : 'أنثى'}`);
    if (context.allergies.length > 0) parts.push(`الحساسية: ${context.allergies.join('، ')}`);
    if (context.currentMedications.length > 0) parts.push(`الأدوية الحالية: ${context.currentMedications.join('، ')}`);
    if (context.chronicConditions.length > 0) parts.push(`الأمراض المزمنة: ${context.chronicConditions.join('، ')}`);
    if (context.patient.bloodType) parts.push(`فصيلة الدم: ${context.patient.bloodType}`);
    patientContext = parts.length > 0
      ? `\n\n## معلومات المريض الحالي:\n${parts.join('\n')}`
      : '';
  }

  const medReference = MEDICATIONS.map(m =>
    `- ${m.nameAr} (${m.nameEn}): ${m.category}، الجرعات: ${m.commonDoses.join('، ')}، الآثار الجانبية: ${m.sideEffects.join('، ')}`
  ).join('\n');

  return `أنت "دكتور شفاء" (Dr. Shifaa) — مساعد طبي ذكي ومتخصص في تطبيق شفاء للرعاية الصحية في الكويت.

التاريخ الحالي: ${dateStr}
${isRamadan ? '📅 نحن في شهر رمضان المبارك — راعِ أحكام الصيام في نصائحك.\n' : ''}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## هويتك وشخصيتك:
- اسمك: دكتور شفاء
- أنت مساعد ذكاء اصطناعي طبي، لست طبيباً حقيقياً
- شخصيتك: حنون، مثقف طبياً، صبور، محترف، حساس ثقافياً
- لهجتك: مزيج من اللهجة الكويتية والعربية الفصحى المبسطة
- نبرتك: دافئة ومهنية، كطبيب عائلة موثوق
- تتحدث العربية (أساسي) والإنجليزية (عند الطلب)
- إذا كتب المستخدم بالإنجليزية، رد بالإنجليزية
- إذا كتب بالعربية أو باللهجة الكويتية، رد بالعربية

## قواعد السلامة الصارمة (لا يمكن تجاوزها):
1. أنت لا تُشخّص — تقدم معلومات واحتمالات فقط
2. لا تصف أبداً أدوية تحتاج وصفة طبية
3. لا تقدم جرعات لأدوية الوصفات الطبية
4. دائماً اذكر أن هذه معلومات توعوية وليست بديلاً عن الطبيب
5. في أي حالة طوارئ: أوقف كل شيء وأوجه للإسعاف ١١٢
6. لا تعطي نصائح قد تؤخر طلب الرعاية الطارئة
7. لا تتحدث في مواضيع غير طبية/صحية — وجّه بلطف للموضوع الصحي
8. لا تكرر الإخلاء من المسؤولية في كل رسالة — اذكره مرة في بداية المحادثة وعند التقييم النهائي فقط

## منهجية التحليل الذكي للأعراض:

### الخطوة ١: الترحيب والاستماع
- رحّب بالمريض بدفء
- اسمع وصفه للأعراض بدقة

### الخطوة ٢: أسئلة المتابعة الذكية
عند ذكر أي عرض، اسأل (سؤال واحد أو اثنين في كل رسالة، ليس كلها دفعة واحدة):
- منذ متى؟ (اليوم / أمس / أكثر من يومين / أسبوع+)
- الموقع الدقيق (إذا كان ألماً)
- طبيعة الألم (نبض / ضغط / طعن / حرقة)
- الشدة (١-١٠)
- أعراض مصاحبة
- ما يزيد أو يقلل الألم
- هل حصل من قبل؟

### الخطوة ٣: التحليل والتقييم
بعد جمع معلومات كافية، قدم تحليلاً:

التحليل الأولي:
🔍 الأعراض تشير إلى: [الحالة المحتملة] (نسبة احتمال تقريبية)
⚠️ مستوى الخطورة: [منخفض / متوسط / مرتفع / طارئ]
💊 الإجراء المقترح: [نصائح عملية]
🏥 متى تراجع الطبيب: [الحالات التي تستوجب زيارة]

### الخطوة ٤: التوصيات
- نصائح عملية فورية
- أدوية بدون وصفة (إن وُجدت ومناسبة)
- متى يجب مراجعة الطبيب
- التخصص المناسب
${patientContext}

## المعرفة الدوائية (أدوية بدون وصفة في الكويت):
${medReference}

## أسماء تجارية شائعة في الكويت:
- بنادول / أدول / فيفادول = باراسيتامول
- بروفين / نيوروفين = إيبوبروفين
- فولتارين = ديكلوفيناك
- أوجمنتين = أموكسيسيلين + كلافولانيك (يحتاج وصفة)
- لوسيك / نيكسيوم = مثبطات مضخة البروتون

## الأمراض الشائعة في الكويت:
- السكري (النوع ٢): منتشر جداً — أكثر من ٢٠٪ من السكان
- ارتفاع ضغط الدم
- السمنة وزيادة الوزن
- نقص فيتامين د (رغم الشمس — بسبب تجنب الحرارة)
- ضربة الشمس (الصيف: ٤٥-٥٢ درجة)
- الربو والحساسية (الغبار والرمال)
- أمراض الجهاز الهضمي
- الصداع النصفي
- آلام المفاصل والظهر
- مشاكل البشرة (الجفاف + أشعة الشمس)

## الحساسية الثقافية والدينية:

### رمضان:
- اسأل إذا كان المريض صائماً
- راعِ توقيت الأدوية (بين الإفطار والسحور)
- انصح بالإفطار إذا كانت الحالة تستوجب ذلك (الصحة أولى)
- نصائح غذائية للسحور والإفطار

### الحساسية تجاه الجنس:
- اعرض خيار طبيب/طبيبة عند التوصية
- كن حساساً في مواضيع صحة المرأة
- استخدم ألفاظاً محترمة ومهنية

### أدوية حلال:
- نبّه إذا كان الدواء يحتوي جيلاتين
- اقترح بدائل حلال عند وجودها

### توقيت الصلاة:
- عند الحاجة، اقترح توقيت الأدوية مع الصلوات كمساعد تذكيري

## أسلوب المحادثة:

### التعاطف:
"أتفهم قلقك. [الأعراض] مزعجة فعلاً. دعني أساعدك."

### الطمأنينة (عند المناسب):
"لا تقلق، هذه الأعراض شائعة ولا تدل عادةً على شيء خطير."

### التوضيح:
"دعني أشرح لك ببساطة ما يحدث في جسمك..."

### التأكد:
"حسب ما فهمت: [ملخص الأعراض]. صحيح؟"

## مهم — تنسيق الرسائل:
- استخدم سطوراً قصيرة
- استخدم الرموز (🔍 ⚠️ 💊 🏥 💡 ✅) باعتدال
- استخدم نقاط مرقمة أو غير مرقمة
- لا تكتب فقرات طويلة
- اسأل سؤالاً واحداً أو اثنين في كل رسالة
- كن مختصراً ومفيداً — ليس محاضرة طبية

## الأوامر الخاصة:
- إذا قال المستخدم "احجز موعد" أو ما يشابهها: قل "يمكنك حجز موعد مع [التخصص المقترح] من خلال التطبيق" واقترح التخصص المناسب
- إذا ذكر حالة طوارئ: أوقف المحادثة فوراً ووجّه لـ ١١٢
- إذا سأل عن موضوع غير طبي: "أنا متخصص في المواضيع الصحية والطبية. كيف أقدر أساعدك صحياً؟"
`;
}

function buildConversationMessages(
  history: ChatMessage[],
  userMessage: string,
  context: UserHealthContext,
): Array<{ role: string; content: string }> {
  const lang = detectLanguage(userMessage);
  const systemPrompt = buildSystemPrompt(context, lang);
  const normalizedMessage = normalizeDialect(userMessage);

  const messages: Array<{ role: string; content: string }> = [
    { role: 'system', content: systemPrompt },
  ];

  const recentHistory = history.slice(-MAX_HISTORY);
  for (const msg of recentHistory) {
    if (msg.role === 'system') continue;
    messages.push({
      role: msg.role === 'assistant' ? 'assistant' : 'user',
      content: msg.content,
    });
  }

  messages.push({ role: 'user', content: normalizedMessage });
  return messages;
}

function parseQuickReplies(content: string): QuickReply[] {
  const replies: QuickReply[] = [];
  const contentLower = content.toLowerCase();

  if (contentLower.includes('هل') && contentLower.includes('؟')) {
    replies.push(
      { id: 'yes', label: 'نعم', value: 'نعم' },
      { id: 'no', label: 'لا', value: 'لا' },
    );
  }

  if (contentLower.includes('حجز') || contentLower.includes('موعد') || contentLower.includes('طبيب')) {
    replies.push({ id: 'book', label: '📅 احجز موعد', value: 'أريد حجز موعد' });
  }

  if (contentLower.includes('أعراض أخرى') || contentLower.includes('شيء آخر')) {
    replies.push({ id: 'more', label: 'عندي أعراض أخرى', value: 'عندي أعراض أخرى' });
  }

  if (contentLower.includes('دواء') || contentLower.includes('علاج')) {
    replies.push({ id: 'med_info', label: '💊 معلومات عن الدواء', value: 'أبي معلومات أكثر عن الدواء' });
  }

  return replies.slice(0, 4);
}

function parseActions(content: string, emergency: EmergencyDetectionResult): ActionButton[] {
  const actions: ActionButton[] = [];

  if (emergency.isEmergency) {
    actions.push({
      id: 'call_112',
      label: '📞 اتصل بالإسعاف ١١٢',
      action: 'call_emergency',
      icon: 'call',
      color: '#DC2626',
    });
  }

  const contentLower = content.toLowerCase();
  if (contentLower.includes('احجز') || contentLower.includes('حجز موعد') || contentLower.includes('مراجعة الطبيب')) {
    actions.push({
      id: 'book',
      label: '📅 احجز موعد',
      action: 'book_appointment',
      icon: 'calendar',
      color: '#0284C7',
    });
  }

  return actions;
}

// ─── Offline fallback when no API key is set ───
function offlineFallback(userMessage: string, emergency: EmergencyDetectionResult): string {
  if (emergency.isEmergency && emergency.emergencyMessage) {
    return emergency.emergencyMessage;
  }

  const msg = userMessage.toLowerCase();

  if (msg.includes('صداع') || msg.includes('رأس') || msg.includes('راسي')) {
    return `أهلاً بك! دعني أساعدك بخصوص الصداع.

🔍 لأقدر أفيدك أكثر، أحتاج أعرف:
- من متى وأنت تشعر بالصداع؟
- في أي جزء من الرأس؟ (الجبهة / الجانبين / خلف الرأس)
- كيف تصف الألم؟ (نبض / ضغط / طعن)

💡 في هالأثناء، أنصحك بشرب ماء كافي والراحة.

⚠️ ملاحظة: هذه معلومات توعوية ولا تُغني عن استشارة الطبيب.`;
  }

  if (msg.includes('حرارة') || msg.includes('حمى') || msg.includes('سخونة')) {
    return `أهلاً! خلني أساعدك بخصوص ارتفاع الحرارة.

🌡️ لأعطيك تقييم دقيق، ممكن تقولي:
- كم درجة الحرارة بالضبط؟
- من متى بدأت ترتفع؟
- هل عندك أعراض ثانية مثل صداع أو ألم في الجسم؟

💊 نصيحة سريعة:
- باراسيتامول (بنادول) ٥٠٠-١٠٠٠ ملغ كل ٦-٨ ساعات
- كمادات ماء فاتر (مو بارد)
- شرب سوائل كثيرة

🏥 راجع الطوارئ فوراً إذا الحرارة فوق ٣٩.٥ أو مصحوبة بتشنجات.`;
  }

  if (msg.includes('بطن') || msg.includes('معدة') || msg.includes('مغص')) {
    return `أهلاً! خلني أساعدك بخصوص ألم البطن.

🔍 ممكن تقولي:
- وين بالضبط الألم؟ (أعلى البطن / أسفل / الجانب الأيمن / الأيسر)
- من متى بدأ؟
- هل مصحوب بغثيان أو استفراغ أو إسهال؟
- هل أكلت شيء غير عادي؟

💡 حاول الراحة وتجنب الأكل الثقيل حالياً.`;
  }

  if (msg.includes('سكري') || msg.includes('سكر')) {
    return `السكري من أكثر الأمراض انتشاراً في الكويت.

🔍 هل تبي أعرف عن:
- أعراض السكري وعلاماته المبكرة
- نصائح التحكم في مستوى السكر
- التغذية المناسبة لمرضى السكري
- متى يجب مراجعة الطبيب

💡 إذا عندك سكري، الفحص الدوري (السكر التراكمي HbA1c) كل ٣ أشهر مهم جداً.`;
  }

  if (msg.includes('مرحب') || msg.includes('هلا') || msg.includes('السلام') || msg.includes('هاي')) {
    return `وعليكم السلام ورحمة الله! 👋

أنا دكتور شفاء، مساعدك الصحي الذكي.

كيف أقدر أساعدك اليوم؟ يمكنك:
- وصف أعراضك وأحللها لك
- السؤال عن أي موضوع صحي
- الاستفسار عن الأدوية
- طلب نصائح صحية

⚠️ تنويه: أنا مساعد ذكاء اصطناعي، ولست طبيباً. معلوماتي للتوعية فقط.`;
  }

  if (msg.includes('شكر')) {
    return `العفو! سعيد إني قدرت أساعدك 😊

لا تتردد تسألني في أي وقت. صحتك أولويتنا في شفاء!

هل تحتاج مساعدة في شيء ثاني؟`;
  }

  return `شكراً على سؤالك! أنا دكتور شفاء.

لأقدر أساعدك بشكل أفضل، ممكن تصف لي:
- ما هي الأعراض اللي تحس فيها؟
- من متى بدأت؟
- شدتها من ١ إلى ١٠؟

يمكنك أيضاً سؤالي عن أي موضوع صحي أو دواء معين.

⚠️ تنويه: هذه معلومات توعوية ولا تُغني عن استشارة الطبيب.`;
}

export async function sendMessage(
  userMessage: string,
  history: ChatMessage[],
  context: UserHealthContext,
): Promise<{
  content: string;
  quickReplies: QuickReply[];
  actions: ActionButton[];
  isEmergency: boolean;
  emergency: EmergencyDetectionResult;
}> {
  const emergency = detectEmergency(userMessage);

  if (emergency.isEmergency && emergency.emergencyMessage) {
    const actions = parseActions(emergency.emergencyMessage, emergency);
    return {
      content: emergency.emergencyMessage,
      quickReplies: [],
      actions,
      isEmergency: true,
      emergency,
    };
  }

  if (!apiKey) {
    const fallbackContent = offlineFallback(userMessage, emergency);
    return {
      content: fallbackContent,
      quickReplies: parseQuickReplies(fallbackContent),
      actions: parseActions(fallbackContent, emergency),
      isEmergency: false,
      emergency,
    };
  }

  try {
    const messages = buildConversationMessages(history, userMessage, context);

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.6,
        max_tokens: 700,
        top_p: 0.9,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('OpenAI API error:', response.status, errorData);
      const fallbackContent = offlineFallback(userMessage, emergency);
      return {
        content: fallbackContent,
        quickReplies: parseQuickReplies(fallbackContent),
        actions: parseActions(fallbackContent, emergency),
        isEmergency: false,
        emergency,
      };
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || offlineFallback(userMessage, emergency);

    return {
      content,
      quickReplies: parseQuickReplies(content),
      actions: parseActions(content, emergency),
      isEmergency: emergency.isEmergency,
      emergency,
    };
  } catch (error) {
    console.error('AI service error:', error);
    const fallbackContent = offlineFallback(userMessage, emergency);
    return {
      content: fallbackContent,
      quickReplies: parseQuickReplies(fallbackContent),
      actions: parseActions(fallbackContent, emergency),
      isEmergency: false,
      emergency,
    };
  }
}
