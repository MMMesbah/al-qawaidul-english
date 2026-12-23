import type { VerbEntry, VerbGroup, VerbGroupKey } from '../types/mushaf';

interface RawVerbTuple {
  readonly id: number;
  readonly bn: string;
  readonly forms: string;
  readonly meaning: string;
}

function cleanSpeakForms(forms: string): string {
  return forms
    .replace(/\(.*?\)/g, '')
    .replace(/\s*–\s*/g, ', ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildGroupItems(group: VerbGroupKey, raw: readonly RawVerbTuple[]): readonly VerbEntry[] {
  return raw.map((item) => ({
    id: item.id,
    banglaNumber: item.bn,
    group,
    forms: item.forms,
    speakText: cleanSpeakForms(item.forms),
    meaning: item.meaning
  }));
}

const GROUP_A_RAW: readonly RawVerbTuple[] = [
  { id: 1, bn: '১', forms: 'Cut – Cut – Cut', meaning: 'কাটা' },
  { id: 2, bn: '২', forms: 'Put – Put – Put', meaning: 'রাখা' },
  { id: 3, bn: '৩', forms: 'Shut – Shut – Shut', meaning: 'বন্ধ করা' },
  { id: 4, bn: '৪', forms: 'Hit – Hit – Hit', meaning: 'আঘাত করা' },
  { id: 5, bn: '৫', forms: 'Hurt – Hurt – Hurt', meaning: 'আঘাত দেওয়া' },
  { id: 6, bn: '৬', forms: 'Cost – Cost – Cost', meaning: 'খরচ হওয়া' },
  { id: 7, bn: '৭', forms: 'Let – Let – Let', meaning: 'অনুমতি দেওয়া' },
  { id: 8, bn: '৮', forms: 'Set – Set – Set', meaning: 'স্থাপন করা' },
  { id: 9, bn: '৯', forms: 'Spread – Spread – Spread', meaning: 'ছড়ানো' },
  { id: 10, bn: '১০', forms: 'Broadcast – Broadcast – Broadcast', meaning: 'সম্প্রচার করা' },
  { id: 11, bn: '১১', forms: 'Burst – Burst – Burst', meaning: 'ফেটে পড়া' },
  { id: 12, bn: '১২', forms: 'Cast – Cast – Cast', meaning: 'নিক্ষেপ করা' },
  { id: 13, bn: '১৩', forms: 'Quit – Quit – Quit', meaning: 'ত্যাগ করা' },
  { id: 14, bn: '১৪', forms: 'Split – Split – Split', meaning: 'চিরে ফেলা' },
  { id: 15, bn: '১৫', forms: 'Read (রিড) – Read (রেড) – Read (রেড)', meaning: 'পড়া' }
];

const GROUP_B_RAW: readonly RawVerbTuple[] = [
  { id: 16, bn: '১৬', forms: 'Bring – Brought – Brought', meaning: 'আনা' },
  { id: 17, bn: '১৭', forms: 'Buy – Bought – Bought', meaning: 'কেনা' },
  { id: 18, bn: '১৮', forms: 'Catch – Caught – Caught', meaning: 'ধরা' },
  { id: 19, bn: '১৯', forms: 'Fight – Fought – Fought', meaning: 'যুদ্ধ করা' },
  { id: 20, bn: '২০', forms: 'Seek – Sought – Sought', meaning: 'খোঁজা' },
  { id: 21, bn: '২১', forms: 'Teach – Taught – Taught', meaning: 'শেখানো' },
  { id: 22, bn: '২২', forms: 'Think – Thought – Thought', meaning: 'চিন্তা করা' },
  { id: 23, bn: '২৩', forms: 'Build – Built – Built', meaning: 'নির্মাণ করা' },
  { id: 24, bn: '২৪', forms: 'Send – Sent – Sent', meaning: 'পাঠানো' },
  { id: 25, bn: '২৫', forms: 'Spend – Spent – Spent', meaning: 'ব্যয় করা' },
  { id: 26, bn: '২৬', forms: 'Lend – Lent – Lent', meaning: 'ধার দেওয়া' },
  { id: 27, bn: '২৭', forms: 'Bend – Bent – Bent', meaning: 'বাঁকানো' },
  { id: 28, bn: '২৮', forms: 'Keep – Kept – Kept', meaning: 'রাখা' },
  { id: 29, bn: '২৯', forms: 'Sleep – Slept – Slept', meaning: 'ঘুমানো' },
  { id: 30, bn: '৩০', forms: 'Weep – Wept – Wept', meaning: 'কাঁদা' },
  { id: 31, bn: '৩১', forms: 'Sweep – Swept – Swept', meaning: 'ঝাড়ু দেওয়া' },
  { id: 32, bn: '৩২', forms: 'Feel – Felt – Felt', meaning: 'অনুভব করা' },
  { id: 33, bn: '৩৩', forms: 'Leave – Left – Left', meaning: 'ত্যাগ করা' },
  { id: 34, bn: '৩৪', forms: 'Meet – Met – Met', meaning: 'সাক্ষাৎ করা' },
  { id: 35, bn: '৩৫', forms: 'Lead – Led – Led', meaning: 'পরিচালনা করা' },
  { id: 36, bn: '৩৬', forms: 'Feed – Fed – Fed', meaning: 'খাওয়ানো' },
  { id: 37, bn: '৩৭', forms: 'Hold – Held – Held', meaning: 'ধরে রাখা' },
  { id: 38, bn: '৩৮', forms: 'Find – Found – Found', meaning: 'খুঁজে পাওয়া' },
  { id: 39, bn: '৩৯', forms: 'Bind – Bound – Bound', meaning: 'বাঁধা' },
  { id: 40, bn: '৪০', forms: 'Tell – Told – Told', meaning: 'বলা' },
  { id: 41, bn: '৪১', forms: 'Sell – Sold – Sold', meaning: 'বিক্রি করা' },
  { id: 42, bn: '৪২', forms: 'Pay – Paid – Paid', meaning: 'পরিশোধ করা' },
  { id: 43, bn: '৪৩', forms: 'Say – Said – Said', meaning: 'বলা' },
  { id: 44, bn: '৪৪', forms: 'Make – Made – Made', meaning: 'তৈরি করা' },
  { id: 45, bn: '৪৫', forms: 'Have/Has – Had – Had', meaning: 'থাকা' },
  { id: 46, bn: '৪৬', forms: 'Hear – Heard – Heard', meaning: 'শোনা' },
  { id: 47, bn: '৪৭', forms: 'Stand – Stood – Stood', meaning: 'দাঁড়ানো' },
  { id: 48, bn: '৪৮', forms: 'Understand – Understood – Understood', meaning: 'বোঝা' },
  { id: 49, bn: '৪৯', forms: 'Win – Won – Won', meaning: 'জয়লাভ করা' },
  { id: 50, bn: '৫০', forms: 'Lose – Lost – Lost', meaning: 'হারানো' }
];

const GROUP_C_RAW: readonly RawVerbTuple[] = [
  { id: 51, bn: '৫১', forms: 'Begin – Began – Begun', meaning: 'শুরু করা' },
  { id: 52, bn: '৫২', forms: 'Drink – Drank – Drunk', meaning: 'পান করা' },
  { id: 53, bn: '৫৩', forms: 'Ring – Rang – Rung', meaning: 'বাজানো' },
  { id: 54, bn: '৫৪', forms: 'Sing – Sang – Sung', meaning: 'গান গাওয়া' },
  { id: 55, bn: '৫৫', forms: 'Sink – Sank – Sunk', meaning: 'ডুবে যাওয়া' },
  { id: 56, bn: '৫৬', forms: 'Swim – Swam – Swum', meaning: 'সাঁতার কাটা' },
  { id: 57, bn: '৫৭', forms: 'Run – Ran – Run', meaning: 'দৌড়ানো' },
  { id: 58, bn: '৫৮', forms: 'Come – Came – Come', meaning: 'আসা' },
  { id: 59, bn: '৫৯', forms: 'Become – Became – Become', meaning: 'হওয়া' },
  { id: 60, bn: '৬০', forms: 'Break – Broke – Broken', meaning: 'ভাঙা' },
  { id: 61, bn: '৬১', forms: 'Speak – Spoke – Spoken', meaning: 'কথা বলা' },
  { id: 62, bn: '৬২', forms: 'Steal – Stole – Stolen', meaning: 'চুরি করা' },
  { id: 63, bn: '৬৩', forms: 'Choose – Chose – Chosen', meaning: 'পছন্দ করা' },
  { id: 64, bn: '৬৪', forms: 'Freeze – Froze – Frozen', meaning: 'জমে যাওয়া' },
  { id: 65, bn: '৬৫', forms: 'Wake – Woke – Woken', meaning: 'জাগা' },
  { id: 66, bn: '৬৬', forms: 'Write – Wrote – Written', meaning: 'লেখা' },
  { id: 67, bn: '৬৭', forms: 'Drive – Drove – Driven', meaning: 'চালানো' },
  { id: 68, bn: '৬৮', forms: 'Ride – Rode – Ridden', meaning: 'চড়া' },
  { id: 69, bn: '৬৯', forms: 'Rise – Rose – Risen', meaning: 'ওঠা' },
  { id: 70, bn: '৭০', forms: 'Arise – Arose – Arisen', meaning: 'উদয় হওয়া' },
  { id: 71, bn: '৭১', forms: 'Give – Gave – Given', meaning: 'দেওয়া' },
  { id: 72, bn: '৭২', forms: 'Forgive – Forgave – Forgiven', meaning: 'ক্ষমা করা' },
  { id: 73, bn: '৭৩', forms: 'Take – Took – Taken', meaning: 'নেওয়া' },
  { id: 74, bn: '৭৪', forms: 'Mistake – Mistook – Mistaken', meaning: 'ভুল করা' },
  { id: 75, bn: '৭৫', forms: 'Shake – Shook – Shaken', meaning: 'নাড়ানো' },
  { id: 76, bn: '৭৬', forms: 'Eat – Ate – Eaten', meaning: 'খাওয়া' },
  { id: 77, bn: '৭৭', forms: 'Fall – Fell – Fallen', meaning: 'পতিত হওয়া' },
  { id: 78, bn: '৭৮', forms: 'Beat – Beat – Beaten', meaning: 'প্রহার করা' },
  { id: 79, bn: '৭৯', forms: 'Bite – Bit – Bitten', meaning: 'কামড়ানো' },
  { id: 80, bn: '৮০', forms: 'Hide – Hid – Hidden', meaning: 'লুকানো' },
  { id: 81, bn: '৮১', forms: 'Forget – Forgot – Forgotten', meaning: 'ভুলে যাওয়া' },
  { id: 82, bn: '৮২', forms: 'Get – Got – Got/Gotten', meaning: 'পাওয়া' },
  { id: 83, bn: '৮৩', forms: 'Know – Knew – Known', meaning: 'জানা' },
  { id: 84, bn: '৮৪', forms: 'Grow – Grew – Grown', meaning: 'জন্মানো' },
  { id: 85, bn: '৮৫', forms: 'Throw – Threw – Thrown', meaning: 'নিক্ষেপ করা' }
];

const GROUP_D_RAW: readonly RawVerbTuple[] = [
  { id: 86, bn: '৮৬', forms: 'Fly – Flew – Flown', meaning: 'উড়া' },
  { id: 87, bn: '৮৭', forms: 'Blow – Blew – Blown', meaning: 'প্রবাহিত হওয়া' },
  { id: 88, bn: '৮৮', forms: 'Draw – Drew – Drawn', meaning: 'আঁকা/টানা' },
  { id: 89, bn: '৮৯', forms: 'Show – Showed – Shown', meaning: 'দেখানো' },
  { id: 90, bn: '৯০', forms: 'See – Saw – Seen', meaning: 'দেখা' },
  { id: 91, bn: '৯১', forms: 'Go – Went – Gone', meaning: 'যাওয়া' },
  { id: 92, bn: '৯২', forms: 'Do – Did – Done', meaning: 'করা' },
  { id: 93, bn: '৯৩', forms: 'Be (am/is/are) – Was/Were – Been', meaning: 'হওয়া' },
  { id: 94, bn: '৯৪', forms: 'Bear – Bore – Borne / Born', meaning: 'বহন / জন্মগ্রহণ' },
  { id: 95, bn: '৯৫', forms: 'Tear – Tore – Torn', meaning: 'ছিঁড়ে ফেলা' },
  { id: 96, bn: '৯৬', forms: 'Wear – Wore – Worn', meaning: 'পরিধান করা' },
  { id: 97, bn: '৯৭', forms: 'Swear – Swore – Sworn', meaning: 'শপথ করা' },
  { id: 98, bn: '৯৮', forms: 'Lie – Lay – Lain', meaning: 'শুয়ে থাকা' },
  { id: 99, bn: '৯৯', forms: 'Lay – Laid – Laid', meaning: 'ডিম পাড়া / কিছু রাখা' },
  { id: 100, bn: '১০০', forms: 'Hang – Hung / Hanged', meaning: 'ঝুলানো / ফাঁসি দেওয়া' }
];

export const VERB_GROUPS: readonly VerbGroup[] = [
  {
    key: 'A',
    shortLabel: 'গ্রুপ-ক: তিন রূপই এক (১৫টি)',
    title: 'গ্রুপ-ক: তিন রূপই এক (V1 = V2 = V3 — ১৫টি)',
    countLabel: '১৫টি',
    items: buildGroupItems('A', GROUP_A_RAW)
  },
  {
    key: 'B',
    shortLabel: 'গ্রুপ-খ: শেষের দুই রূপ এক (৩৫টি)',
    title: 'গ্রুপ-খ: শেষের দুই রূপ এক (V2 = V3 — ৩৫টি)',
    countLabel: '৩৫টি',
    items: buildGroupItems('B', GROUP_B_RAW)
  },
  {
    key: 'C',
    shortLabel: 'গ্রুপ-গ: স্বরবর্ণ ও -en (৩৫টি)',
    title: 'গ্রুপ-গ: স্বরবর্ণ পরিবর্তন ও -en যুক্ত (V1 ≠ V2 ≠ V3 — ৩৫টি)',
    countLabel: '৩৫টি',
    items: buildGroupItems('C', GROUP_C_RAW)
  },
  {
    key: 'D',
    shortLabel: 'গ্রুপ-ঘ: কনফিউজিং জুটি (১৫টি)',
    title: 'গ্রুপ-ঘ: ফ্লাই-ফ্লো, ডু-ডিড ও কনফিউজিং জুটি (১৫টি)',
    countLabel: '১৫টি',
    items: buildGroupItems('D', GROUP_D_RAW)
  }
];

export const ALL_VERBS: readonly VerbEntry[] = VERB_GROUPS.flatMap((group) => group.items);
