import { Relation } from '../types';

export type Lang = 'en' | 'ar';

export const LANGS: { value: Lang; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'ar', label: 'ع' },
];

type Dict = {
  appTitle: string;
  appSubtitle: string;
  fromPhone: string;
  newContact: string;
  switchTo: string;

  callThisWeek: string;
  thisWeek: string;
  emptySuggestion: string;
  callNow: string;
  markCalled: string;

  call: string;
  allContactsHeading: string;
  emptyTitle: string;
  emptyBody: string;

  // Form
  cancel: string;
  save: string;
  editContact: string;
  newContactTitle: string;
  fieldName: string;
  fieldPhone: string;
  fieldRelation: string;
  fieldNotes: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  notesPlaceholder: string;
  resetLastCalled: string;
  deleteContact: string;
  missingInfoTitle: string;
  missingInfoBody: string;
  deletePromptTitle: string;
  deletePromptBody: (name: string) => string;
  deleteConfirm: string;

  // Picker
  pickFromPhone: string;
  searchPlaceholder: string;
  loadingContacts: string;
  permDenied: string;
  loadFailed: string;
  noDeviceContacts: string;
  noMatches: string;

  // Relation labels
  relations: Record<Relation, string>;

  // Time descriptions
  neverCalled: string;
  calledToday: string;
  calledYesterday: string;
  calledDaysAgo: (n: number) => string;
  calledWeeksAgo: (n: number) => string;
  calledMonthsAgo: (n: number) => string;
  calledYearsAgo: (n: number) => string;

  // Notification
  notifTitle: string;
  notifBody: string;
};

const en: Dict = {
  appTitle: 'Family Ties',
  appSubtitle: 'صلة الرحم',
  fromPhone: 'From phone',
  newContact: '+ New',
  switchTo: 'العربية',

  callThisWeek: 'Call this week',
  thisWeek: 'This week',
  emptySuggestion: 'Add a relative or friend to start receiving suggestions.',
  callNow: 'Call now',
  markCalled: 'Mark as called',

  call: 'Call',
  allContactsHeading: 'All contacts · oldest call first',
  emptyTitle: 'No contacts yet',
  emptyBody:
    'Tap "+ New" to add a relative manually, or "From phone" to import from your contacts.',

  cancel: 'Cancel',
  save: 'Save',
  editContact: 'Edit contact',
  newContactTitle: 'New contact',
  fieldName: 'Name',
  fieldPhone: 'Phone',
  fieldRelation: 'Relation',
  fieldNotes: 'Notes (optional)',
  namePlaceholder: 'e.g. Uncle Ahmad',
  phonePlaceholder: '+966 5x xxx xxxx',
  notesPlaceholder: 'Birthday, things to ask about, etc.',
  resetLastCalled: 'Reset last-called date',
  deleteContact: 'Delete contact',
  missingInfoTitle: 'Missing info',
  missingInfoBody: 'Name and phone are required.',
  deletePromptTitle: 'Delete contact?',
  deletePromptBody: (name) =>
    `${name} will be removed. This cannot be undone.`,
  deleteConfirm: 'Delete',

  pickFromPhone: 'Pick from phone',
  searchPlaceholder: 'Search name or number',
  loadingContacts: 'Loading contacts…',
  permDenied: 'Contacts permission was denied.',
  loadFailed: 'Failed to load contacts.',
  noDeviceContacts: 'No contacts on this device.',
  noMatches: 'No matches.',

  relations: {
    parent: 'Parent',
    child: 'Child',
    sibling: 'Sibling',
    grandparent: 'Grandparent',
    'aunt-uncle': 'Aunt / Uncle',
    cousin: 'Cousin',
    'other-family': 'Other family',
    friend: 'Friend',
  },

  neverCalled: 'Never called',
  calledToday: 'Called today',
  calledYesterday: 'Called yesterday',
  calledDaysAgo: (n) => `Called ${n} days ago`,
  calledWeeksAgo: (n) => (n === 1 ? 'Called 1 week ago' : `Called ${n} weeks ago`),
  calledMonthsAgo: (n) => (n === 1 ? 'Called 1 month ago' : `Called ${n} months ago`),
  calledYearsAgo: (n) => (n === 1 ? 'Called 1 year ago' : `Called ${n} years ago`),

  notifTitle: 'Maintain your ties of kinship',
  notifBody: 'Open Family Ties to see who to call this week.',
};

const ar: Dict = {
  appTitle: 'صِلة الرحم',
  appSubtitle: 'Family Ties',
  fromPhone: 'من الهاتف',
  newContact: '+ جديد',
  switchTo: 'English',

  callThisWeek: 'اتصل هذا الأسبوع',
  thisWeek: 'هذا الأسبوع',
  emptySuggestion: 'أضف قريباً أو صديقاً لتبدأ تلقي الاقتراحات.',
  callNow: 'اتصل الآن',
  markCalled: 'تم الاتصال',

  call: 'اتصال',
  allContactsHeading: 'جميع جهات الاتصال · الأقدم أولاً',
  emptyTitle: 'لا توجد جهات اتصال بعد',
  emptyBody:
    'اضغط "+ جديد" لإضافة قريب يدوياً، أو "من الهاتف" لاستيراد من جهات اتصالك.',

  cancel: 'إلغاء',
  save: 'حفظ',
  editContact: 'تعديل جهة اتصال',
  newContactTitle: 'جهة اتصال جديدة',
  fieldName: 'الاسم',
  fieldPhone: 'رقم الهاتف',
  fieldRelation: 'صلة القرابة',
  fieldNotes: 'ملاحظات (اختياري)',
  namePlaceholder: 'مثال: العم أحمد',
  phonePlaceholder: '+966 5x xxx xxxx',
  notesPlaceholder: 'تاريخ الميلاد، أمور للسؤال عنها...',
  resetLastCalled: 'إعادة تعيين تاريخ آخر اتصال',
  deleteContact: 'حذف جهة الاتصال',
  missingInfoTitle: 'معلومات ناقصة',
  missingInfoBody: 'الاسم ورقم الهاتف مطلوبان.',
  deletePromptTitle: 'حذف جهة الاتصال؟',
  deletePromptBody: (name) => `سيتم حذف ${name}. لا يمكن التراجع عن هذا.`,
  deleteConfirm: 'حذف',

  pickFromPhone: 'اختر من الهاتف',
  searchPlaceholder: 'ابحث بالاسم أو الرقم',
  loadingContacts: 'جاري التحميل…',
  permDenied: 'تم رفض إذن الوصول إلى جهات الاتصال.',
  loadFailed: 'فشل تحميل جهات الاتصال.',
  noDeviceContacts: 'لا توجد جهات اتصال على هذا الجهاز.',
  noMatches: 'لا توجد نتائج.',

  relations: {
    parent: 'والد / والدة',
    child: 'ابن / ابنة',
    sibling: 'أخ / أخت',
    grandparent: 'جد / جدة',
    'aunt-uncle': 'عم / عمة / خال / خالة',
    cousin: 'ابن العم / الخال',
    'other-family': 'قريب آخر',
    friend: 'صديق',
  },

  neverCalled: 'لم يتم الاتصال',
  calledToday: 'تم الاتصال اليوم',
  calledYesterday: 'تم الاتصال أمس',
  calledDaysAgo: (n) => `قبل ${n} أيام`,
  calledWeeksAgo: (n) => (n === 1 ? 'قبل أسبوع' : `قبل ${n} أسابيع`),
  calledMonthsAgo: (n) => (n === 1 ? 'قبل شهر' : `قبل ${n} أشهر`),
  calledYearsAgo: (n) => (n === 1 ? 'قبل سنة' : `قبل ${n} سنوات`),

  notifTitle: 'صِل رحمك',
  notifBody: 'افتح التطبيق لمعرفة من تتصل به هذا الأسبوع.',
};

export const STRINGS: Record<Lang, Dict> = { en, ar };

export type T = Dict;
