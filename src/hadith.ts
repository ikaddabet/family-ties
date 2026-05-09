import { Lang } from './i18n/strings';

export type Reminder = {
  text: string;
  source: string;
};

const EN: Reminder[] = [
  {
    text: 'Whoever wishes for his provision to be increased and his lifespan to be extended, let him uphold the ties of kinship.',
    source: 'Bukhari & Muslim',
  },
  {
    text: 'The one who maintains a relationship with his relatives only because they maintain a relationship with him is not truly upholding the ties of kinship. The one who truly upholds those ties is the one who does so even when others have severed it.',
    source: 'Bukhari',
  },
  {
    text: 'The bond of kinship is suspended from the Throne, saying: whoever upholds me, Allah upholds him; whoever severs me, Allah severs him.',
    source: 'Bukhari & Muslim',
  },
  {
    text: 'There is no sin more deserving of having punishment hastened in this world, in addition to what is reserved in the hereafter, than oppression and severing the ties of kinship.',
    source: 'Abu Dawud, Tirmidhi',
  },
  {
    text: 'The merciful are shown mercy by the Most Merciful. Show mercy to those on earth, and the One above the heavens will show mercy to you.',
    source: 'Abu Dawud, Tirmidhi',
  },
  {
    text: 'Worship Allah and do not associate anything with Him, and be good to parents, relatives, orphans, the needy, the close neighbour, the distant neighbour...',
    source: 'Qur’an 4:36',
  },
];

const AR: Reminder[] = [
  {
    text: 'مَن سَرَّهُ أن يُبسَطَ له في رزقه، ويُنسأَ له في أثره، فليصِل رَحِمَه.',
    source: 'البخاري ومسلم',
  },
  {
    text: 'ليس الواصلُ بالمكافئ، ولكنَّ الواصل الذي إذا قطعتْ رَحِمُه وَصَلها.',
    source: 'البخاري',
  },
  {
    text: 'الرَّحِمُ معلَّقةٌ بالعرش، تقول: مَن وَصَلني وَصَله الله، ومن قطعَني قطعَه الله.',
    source: 'البخاري ومسلم',
  },
  {
    text: 'ما من ذنبٍ أجدرُ أن يُعجِّلَ اللهُ لصاحبه العقوبةَ في الدنيا، مع ما يدَّخر له في الآخرة، من البَغي وقطيعة الرَّحِم.',
    source: 'أبو داود والترمذي',
  },
  {
    text: 'الراحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء.',
    source: 'أبو داود والترمذي',
  },
  {
    text: 'وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا ۖ وَبِالْوَالِدَيْنِ إِحْسَانًا وَبِذِي الْقُرْبَىٰ وَالْيَتَامَىٰ وَالْمَسَاكِينِ...',
    source: 'النساء: 36',
  },
];

// Pick by week-of-year so the reminder rotates predictably.
export function pickReminder(lang: Lang, now: Date = new Date()): Reminder {
  const start = new Date(now.getFullYear(), 0, 1);
  const week = Math.floor(
    (now.getTime() - start.getTime()) / (7 * 24 * 60 * 60 * 1000),
  );
  const list = lang === 'ar' ? AR : EN;
  return list[week % list.length];
}
