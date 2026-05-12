export interface ArabicSymptom {
  id: string;
  name: string;
  bodyPart: string;
  severity: 'mild' | 'moderate' | 'severe';
  relatedConditions: string[];
  recommendedSpecialty: string;
}

export interface ArabicMedication {
  id: string;
  nameAr: string;
  nameEn: string;
  category: string;
  commonDoses: string[];
  sideEffects: string[];
}

export interface ArabicCondition {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  specialist: string;
  urgency: 'routine' | 'soon' | 'urgent' | 'emergency';
}

export const BODY_PARTS = [
  { id: 'head', label: 'الرأس', icon: '🧠', symptoms: ['s1', 's2', 's3', 's4', 's5'] },
  { id: 'chest', label: 'الصدر', icon: '🫀', symptoms: ['s6', 's7', 's8', 's9'] },
  { id: 'abdomen', label: 'البطن', icon: '🫃', symptoms: ['s10', 's11', 's12', 's13'] },
  { id: 'back', label: 'الظهر', icon: '🦴', symptoms: ['s14', 's15'] },
  { id: 'arms', label: 'الذراعان', icon: '💪', symptoms: ['s16', 's17'] },
  { id: 'legs', label: 'الساقان', icon: '🦵', symptoms: ['s18', 's19', 's20'] },
  { id: 'skin', label: 'الجلد', icon: '🫱', symptoms: ['s21', 's22', 's23'] },
  { id: 'general', label: 'عام', icon: '🌡️', symptoms: ['s24', 's25', 's26', 's27'] },
];

export const SYMPTOMS: ArabicSymptom[] = [
  { id: 's1', name: 'صداع', bodyPart: 'head', severity: 'mild', relatedConditions: ['c1', 'c2'], recommendedSpecialty: 'الأمراض العصبية' },
  { id: 's2', name: 'دوار وإغماء', bodyPart: 'head', severity: 'moderate', relatedConditions: ['c2', 'c3'], recommendedSpecialty: 'الطب العام' },
  { id: 's3', name: 'ألم في الأذن', bodyPart: 'head', severity: 'mild', relatedConditions: ['c4'], recommendedSpecialty: 'أمراض الأنف والأذن والحنجرة' },
  { id: 's4', name: 'احتقان الأنف', bodyPart: 'head', severity: 'mild', relatedConditions: ['c5'], recommendedSpecialty: 'الطب العام' },
  { id: 's5', name: 'ضعف البصر', bodyPart: 'head', severity: 'moderate', relatedConditions: ['c6'], recommendedSpecialty: 'طب العيون' },
  { id: 's6', name: 'ألم في الصدر', bodyPart: 'chest', severity: 'severe', relatedConditions: ['c7', 'c8'], recommendedSpecialty: 'أمراض القلب' },
  { id: 's7', name: 'ضيق في التنفس', bodyPart: 'chest', severity: 'severe', relatedConditions: ['c8', 'c9'], recommendedSpecialty: 'أمراض الصدر' },
  { id: 's8', name: 'خفقان القلب', bodyPart: 'chest', severity: 'moderate', relatedConditions: ['c7'], recommendedSpecialty: 'أمراض القلب' },
  { id: 's9', name: 'سعال مستمر', bodyPart: 'chest', severity: 'mild', relatedConditions: ['c9', 'c10'], recommendedSpecialty: 'أمراض الصدر' },
  { id: 's10', name: 'ألم في البطن', bodyPart: 'abdomen', severity: 'moderate', relatedConditions: ['c11', 'c12'], recommendedSpecialty: 'الجهاز الهضمي' },
  { id: 's11', name: 'غثيان وقيء', bodyPart: 'abdomen', severity: 'mild', relatedConditions: ['c11', 'c13'], recommendedSpecialty: 'الطب العام' },
  { id: 's12', name: 'إسهال', bodyPart: 'abdomen', severity: 'mild', relatedConditions: ['c13', 'c14'], recommendedSpecialty: 'الجهاز الهضمي' },
  { id: 's13', name: 'إمساك', bodyPart: 'abdomen', severity: 'mild', relatedConditions: ['c14'], recommendedSpecialty: 'الجهاز الهضمي' },
  { id: 's14', name: 'آلام أسفل الظهر', bodyPart: 'back', severity: 'moderate', relatedConditions: ['c15'], recommendedSpecialty: 'جراحة العظام' },
  { id: 's15', name: 'تيبس الرقبة', bodyPart: 'back', severity: 'moderate', relatedConditions: ['c15', 'c16'], recommendedSpecialty: 'جراحة العظام' },
  { id: 's16', name: 'ألم في الكتف', bodyPart: 'arms', severity: 'mild', relatedConditions: ['c15'], recommendedSpecialty: 'جراحة العظام' },
  { id: 's17', name: 'تنميل في اليدين', bodyPart: 'arms', severity: 'moderate', relatedConditions: ['c16'], recommendedSpecialty: 'الأمراض العصبية' },
  { id: 's18', name: 'ألم في الركبة', bodyPart: 'legs', severity: 'moderate', relatedConditions: ['c17'], recommendedSpecialty: 'جراحة العظام' },
  { id: 's19', name: 'تورم القدمين', bodyPart: 'legs', severity: 'moderate', relatedConditions: ['c7', 'c18'], recommendedSpecialty: 'أمراض القلب' },
  { id: 's20', name: 'تشنجات الساق', bodyPart: 'legs', severity: 'mild', relatedConditions: ['c18'], recommendedSpecialty: 'الطب العام' },
  { id: 's21', name: 'طفح جلدي', bodyPart: 'skin', severity: 'mild', relatedConditions: ['c19'], recommendedSpecialty: 'الأمراض الجلدية' },
  { id: 's22', name: 'حكة جلدية', bodyPart: 'skin', severity: 'mild', relatedConditions: ['c19', 'c20'], recommendedSpecialty: 'الأمراض الجلدية' },
  { id: 's23', name: 'تغير لون الجلد', bodyPart: 'skin', severity: 'moderate', relatedConditions: ['c20'], recommendedSpecialty: 'الأمراض الجلدية' },
  { id: 's24', name: 'حمى وارتفاع حرارة', bodyPart: 'general', severity: 'moderate', relatedConditions: ['c5', 'c10'], recommendedSpecialty: 'الطب العام' },
  { id: 's25', name: 'إرهاق وتعب شديد', bodyPart: 'general', severity: 'mild', relatedConditions: ['c21', 'c22'], recommendedSpecialty: 'الطب العام' },
  { id: 's26', name: 'فقدان الشهية', bodyPart: 'general', severity: 'mild', relatedConditions: ['c22'], recommendedSpecialty: 'الطب العام' },
  { id: 's27', name: 'فقدان الوزن المفاجئ', bodyPart: 'general', severity: 'severe', relatedConditions: ['c22', 'c23'], recommendedSpecialty: 'الطب الباطني' },
];

export const CONDITIONS: ArabicCondition[] = [
  { id: 'c1', name: 'الصداع النصفي', description: 'صداع شديد يصيب جانباً من الرأس مع غثيان وحساسية للضوء', symptoms: ['s1', 's2'], specialist: 'الأمراض العصبية', urgency: 'routine' },
  { id: 'c2', name: 'انخفاض ضغط الدم', description: 'انخفاض مستوى ضغط الدم عن الطبيعي مما يسبب دواراً', symptoms: ['s1', 's2'], specialist: 'الطب العام', urgency: 'soon' },
  { id: 'c3', name: 'دوار الحركة', description: 'إحساس بالدوران والغثيان', symptoms: ['s2'], specialist: 'أمراض الأنف والأذن والحنجرة', urgency: 'routine' },
  { id: 'c4', name: 'التهاب الأذن الوسطى', description: 'التهاب بكتيري أو فيروسي في الأذن الوسطى', symptoms: ['s3'], specialist: 'أمراض الأنف والأذن والحنجرة', urgency: 'soon' },
  { id: 'c5', name: 'التهاب الجيوب الأنفية', description: 'التهاب في الجيوب الأنفية يسبب احتقاناً وألماً', symptoms: ['s4', 's24'], specialist: 'الطب العام', urgency: 'routine' },
  { id: 'c6', name: 'قصر النظر', description: 'صعوبة رؤية الأشياء البعيدة بوضوح', symptoms: ['s5'], specialist: 'طب العيون', urgency: 'routine' },
  { id: 'c7', name: 'أمراض القلب التاجية', description: 'ضيق في شرايين القلب قد يسبب آلاماً في الصدر', symptoms: ['s6', 's8', 's19'], specialist: 'أمراض القلب', urgency: 'urgent' },
  { id: 'c8', name: 'الاحتشاء القلبي', description: 'انسداد في أحد شرايين القلب - حالة طارئة', symptoms: ['s6', 's7'], specialist: 'أمراض القلب', urgency: 'emergency' },
  { id: 'c9', name: 'الربو', description: 'اضطراب مزمن في مجرى الهواء', symptoms: ['s7', 's9'], specialist: 'أمراض الصدر', urgency: 'soon' },
  { id: 'c10', name: 'الالتهاب الرئوي', description: 'عدوى تُصيب الرئتين وتسبب حمى وسعالاً', symptoms: ['s9', 's24'], specialist: 'أمراض الصدر', urgency: 'urgent' },
  { id: 'c11', name: 'قرحة المعدة', description: 'تقرحات مؤلمة في بطانة المعدة', symptoms: ['s10', 's11'], specialist: 'الجهاز الهضمي', urgency: 'soon' },
  { id: 'c12', name: 'التهاب الزائدة الدودية', description: 'التهاب في الزائدة الدودية - قد يكون حالة طارئة', symptoms: ['s10'], specialist: 'الجراحة العامة', urgency: 'emergency' },
  { id: 'c13', name: 'التهاب المعدة والأمعاء', description: 'عدوى معوية تسبب غثياناً وإسهالاً', symptoms: ['s11', 's12'], specialist: 'الطب العام', urgency: 'routine' },
  { id: 'c14', name: 'متلازمة القولون العصبي', description: 'اضطراب وظيفي في الأمعاء الغليظة', symptoms: ['s12', 's13'], specialist: 'الجهاز الهضمي', urgency: 'routine' },
  { id: 'c15', name: 'آلام العمود الفقري', description: 'ألم في العمود الفقري قد يمتد إلى الأطراف', symptoms: ['s14', 's15', 's16'], specialist: 'جراحة العظام', urgency: 'routine' },
  { id: 'c16', name: 'متلازمة النفق الرسغي', description: 'ضغط على العصب المتوسط في الرسغ', symptoms: ['s15', 's17'], specialist: 'الأمراض العصبية', urgency: 'routine' },
  { id: 'c17', name: 'التهاب المفاصل', description: 'التهاب وتورم في المفاصل', symptoms: ['s18'], specialist: 'جراحة العظام', urgency: 'routine' },
  { id: 'c18', name: 'دوالي الساقين', description: 'تضخم غير طبيعي في أوردة الساقين', symptoms: ['s19', 's20'], specialist: 'جراحة الأوعية الدموية', urgency: 'routine' },
  { id: 'c19', name: 'الأكزيما', description: 'التهاب جلدي مزمن يسبب حكة وجفافاً', symptoms: ['s21', 's22'], specialist: 'الأمراض الجلدية', urgency: 'routine' },
  { id: 'c20', name: 'الصدفية', description: 'مرض جلدي مزمن يُسبب بقعاً حمراء متقشرة', symptoms: ['s22', 's23'], specialist: 'الأمراض الجلدية', urgency: 'routine' },
  { id: 'c21', name: 'فقر الدم', description: 'نقص في خلايا الدم الحمراء أو الهيموجلوبين', symptoms: ['s25', 's26'], specialist: 'الطب الباطني', urgency: 'soon' },
  { id: 'c22', name: 'السكري', description: 'ارتفاع مستوى السكر في الدم', symptoms: ['s25', 's26', 's27'], specialist: 'الغدد الصماء', urgency: 'soon' },
  { id: 'c23', name: 'اضطرابات الغدة الدرقية', description: 'خلل في إفراز هرمونات الغدة الدرقية', symptoms: ['s25', 's27'], specialist: 'الغدد الصماء', urgency: 'soon' },
];

export const MEDICATIONS: ArabicMedication[] = [
  { id: 'm1', nameAr: 'باراسيتامول', nameEn: 'Paracetamol', category: 'مسكن', commonDoses: ['500mg', '1000mg'], sideEffects: ['نادر جداً عند الجرعات الطبيعية'] },
  { id: 'm2', nameAr: 'إيبوبروفين', nameEn: 'Ibuprofen', category: 'مضاد التهاب', commonDoses: ['200mg', '400mg', '600mg'], sideEffects: ['تهيج المعدة', 'تجنب على معدة فارغة'] },
  { id: 'm3', nameAr: 'أموكسيسيلين', nameEn: 'Amoxicillin', category: 'مضاد حيوي', commonDoses: ['250mg', '500mg', '875mg'], sideEffects: ['إسهال', 'طفح جلدي', 'غثيان'] },
  { id: 'm4', nameAr: 'أتورفاستاتين', nameEn: 'Atorvastatin', category: 'خافض كوليسترول', commonDoses: ['10mg', '20mg', '40mg', '80mg'], sideEffects: ['آلام عضلية', 'صداع'] },
  { id: 'm5', nameAr: 'ميتفورمين', nameEn: 'Metformin', category: 'علاج السكري', commonDoses: ['500mg', '850mg', '1000mg'], sideEffects: ['غثيان', 'إسهال', 'ألم بطني'] },
  { id: 'm6', nameAr: 'أملوديبين', nameEn: 'Amlodipine', category: 'خافض ضغط', commonDoses: ['5mg', '10mg'], sideEffects: ['صداع', 'تورم في القدمين', 'احمرار الوجه'] },
  { id: 'm7', nameAr: 'أوميبرازول', nameEn: 'Omeprazole', category: 'مثبط مضخة البروتون', commonDoses: ['20mg', '40mg'], sideEffects: ['صداع', 'إسهال', 'غثيان'] },
  { id: 'm8', nameAr: 'ليفوثيروكسين', nameEn: 'Levothyroxine', category: 'هرمون درقي', commonDoses: ['25mcg', '50mcg', '100mcg'], sideEffects: ['خفقان', 'تعرق عند جرعة زائدة'] },
  { id: 'm9', nameAr: 'سالبيوتامول', nameEn: 'Salbutamol', category: 'موسع قصبي', commonDoses: ['2mg', '4mg', 'بخاخ 100mcg'], sideEffects: ['رعشة', 'خفقان', 'صداع'] },
  { id: 'm10', nameAr: 'ديكلوفيناك', nameEn: 'Diclofenac', category: 'مضاد التهاب', commonDoses: ['25mg', '50mg', '75mg'], sideEffects: ['تهيج المعدة', 'تجنب في أمراض القلب'] },
  { id: 'm11', nameAr: 'فيتامين د', nameEn: 'Vitamin D3', category: 'فيتامين ومعادن', commonDoses: ['1000 IU', '2000 IU', '5000 IU'], sideEffects: ['نادر جداً'] },
  { id: 'm12', nameAr: 'أسبرين', nameEn: 'Aspirin', category: 'مضاد تجلط', commonDoses: ['75mg', '100mg', '325mg'], sideEffects: ['تهيج المعدة', 'نزيف'] },
];

export const AI_SUGGESTIONS = [
  { text: 'عندي صداع شديد', icon: '🤕' },
  { text: 'حرارتي مرتفعة', icon: '🤒' },
  { text: 'بطني يوجعني', icon: '😣' },
  { text: 'ما أقدر أنام', icon: '😴' },
  { text: 'وش أخذ للصداع؟', icon: '💊' },
  { text: 'نصائح للحر في الكويت', icon: '🌡️' },
  { text: 'كيف أخفض السكر؟', icon: '🩸' },
  { text: 'أعراض الضغط المرتفع', icon: '❤️' },
  { text: 'أنا صايم وعندي صداع', icon: '🌙' },
  { text: 'متى أروح الطوارئ؟', icon: '🚨' },
];

export const EMERGENCY_NUMBERS = {
  ambulance: '112',
  police: '112',
  fire: '112',
  poisonControl: '22620140',
  mentalHealth: '24621770',
};
