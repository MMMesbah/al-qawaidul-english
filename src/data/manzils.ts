import type { InlineSegment, ManzilData } from '../types/mushaf';

const t = (text: string): InlineSegment => ({ kind: 'text', text });
const en = (text: string): InlineSegment => ({ kind: 'en', text });
const f = (text: string): InlineSegment => ({ kind: 'formula', text });
const b = (text: string): InlineSegment => ({ kind: 'bold', text });

export const MANZILS: readonly ManzilData[] = [
  // ==================== ১ম মঞ্জিল ====================
  {
    id: '1',
    order: 1,
    shortTitle: '১ম মঞ্জিল',
    dayLabel: 'দিন ১',
    metaBanner: 'দিন ১ • সবক: ১ম মঞ্জিল',
    fullTitle: '১ম মঞ্জিল: Parts of Speech (শব্দের পরিচয়, চিহ্ন ও অবস্থান)',
    topicSummary: 'Parts of Speech',
    satSobokLabel: '—',
    satSobokIds: [],
    blocks: [
      {
        type: 'rules',
        rules: [
          {
            id: 'm1-r1',
            badge: '১',
            title: 'Noun (বিশেষ্য — নাম)',
            formulaHighlight: 'Article / Preposition / Possessive + ১টি শব্দ = Noun',
            lines: [
              { label: 'পরিচয়:', segments: [t('যা দ্বারা কোনো নাম বোঝায়।')] },
              {
                label: 'চেনার চিহ্ন (Suffix):',
                segments: [
                  t('শব্দের শেষে '),
                  en('tion, sion, ment, ness, hood, ship, dom, cy, ty, ce, th, er, or'),
                  t(' থাকলে Noun হয়।')
                ]
              },
              {
                label: 'অবস্থান:',
                segments: [
                  t('বাক্যের Subject ও Object হিসেবে বসে। এছাড়া '),
                  en('Article (a, an, the)'),
                  t(', '),
                  en('Preposition (in, on, of)'),
                  t(' এবং '),
                  en('Possessive (my, your, his, her, their)'),
                  t('-এর পরে ১টি মাত্র শব্দ থাকলে তা নিশ্চিত Noun।')
                ]
              }
            ],
            example: {
              english: 'Honesty is the best policy. I need your help.',
              bangla: 'সততাই সর্বোৎকৃষ্ট পন্থা। আমার তোমার সাহায্য প্রয়োজন।',
              speakText: 'Honesty is the best policy. I need your help.'
            }
          },
          {
            id: 'm1-r2',
            badge: '২',
            title: 'Pronoun (সর্বনাম)',
            formulaHighlight: 'Sub + Verb + Obj • Possessive + Noun',
            lines: [
              { label: 'পরিচয়:', segments: [t('Noun-এর পরিবর্তে যা বসে।')] },
              {
                label: 'সূত্র:',
                segments: [
                  t('মূল Verb-এর আগে '),
                  en('Subject Form (I, we, you, he, she, they)'),
                  t(', আর Verb ও Preposition-এর পরে '),
                  en('Object Form (me, us, you, him, her, them)'),
                  t(' বসে। কিন্তু Noun-এর আগে সর্বদা '),
                  en('Possessive Form (my, our, your, his, her, their)'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'He called me to see his book.',
              bangla: 'সে তার বই দেখার জন্য আমাকে ডাকল।',
              speakText: 'He called me to see his book.'
            }
          },
          {
            id: 'm1-r3',
            badge: '৩',
            title: 'Adjective (বিশেষণ)',
            formulaHighlight: 'Article + Adjective + Noun',
            lines: [
              {
                label: 'পরিচয়:',
                segments: [t('যা শুধু Noun বা Pronoun-এর দোষ, গুণ, অবস্থা ও সংখ্যা প্রকাশ করে।')]
              },
              {
                label: 'চেনার চিহ্ন:',
                segments: [
                  t('শব্দের শেষে '),
                  en('ful, less, ous, ive, able, ible, al, ic, ish, y, ant, ent'),
                  t(' থাকলে Adjective হয়।')
                ]
              },
              {
                label: 'অবস্থান:',
                segments: [
                  t('Noun-এর ঠিক আগে ('),
                  f('Article + Adjective + Noun'),
                  t('), অথবা Linking Verb ('),
                  en('am, is, are, look, feel, become'),
                  t(')-এর পরে বসে।')
                ]
              }
            ],
            example: {
              english: 'He is a brilliant student.',
              bangla: 'সে একজন মেধাবী ছাত্র।',
              speakText: 'He is a brilliant student.'
            }
          },
          {
            id: 'm1-r4',
            badge: '৪',
            title: 'Verb (ক্রিয়া বা কাজ)',
            formulaHighlight: 'Be / Have / Do / Modal + Main Verb',
            lines: [
              {
                label: 'পরিচয়:',
                segments: [t('যা দ্বারা হওয়া, থাকা বা কোনো কাজ করা বোঝায়।')]
              }
            ],
            bullets: [
              {
                prefix: '(ক) Be Verb:',
                segments: [en('am, is, are, was, were, be, been, being')]
              },
              {
                prefix: '(খ) Have Verb:',
                segments: [en('have, has, had')]
              },
              {
                prefix: '(গ) Do Verb:',
                segments: [en('do, does, did')]
              },
              {
                prefix: '(ঘ) Modal Verb:',
                segments: [en('can, could, may, might, shall, should, will, would, must, need, dare')]
              }
            ],
            example: {
              english: 'He can speak English fluently.',
              bangla: 'সে সাবলীলভাবে ইংরেজি বলতে পারে।',
              speakText: 'He can speak English fluently.'
            }
          },
          {
            id: 'm1-r5',
            badge: '৫',
            title: 'Adverb (ক্রিয়া বিশেষণ)',
            formulaHighlight: 'Adjective + ly = Adverb',
            lines: [
              {
                label: 'পরিচয়:',
                segments: [
                  t('যা Verb, Adjective বা অন্য Adverb-কে বর্ণনা করে। কাজটি কীভাবে, কখন, কোথায় হলো ('),
                  en('How, When, Where'),
                  t(') দিয়ে প্রশ্ন করলে Adverb পাওয়া যায়।')
                ]
              },
              {
                label: 'চেনার চিহ্ন:',
                segments: [
                  f('Adjective + ly = Adverb'),
                  t(' (দ্রষ্টব্য: '),
                  en('Noun + ly = Adjective'),
                  t('; যেমন: '),
                  en('friendly, motherly'),
                  t(')।')
                ]
              }
            ],
            example: {
              english: 'He runs quickly. He is very honest.',
              bangla: 'সে দ্রুত দৌড়ায়। সে খুবই সৎ।',
              speakText: 'He runs quickly. He is very honest.'
            }
          },
          {
            id: 'm1-r6',
            badge: '৬',
            title: 'Preposition (সম্বন্ধসূচক অব্যয়)',
            formulaHighlight: 'Preposition (to ব্যতীত) + Verb + ing',
            lines: [
              {
                label: 'পরিচয়:',
                segments: [
                  t('যা Noun বা Pronoun-এর আগে বসে বাক্যের অন্য শব্দের সাথে সম্পর্ক তৈরি করে ('),
                  en('in, on, at, to, for, from, with, by, of, about, without'),
                  t(')।')
                ]
              },
              {
                label: 'গোল্ডেন সূত্র:',
                segments: [
                  t('সাধারণ '),
                  en('to'),
                  t(' ব্যতীত পৃথিবীর সকল Preposition-এর পরে Verb আসলে তার সাথে সরাসরি '),
                  f('Verb + ing'),
                  t(' যুক্ত হয়।')
                ]
              }
            ],
            example: {
              english: 'Thank you for helping me.',
              bangla: 'আমাকে সাহায্য করার জন্য ধন্যবাদ।',
              speakText: 'Thank you for helping me.'
            }
          },
          {
            id: 'm1-r7',
            badge: '৭',
            title: 'Conjunction (সংযোজক অব্যয়)',
            formulaHighlight: 'FANBOYS = For, And, Nor, But, Or, Yet, So',
            lines: [
              {
                label: 'পরিচয়:',
                segments: [t('যা দুটি শব্দ, ফ্রেজ বা বাক্যকে যুক্ত করে।')]
              },
              {
                label: 'Coordinating (ছন্দ — FANBOYS):',
                segments: [en('For, And, Nor, But, Or, Yet, So'), t('।')]
              },
              {
                label: 'Subordinating:',
                segments: [
                  en('Because, Since, As, Though, Although, If, Unless, Till, Until, Before, After'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'He is poor but honest.',
              bangla: 'সে গরিব কিন্তু সৎ।',
              speakText: 'He is poor but honest.'
            }
          },
          {
            id: 'm1-r8',
            badge: '৮',
            title: 'Interjection (আবেগসূচক অব্যয়)',
            formulaHighlight: 'Hurrah! / Alas! / Bravo! + আবেগসূচক বাক্য',
            lines: [
              {
                label: 'পরিচয়:',
                segments: [
                  t('যা মনের আকস্মিক আনন্দ, দুঃখ বা বিস্ময় প্রকাশ করে ('),
                  en('Hurrah!, Alas!, Bravo!, Oh!, Wow!, Fie!'),
                  t(')।')
                ]
              }
            ],
            example: {
              english: 'Hurrah! We have won the match.',
              bangla: 'কী আনন্দ! আমরা খেলায় জিতেছি।',
              speakText: 'Hurrah! We have won the match.'
            }
          }
        ]
      }
    ]
  },

  // ==================== ২য় মঞ্জিল ====================
  {
    id: '2',
    order: 2,
    shortTitle: '২য় মঞ্জিল',
    dayLabel: 'দিন ২',
    metaBanner: 'দিন ২ • সবক: ২য় মঞ্জিল (সাত-সবক: ১ম মঞ্জিল)',
    fullTitle: '২য় মঞ্জিল: Tense-এর ১২টি সূত্র ও চেনার উপায় (বাক্যের প্রাণ)',
    topicSummary: 'Tense (১২টি সূত্র)',
    satSobokLabel: '১ম মঞ্জিল',
    satSobokIds: ['1'],
    blocks: [
      {
        type: 'tense-table',
        rows: [
          {
            id: 'tense-1',
            number: '১',
            nameEn: 'Present Indefinite',
            nameBn: 'সাধারণ বর্তমান',
            structure: [en('Subject + V1 + Obj'), t(' (3rd Person Singular হলে s/es)')],
            clues: [t('চিরন্তন সত্য, অভ্যাস, '), en('always, daily, regularly, often, usually')],
            modelEn: 'He reads the Quran daily.',
            speakText: 'He reads the Quran daily.'
          },
          {
            id: 'tense-2',
            number: '২',
            nameEn: 'Present Continuous',
            nameBn: 'চলমান বর্তমান',
            structure: [en('Subject + am / is / are + (V+ing) + Obj')],
            clues: [en('now, right now, at this moment, at present, day by day')],
            modelEn: 'He is reading the Quran now.',
            speakText: 'He is reading the Quran now.'
          },
          {
            id: 'tense-3',
            number: '৩',
            nameEn: 'Present Perfect',
            nameBn: 'পুরাঘটিত বর্তমান',
            structure: [en('Subject + have / has + V3 + Obj')],
            clues: [en('just, just now, already, yet, ever, lately, recently')],
            modelEn: 'He has read the Quran already.',
            speakText: 'He has read the Quran already.'
          },
          {
            id: 'tense-4',
            number: '৪',
            nameEn: 'Present Perf. Cont.',
            nameBn: 'পুরাঘটিত চলমান বর্তমান',
            structure: [en('Subject + have/has been + (V+ing) + since/for + সময়')],
            clues: [t('নির্দিষ্ট সময় হতে ('), en('since'), t('), মোট ধরে/ব্যাপী ('), en('for'), t(')')],
            modelEn: 'He has been reading since morning.',
            speakText: 'He has been reading since morning.'
          },
          {
            id: 'tense-5',
            number: '৫',
            nameEn: 'Past Indefinite',
            nameBn: 'সাধারণ অতীত',
            structure: [en('Subject + V2 + Obj')],
            clues: [en('yesterday, ago, long ago, last night/week/year, once')],
            modelEn: 'He read (রেড) the Quran yesterday.',
            speakText: 'He read the Quran yesterday.'
          },
          {
            id: 'tense-6',
            number: '৬',
            nameEn: 'Past Continuous',
            nameBn: 'চলমান অতীত',
            structure: [en('Subject + was / were + (V+ing) + Obj')],
            clues: [en('then, at that moment, while + (was/were + V+ing)')],
            modelEn: 'He was reading the Quran then.',
            speakText: 'He was reading the Quran then.'
          },
          {
            id: 'tense-7',
            number: '৭',
            nameEn: 'Past Perfect',
            nameBn: 'পুরাঘটিত অতীত',
            structure: [t('১ম কাজ: '), en('Sub + had + V3'), t(' • ২য় কাজ: '), en('Sub + V2')],
            clues: [en('Before'), t('-এর আগে '), en('had + V3'), t(', '), en('After'), t('-এর পরে '), en('had + V3')],
            modelEn: 'The patient had died before the doctor came.',
            speakText: 'The patient had died before the doctor came.'
          },
          {
            id: 'tense-8',
            number: '৮',
            nameEn: 'Past Perf. Cont.',
            nameBn: 'পুরাঘটিত চলমান অতীত',
            structure: [en('Subject + had been + (V+ing) + since/for + সময়')],
            clues: [t('অতীতে দুটি কাজের মধ্যে ১ম কাজটি কিছু সময় ধরে চলছিল বোঝাতে')],
            modelEn: 'He had been reading for an hour before I came.',
            speakText: 'He had been reading for an hour before I came.'
          },
          {
            id: 'tense-9',
            number: '৯',
            nameEn: 'Future Indefinite',
            nameBn: 'সাধারণ ভবিষ্যৎ',
            structure: [en('Subject + shall / will + V1 + Obj')],
            clues: [en('tomorrow, next day/week/month/year, in future')],
            modelEn: 'He will read the Quran tomorrow.',
            speakText: 'He will read the Quran tomorrow.'
          },
          {
            id: 'tense-10',
            number: '১০',
            nameEn: 'Future Continuous',
            nameBn: 'চলমান ভবিষ্যৎ',
            structure: [en('Subject + shall/will be + (V+ing) + Obj')],
            clues: [t('ভবিষ্যতে কোনো কাজ চলতে থাকবে বোঝাতে')],
            modelEn: 'He will be reading the Quran then.',
            speakText: 'He will be reading the Quran then.'
          },
          {
            id: 'tense-11',
            number: '১১',
            nameEn: 'Future Perfect',
            nameBn: 'পুরাঘটিত ভবিষ্যৎ',
            structure: [en('Subject + shall/will have + V3 + Obj')],
            clues: [en('by this time, by Monday, by 2027, by then')],
            modelEn: 'He will have finished the book by Monday.',
            speakText: 'He will have finished the book by Monday.'
          },
          {
            id: 'tense-12',
            number: '১২',
            nameEn: 'Future Perf. Cont.',
            nameBn: 'পুরাঘটিত চলমান ভবিষ্যৎ',
            structure: [en('Subject + shall/will have been + (V+ing) + for + সময়')],
            clues: [t('ভবিষ্যতে নির্দিষ্ট সময় ধরে কাজ চলতে থাকবে বোঝাতে')],
            modelEn: 'He will have been reading for two hours.',
            speakText: 'He will have been reading for two hours.'
          }
        ]
      }
    ]
  },

  // ==================== ৩য় মঞ্জিল ====================
  {
    id: '3',
    order: 3,
    shortTitle: '৩য় মঞ্জিল',
    dayLabel: 'দিন ৩',
    metaBanner: 'দিন ৩ • সবক: ৩য় মঞ্জিল (সাত-সবক: ১ম–২য় মঞ্জিল)',
    fullTitle: '৩য় মঞ্জিল: Right Form of Verbs-এর ১২টি গোল্ডেন রুলস',
    topicSummary: 'Right Form of Verbs',
    satSobokLabel: '১ম–২য় মঞ্জিল',
    satSobokIds: ['1', '2'],
    blocks: [
      {
        type: 'rules',
        rules: [
          {
            id: 'm3-r1',
            badge: '১',
            title: 'Modal Verb-এর সূত্র',
            formulaHighlight: 'Modal / had better / would rather / to + V1',
            lines: [
              {
                segments: [
                  en('Can, could, may, might, shall, should, will, would, must, had better, would rather, let, need not, dare not'),
                  t(' এবং '),
                  en('to'),
                  t('-এর পরে সর্বদা '),
                  f('V1 (Base form)'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'You had better go home now.',
              bangla: 'তোমার এখন বরং বাড়ি যাওয়াই ভালো।',
              speakText: 'You had better go home now.'
            }
          },
          {
            id: 'm3-r2',
            badge: '২',
            title: 'Modal Passive-এর সূত্র',
            formulaHighlight: 'Modal + be / to be / having + V3',
            lines: [
              {
                segments: [
                  t('যেকোনো '),
                  en('Modal Verb + be'),
                  t(' এবং '),
                  en('to be'),
                  t(' বা '),
                  en('having'),
                  t('-এর পরে সর্বদা মূল Verb-এর '),
                  f('V3 (Past Participle)'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'The work must be done immediately.',
              bangla: 'কাজটি অবশ্যই তৎক্ষণাৎ করতে হবে।',
              speakText: 'The work must be done immediately.'
            }
          },
          {
            id: 'm3-r3',
            badge: '৩',
            title: 'Have / Get Verb-এর সূত্র',
            formulaHighlight: 'have / has / had / get / got / being + V3',
            lines: [
              {
                segments: [
                  en('Have, has, had, having, get, got, getting, being'),
                  t('—এদের পরে মূল Verb আসলে সর্বদা '),
                  f('V3'),
                  t(' হয়।')
                ]
              }
            ],
            example: {
              english: 'I have finished my lesson.',
              bangla: 'আমি আমার পড়া শেষ করেছি।',
              speakText: 'I have finished my lesson.'
            }
          },
          {
            id: 'm3-r4',
            badge: '৪',
            title: 'ব্যতিক্রমী To + ing (৮টি ফ্রেজ)',
            formulaHighlight: 'with a view to / look forward to + Verb + ing',
            lines: [
              {
                segments: [
                  t('সাধারণ '),
                  en('to'),
                  t('-এর পরে V1 বসে। কিন্তু ৮টি ফ্রেজ— '),
                  en('with a view to, look forward to, be used to, get used to, accustomed to, addicted to, devoted to, object to'),
                  t('—এদের পরে সর্বদা '),
                  f('Verb + ing'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'I went there with a view to learning English.',
              bangla: 'আমি ইংরেজি শেখার উদ্দেশ্যে সেখানে গিয়েছিলাম।',
              speakText: 'I went there with a view to learning English.'
            }
          },
          {
            id: 'm3-r5',
            badge: '৫',
            title: 'Gerund / V+ing-এর সূত্র',
            formulaHighlight: 'mind / cannot help / stop / enjoy + Verb + ing',
            lines: [
              {
                segments: [
                  en('Mind, worth, cannot help, could not help, feel like, stop, avoid, enjoy, finish, practice, deny, admit, suggest'),
                  t('—এই শব্দগুলোর পরে সরাসরি '),
                  f('Verb + ing'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'Would you mind opening the door?',
              bangla: 'দয়া করে দরজাটা একটু খুলবেন?',
              speakText: 'Would you mind opening the door?'
            }
          },
          {
            id: 'm3-r6',
            badge: '৬',
            title: 'It is high time-এর সূত্র',
            formulaHighlight: 'It is high time + Subject + V2',
            lines: [
              {
                segments: [
                  t('বাক্যে '),
                  en('It is time, It is high time, wish, fancy'),
                  t(' থাকলে এর পরের Subject-এর পর সর্বদা '),
                  f('V2 (Past form)'),
                  t(' বসে। (কিন্তু '),
                  en('It is time'),
                  t('-এর পর Subject না থেকে সরাসরি '),
                  en('to'),
                  t(' থাকলে '),
                  f('to + V1'),
                  t(' হয়)।')
                ]
              }
            ],
            example: {
              english: 'It is high time we changed our bad habits.',
              bangla: 'আমাদের বদঅভ্যাস বদলানোর এখনই উপযুক্ত সময়।',
              speakText: 'It is high time we changed our bad habits.'
            }
          },
          {
            id: 'm3-r7',
            badge: '৭',
            title: 'As if / As though-এর জোড়া সূত্র',
            formulaHighlight: 'Present + as if + V2/were • Past + as if + had + V3',
            lines: [
              {
                segments: [
                  t('আগের অংশ Present Indefinite হলে → পরের অংশ '),
                  f('V2'),
                  t(' (Be verb হলে যেকোনো Subject-এর পর সর্বদা '),
                  en('were'),
                  t(')। আর আগের অংশ Past Indefinite (V2) হলে → পরের অংশ '),
                  f('had + V3'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'He talks as if he knew everything / he were a king.',
              bangla: 'সে এমনভাবে কথা বলে যেন সে সব জানে / রাজা।',
              speakText: 'He talks as if he knew everything.'
            }
          },
          {
            id: 'm3-r8',
            badge: '৮',
            title: 'Since-এর জোড়া সূত্র',
            formulaHighlight: 'Present + since + V2 • Past + since + had + V3',
            lines: [
              {
                segments: [
                  t('বাক্যের মাঝখানে '),
                  en('Since'),
                  t(' থাকলে— আগের অংশ Present Indefinite/Perfect হলে পরের অংশ '),
                  f('V2'),
                  t('; আর আগের অংশ Past Indefinite (V2) হলে পরের অংশ '),
                  f('had + V3'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'Ten years have passed since I met you.',
              bangla: 'তোমার সাথে দেখা হওয়ার পর দশ বছর কেটে গেছে।',
              speakText: 'Ten years have passed since I met you.'
            }
          },
          {
            id: 'm3-r9',
            badge: '৯',
            title: 'Lest-এর সূত্র (পাছে ভয় হয় যে)',
            formulaHighlight: 'Lest + Subject + should / might + V1',
            lines: [
              {
                segments: [
                  t('বাক্যে '),
                  en('Lest'),
                  t(' থাকলে এর পরের অংশে Subject-এর পরে সর্বদা '),
                  f('should / might + V1'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'Walk fast lest you should miss the train.',
              bangla: 'দ্রুত হাঁটো, পাছে ট্রেনটি মিস না করো।',
              speakText: 'Walk fast lest you should miss the train.'
            }
          },
          {
            id: 'm3-r10',
            badge: '১০',
            title: 'No sooner... than / Scarcely / Hardly',
            formulaHighlight: 'No sooner had + Sub + V3 ... than + Sub + V2',
            lines: [
              {
                segments: [
                  en('No sooner had... than'),
                  t(', '),
                  en('Scarcely had... when'),
                  t(', '),
                  en('Hardly had... when/before'),
                  t(' থাকলে— ১ম অংশে '),
                  f('had + Sub + V3'),
                  t(' এবং ২য় অংশে সর্বদা '),
                  f('V2 (Past Indefinite)'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'No sooner had we reached the station than the train left.',
              bangla: 'আমরা স্টেশনে পৌঁছাতে না পৌঁছাতেই ট্রেনটি ছেড়ে দিল।',
              speakText: 'No sooner had we reached the station than the train left.'
            }
          },
          {
            id: 'm3-r11',
            badge: '১১',
            title: 'Causative Verb (অন্যকে দিয়ে কাজ করানো)',
            formulaHighlight: 'Make/Let/Help + V1 • Get/Have + বস্তু + V3',
            lines: [
              {
                segments: [
                  en('Make, Let, Help'),
                  t('-এর পরে (ব্যক্তি বা বস্তু যাই থাকুক) সরাসরি '),
                  f('V1'),
                  t(' বসে। '),
                  en('Get'),
                  t('-এর পরে ব্যক্তি থাকলে '),
                  f('to + V1'),
                  t(', আর '),
                  en('Have'),
                  t('-এর পরে ব্যক্তি থাকলে '),
                  f('V1'),
                  t('। কিন্তু '),
                  en('Get'),
                  t(' বা '),
                  en('Have'),
                  t('-এর পরে '),
                  b('বস্তু (কাজ)'),
                  t(' থাকলে সর্বদা '),
                  f('V3'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'He made me laugh. I got my car washed.',
              bangla: 'সে আমাকে হাসাল। আমি আমার গাড়িটি ধুয়ে নিলাম।',
              speakText: 'He made me laugh. I got my car washed.'
            }
          },
          {
            id: 'm3-r12',
            badge: '১২',
            title: 'Conditionals (If-এর ৪টি শর্ত সূত্র)',
            formulaHighlight: '1st: V1 → will+V1 • 2nd: V2 → would+V1 • 3rd: had+V3 → would have+V3',
            bullets: [
              {
                prefix: '(ক) Zero:',
                segments: [en('If + Present → Present'), t(' (চিরন্তন সত্য)')]
              },
              {
                prefix: '(খ) 1st:',
                segments: [en('If + Present Indefinite (V1) → will / can / may + V1')]
              },
              {
                prefix: '(গ) 2nd:',
                segments: [en('If + Past Indefinite (V2 / were) → would / could / might + V1')]
              },
              {
                prefix: '(ঘ) 3rd:',
                segments: [en('If + Past Perfect (had + V3) → would / could / might + have + V3')]
              }
            ],
            example: {
              english: 'If you had studied hard, you would have passed.',
              bangla: 'তুমি যদি কঠোর পড়াশোনা করতে, তবে পাস করতে।',
              speakText: 'If you had studied hard, you would have passed.'
            }
          }
        ]
      }
    ]
  },

  // ==================== ৪র্থ মঞ্জিল ====================
  {
    id: '4',
    order: 4,
    shortTitle: '৪র্থ মঞ্জিল',
    dayLabel: 'দিন ৪',
    metaBanner: 'দিন ৪ • সবক: ৪র্থ মঞ্জিল (সাত-সবক: ২য়–৩য় মঞ্জিল)',
    fullTitle: '৪র্থ মঞ্জিল: Subject-Verb Agreement (সিঙ্গুলার-প্লুরাল নির্ণয়ের ৮টি সূত্র)',
    topicSummary: 'Subject-Verb Agreement',
    satSobokLabel: '২য়–৩য় মঞ্জিল',
    satSobokIds: ['2', '3'],
    blocks: [
      {
        type: 'rules',
        rules: [
          {
            id: 'm4-r1',
            badge: '১',
            title: 'একক শব্দ সূত্র',
            formulaHighlight: 'Each / Every / One of the + Singular Verb',
            lines: [
              {
                segments: [
                  en('Each, Every, Either, Neither, One of the, Everyone, Everybody, Someone, Somebody, Nobody, No one, Nothing, Anything'),
                  t('—এদের পরে Noun/Pronoun প্লুরাল হলেও Verb সর্বদা '),
                  f('Singular (is / was / has / V+s)'),
                  t(' হয়।')
                ]
              }
            ],
            example: {
              english: 'One of my friends is a doctor. Everybody loves him.',
              bangla: 'আমার বন্ধুদের একজন ডাক্তার। সবাই তাকে ভালোবাসে।',
              speakText: 'One of my friends is a doctor. Everybody loves him.'
            }
          },
          {
            id: 'm4-r2',
            badge: '২',
            title: 'সংযোজক শব্দ (১ম সাবজেক্ট প্রধান)',
            formulaHighlight: 'Sub1 + as well as / along with + Sub2 → Sub1 অনুযায়ী Verb',
            lines: [
              {
                segments: [
                  en('With, together with, along with, as well as, accompanied by, in addition to, and not'),
                  t(' দ্বারা দুটি Subject যুক্ত হলে '),
                  f('১ম Subject অনুযায়ী Verb'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'He as well as his brothers is guilty.',
              bangla: 'সে এবং তার ভাইয়েরাও দোষী।',
              speakText: 'He as well as his brothers is guilty.'
            }
          },
          {
            id: 'm4-r3',
            badge: '৩',
            title: 'অথবা শব্দ (২য় সাবজেক্ট প্রধান)',
            formulaHighlight: 'Either...or / Neither...nor → ২য় Subject অনুযায়ী Verb',
            lines: [
              {
                segments: [
                  en('Either...or, Neither...nor, Not only...but also'),
                  t(' দ্বারা দুটি Subject যুক্ত হলে '),
                  f('২য় (Verb-এর কাছের) Subject অনুযায়ী Verb'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'Neither the teacher nor the students were present.',
              bangla: 'শিক্ষক কিংবা ছাত্ররা কেউই উপস্থিত ছিল না।',
              speakText: 'Neither the teacher nor the students were present.'
            }
          },
          {
            id: 'm4-r4',
            badge: '৪',
            title: 'দূরত্ব, ওজন ও অর্থ',
            formulaHighlight: 'একক দূরত্ব / সময় / অর্থ / দেশের নাম = Singular Verb',
            lines: [
              {
                segments: [
                  t('নির্দিষ্ট দূরত্ব, ওজন, সময়, অর্থ বা বই/দেশের নাম দেখতে Plural মনে হলেও একক পরিমাণ বোঝালে Verb সর্বদা '),
                  f('Singular'),
                  t(' হয়।')
                ]
              }
            ],
            example: {
              english: 'Fifty miles is a long distance. The United States is a big country.',
              bangla: 'পঞ্চাশ মাইল দীর্ঘ দূরত্ব। যুক্তরাষ্ট্র একটি বড় দেশ।',
              speakText: 'Fifty miles is a long distance. The United States is a big country.'
            }
          },
          {
            id: 'm4-r5',
            badge: '৫',
            title: 'A number vs The number',
            formulaHighlight: 'A number of = Plural • The number of = Singular',
            lines: [
              {
                segments: [
                  en('A number of + Plural Noun'),
                  t(' হলে Verb হয় '),
                  f('Plural (are / were / have)'),
                  t('।')
                ]
              },
              {
                segments: [
                  t('কিন্তু '),
                  en('The number of + Plural Noun'),
                  t(' হলে Verb হয় '),
                  f('Singular (is / was / has)'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'A number of boys are playing, but the number of girls is small.',
              bangla: 'অনেক বালক খেলছে, কিন্তু বালিকাদের সংখ্যা কম।',
              speakText: 'A number of boys are playing, but the number of girls is small.'
            }
          },
          {
            id: 'm4-r6',
            badge: '৬',
            title: 'The + Adjective (জাতি বা শ্রেণি)',
            formulaHighlight: 'The + Adjective = Plural Verb',
            lines: [
              {
                segments: [
                  t('Adjective-এর আগে '),
                  en('The'),
                  t(' বসলে ('),
                  en('The poor, The rich, The pious, The blind'),
                  t(') তা দ্বারা পুরো জাতিকে বোঝায় এবং এর পরে সর্বদা '),
                  f('Plural Verb'),
                  t(' বসে।')
                ]
              }
            ],
            example: {
              english: 'The pious are always happy.',
              bangla: 'ধার্মিকেরা সর্বদা সুখী।',
              speakText: 'The pious are always happy.'
            }
          },
          {
            id: 'm4-r7',
            badge: '৭',
            title: 'Infinitive ও Gerund সাবজেক্ট',
            formulaHighlight: 'Gerund (V+ing) / Infinitive (To+V1) Subject = Singular Verb',
            lines: [
              {
                segments: [
                  t('বাক্যের শুরুতে '),
                  en('Verb+ing (Gerund)'),
                  t(' বা '),
                  en('To+V1 (Infinitive)'),
                  t(' যদি পুরো বাক্যের Subject হয়, তবে Verb সর্বদা '),
                  f('Singular'),
                  t(' হয়।')
                ]
              }
            ],
            example: {
              english: 'Walking is a good exercise.',
              bangla: 'হাঁটা একটি ভালো ব্যায়াম।',
              speakText: 'Walking is a good exercise.'
            }
          },
          {
            id: 'm4-r8',
            badge: '৮',
            title: 'ভগ্নাংশ ও শতাংশ (Fraction)',
            formulaHighlight: 'Fraction + Uncountable = Singular • Plural Noun = Plural',
            lines: [
              {
                segments: [
                  t('ভগ্নাংশ ('),
                  en('One-third, Two-thirds'),
                  t(') বা শতাংশ ('),
                  en('Percent'),
                  t(') এবং '),
                  en('All, Some, Most of the'),
                  t('-এর পরে Noun-টি Uncountable/Singular হলে '),
                  f('Singular Verb'),
                  t(', আর Plural হলে '),
                  f('Plural Verb'),
                  t(' হয়।')
                ]
              }
            ],
            example: {
              english: 'Two-thirds of the water is pure. Two-thirds of the mangoes are ripe.',
              bangla: 'পানির দুই-তৃতীয়াংশ বিশুদ্ধ। আমগুলোর দুই-তৃতীয়াংশ পাকা।',
              speakText: 'Two-thirds of the water is pure. Two-thirds of the mangoes are ripe.'
            }
          }
        ]
      }
    ]
  },

  // ==================== ৫ম মঞ্জিল ====================
  {
    id: '5',
    order: 5,
    shortTitle: '৫ম মঞ্জিল',
    dayLabel: 'দিন ৫',
    metaBanner: 'দিন ৫ • সবক: ৫ম মঞ্জিল (সাত-সবক: ৩য়–৪র্থ মঞ্জিল)',
    fullTitle: '৫ম মঞ্জিল: Voice Change ও Narration (পরিবর্তন সূত্র)',
    topicSummary: 'Voice ও Narration',
    satSobokLabel: '৩য়–৪র্থ মঞ্জিল',
    satSobokIds: ['3', '4'],
    blocks: [
      {
        type: 'rules',
        rules: [
          {
            id: 'm5-r1',
            badge: '১',
            title: 'Voice Change-এর ৫টি ধাপ (Active → Passive)',
            formulaHighlight: 'Obj→Sub + Aux Verb + V3 + by/prep + Sub→Obj',
            lines: [
              {
                segments: [
                  t('(১) Object-কে Subject বানাবো + (২) Tense অনুযায়ী সাহায্যকারী Verb বসাবো + (৩) মূল Verb-এর '),
                  en('V3'),
                  t(' বসাবো + (৪) Preposition হিসেবে '),
                  en('by'),
                  t(' বসাবো + (৫) Subject-কে Object বানাবো।')
                ]
              },
              {
                label: 'ব্যতিক্রম (by না বসে):',
                segments: [
                  en('known to, annoyed with, surprised at, satisfied with, filled with, pleased with, worried about'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'I know him → He is known to me.',
              bangla: 'আমি তাকে চিনি → সে আমার কাছে পরিচিত।',
              speakText: 'I know him. He is known to me.'
            }
          },
          {
            id: 'm5-r2',
            badge: '২',
            title: 'Passive সাহায্যকারী Verb ছন্দ',
            formulaHighlight: 'Indefinite: am/is/are • Cont: being • Perf: been + V3',
            bullets: [
              {
                prefix: '(ক) Indefinite:',
                segments: [
                  en('am/is/are'),
                  t(' (Present), '),
                  en('was/were'),
                  t(' (Past), '),
                  en('shall be/will be'),
                  t(' (Future) + '),
                  b('V3')
                ]
              },
              {
                prefix: '(খ) Continuous:',
                segments: [
                  en('am/is/are + being'),
                  t(' (Present), '),
                  en('was/were + being'),
                  t(' (Past) + '),
                  b('V3')
                ]
              },
              {
                prefix: '(গ) Perfect:',
                segments: [
                  en('have/has + been'),
                  t(' (Present), '),
                  en('had been'),
                  t(' (Past), '),
                  en('will have been'),
                  t(' (Future) + '),
                  b('V3')
                ]
              }
            ],
            example: {
              english: 'He is writing a letter → A letter is being written by him.',
              bangla: 'সে একটি চিঠি লিখছে → তার দ্বারা একটি চিঠি লেখা হচ্ছে।',
              speakText: 'A letter is being written by him.'
            }
          },
          {
            id: 'm5-r3',
            badge: '৩',
            title: 'প্রশ্ন ও আদেশ বাক্যের Passive',
            formulaHighlight: 'Let + Object + be + V3',
            lines: [
              {
                label: 'Who থাকলে:',
                segments: [
                  f('By whom + Aux + Sub + V3?'),
                  t('   '),
                  b('Whom থাকলে: '),
                  f('Who + Aux + V3 + by + Obj?')
                ]
              },
              {
                label: 'Imperative (আদেশ/উপদেশ):',
                segments: [
                  f('Let + Object + be + V3'),
                  t(' (নিষেধ হলে '),
                  en('Let not'),
                  t(')।')
                ]
              }
            ],
            example: {
              english: 'Do the work → Let the work be done.',
              bangla: 'কাজটি করো → কাজটি করা হোক।',
              speakText: 'Do the work. Let the work be done.'
            }
          },
          {
            id: 'm5-r4',
            badge: '৪',
            title: 'Narration-এর টেনস পরিবর্তন সূত্র',
            formulaHighlight: 'Present → Past • V2 → had + V3 • will/can/may → would/could/might',
            lines: [
              {
                segments: [
                  t('বাইরে Past Tense ('),
                  en('said'),
                  t(') থাকলে ভেতরের সকল Present Tense বদলে সমগোত্রীয় Past Tense হবে। ভেতরে Past Indefinite ('),
                  en('V2'),
                  t(') থাকলে বদলে Past Perfect ('),
                  en('had + V3'),
                  t(') হবে। ভেতরে '),
                  en('will/can/may'),
                  t(' থাকলে বদলে '),
                  en('would/could/might'),
                  t(' হবে। (কিন্তু চিরন্তন সত্য হলে Tense বদলাবে না)।')
                ]
              }
            ],
            example: {
              english: "He said, 'I went home' → He said that he had gone home.",
              bangla: 'সে বলল, “আমি বাড়ি গিয়েছিলাম” → সে বলল যে সে বাড়ি গিয়েছিল।',
              speakText: 'He said that he had gone home.'
            }
          },
          {
            id: 'm5-r5',
            badge: '৫',
            title: 'Narration-এর ৫ প্রকার বাক্যের সংযোজক',
            formulaHighlight: 'Assertive: that • Interrogative: if/WH • Imperative: to + V1',
            bullets: [
              {
                prefix: '(১) Assertive:',
                segments: [en('told + that')]
              },
              {
                prefix: '(২) Interrogative:',
                segments: [
                  en('asked + if/whether'),
                  t(' (WH শব্দ থাকলে সেটিই বসবে) + '),
                  en('Subject + Verb')
                ]
              },
              {
                prefix: '(৩) Imperative:',
                segments: [
                  en('ordered/advised/requested + to + V1'),
                  t(' (নিষেধ হলে '),
                  en('forbade + to'),
                  t(' বা '),
                  en('not to + V1'),
                  t(')')
                ]
              },
              {
                prefix: '(৪) Let us থাকলে:',
                segments: [en('proposed that + they should + V1')]
              },
              {
                prefix: '(৫) Optative / Exclamatory:',
                segments: [en('prayed / exclaimed with joy বা sorrow + that')]
              }
            ],
            example: {
              english: "He said to me, 'Are you ill?' → He asked me if I was ill.",
              bangla: 'সে আমাকে বলল, “তুমি কি অসুস্থ?” → সে আমাকে জিজ্ঞেস করল আমি অসুস্থ কি না।',
              speakText: 'He asked me if I was ill.'
            }
          },
          {
            id: 'm5-r6',
            badge: '৬',
            title: 'Narration-এর নৈকট্যসূচক শব্দ পরিবর্তন',
            formulaHighlight: 'now→then • today→that day • tomorrow→the next day',
            lines: [
              {
                segments: [
                  en('Now → then'),
                  t(' • '),
                  en('Today → that day'),
                  t(' • '),
                  en('Tomorrow → the next day'),
                  t(' • '),
                  en('Yesterday → the previous day'),
                  t(' • '),
                  en('Ago → before'),
                  t(' • '),
                  en('This → that'),
                  t(' • '),
                  en('These → those'),
                  t(' • '),
                  en('Here → there'),
                  t(' • '),
                  en('Come → go'),
                  t(' • '),
                  en('Thus → so'),
                  t('।')
                ]
              }
            ],
            example: {
              english: "He said, 'I am busy now' → He said that he was busy then.",
              bangla: 'সে বলল, “আমি এখন ব্যস্ত” → সে বলল যে সে তখন ব্যস্ত ছিল।',
              speakText: 'He said that he was busy then.'
            }
          }
        ]
      }
    ]
  },

  // ==================== ৬ষ্ঠ মঞ্জিল ====================
  {
    id: '6',
    order: 6,
    shortTitle: '৬ষ্ঠ মঞ্জিল',
    dayLabel: 'দিন ৬',
    metaBanner: 'দিন ৬ • সবক: ৬ষ্ঠ মঞ্জিল (সাত-সবক: ৪র্থ–৫ম মঞ্জিল)',
    fullTitle: '৬ষ্ঠ মঞ্জিল: Sentence Transformation ও Degree (রূপান্তর চার্ট)',
    topicSummary: 'Transformation ও Degree',
    satSobokLabel: '৪র্থ–৫ম মঞ্জিল',
    satSobokIds: ['4', '5'],
    blocks: [
      {
        type: 'transformation-table',
        rows: [
          {
            id: 'tr-1',
            meaningBold: '১. যদিও',
            meaningNote: '(বিপরীত)',
            simple: [en('In spite of / Despite + (Possessive + V+ing / Noun)')],
            complex: [en('Though / Although + Sub + Verb')],
            compound: [en('Sub + Verb + but + ...')]
          },
          {
            id: 'tr-2',
            meaningBold: '২. কারণ',
            meaningNote: '(ফলাফল)',
            simple: [en('Because of / On account of + (V+ing / Noun)')],
            complex: [en('Since / As / Because + Sub + Verb')],
            compound: [en('Sub + Verb + and so / therefore + ...')]
          },
          {
            id: 'tr-3',
            meaningBold: '৩. এতই... যে',
            meaningNote: '(অক্ষমতা)',
            simple: [en('Sub + Verb + too + Adj + to + V1')],
            complex: [en('Sub + Verb + so + Adj + that + Sub + cannot/could not + V1')],
            compound: [en('Sub + Verb + very + Adj + and + cannot/could not + V1')]
          },
          {
            id: 'tr-4',
            meaningBold: '৪. উদ্দেশ্য',
            meaningNote: '(যাতে করে)',
            simple: [en('To / In order to + V1')],
            complex: [en('So that / In order that + Sub + can/could/may/might + V1')],
            compound: [en('Sub + want to + V1 + and so + ...')]
          },
          {
            id: 'tr-5',
            meaningBold: '৫. শর্ত',
            meaningNote: '(হ্যাঁ-বোধক)',
            simple: [en('By + (Verb + ing)')],
            complex: [en('If + Sub + Verb (Affirmative)')],
            compound: [en('Imperative (V1) + and + Sub + will + V1')]
          },
          {
            id: 'tr-6',
            meaningBold: '৬. শর্ত',
            meaningNote: '(না-বোধক)',
            simple: [en('Without + (Verb + ing)')],
            complex: [en('Unless + Sub + Verb (বা If + do not)')],
            compound: [en('Imperative (V1) + or + Sub + will + V1')]
          },
          {
            id: 'tr-7',
            meaningBold: '৭. সময়',
            meaningNote: '(একই সাথে ২ কাজ)',
            simple: [en('Verb + ing / At the time of + (V+ing)')],
            complex: [en('When / While / As + Sub + Verb')],
            compound: [en('Sub + Verb + and + Sub + Verb')]
          }
        ]
      },
      {
        type: 'rules',
        rules: [
          {
            id: 'm6-r1',
            badge: '১',
            title: 'Affirmative থেকে Negative করার ৪টি মূল সূত্র',
            formulaHighlight: 'Only → None but / Nothing but • Must → Cannot but + V1',
            bullets: [
              {
                prefix: '(১) Only / Alone:',
                segments: [
                  t('ব্যক্তি হলে '),
                  en('None but'),
                  t(', বস্তু হলে '),
                  en('Nothing but'),
                  t(', সংখ্যা হলে '),
                  en('Not more than / Not less than'),
                  t('।')
                ]
              },
              {
                prefix: '(২) Must / Have to:',
                segments: [
                  en('Cannot but + V1'),
                  t(' অথবা '),
                  en('Cannot help + V+ing'),
                  t('।')
                ]
              },
              {
                prefix: '(৩) Every:',
                segments: [en('There is no ... but + Verb'), t('।')]
              },
              {
                prefix: '(৪) Always:',
                segments: [en('Never + বিপরীত শব্দ'), t('।')]
              }
            ],
            example: {
              english: 'Only Allah can help us → None but Allah can help us.',
              bangla: 'কেবল আল্লাহই আমাদের সাহায্য করতে পারেন → আল্লাহ ছাড়া আর কেউ আমাদের সাহায্য করতে পারেন না।',
              speakText: 'None but Allah can help us.'
            }
          },
          {
            id: 'm6-r2',
            badge: '২',
            title: 'Degree পরিবর্তনের ৩টি প্রধান সূত্র (Positive ↔ Comparative ↔ Superlative)',
            formulaHighlight: 'No other ↔ than any other ↔ The + Superlative',
            bullets: [
              {
                prefix: '(১) একক শ্রেষ্ঠত্ব:',
                segments: [
                  en('No other + ... + as/so + Pos + as'),
                  t(' ↔ '),
                  en('Comp + than any other'),
                  t(' ↔ '),
                  en('The + Superlative')
                ]
              },
              {
                prefix: '(২) অনেকের মধ্যে অন্যতম:',
                segments: [
                  en('Very few + (Plural) + as + Pos + as'),
                  t(' ↔ '),
                  en('Comp + than most other (Plural)'),
                  t(' ↔ '),
                  en('One of the + Superlative (Plural)')
                ]
              },
              {
                prefix: '(৩) দুটির মধ্যে তুলনা:',
                segments: [
                  en('Pos (as...as)'),
                  t(' ↔ '),
                  en('Comp (Not + er + than)')
                ]
              }
            ],
            example: {
              english:
                'No other boy is as good as he ↔ He is better than any other boy ↔ He is the best boy.',
              bangla: 'তার মতো ভালো ছেলে আর কেউ নেই ↔ সে অন্য যেকোনো ছেলের চেয়ে ভালো ↔ সে সবচেয়ে ভালো ছেলে।',
              speakText: 'He is the best boy.'
            }
          }
        ]
      }
    ]
  },

  // ==================== ৭ম মঞ্জিল ====================
  {
    id: '7',
    order: 7,
    shortTitle: '৭ম মঞ্জিল',
    dayLabel: 'দিন ৭',
    metaBanner: 'দিন ৭ • সবক: ৭ম মঞ্জিল (সাত-সবক: ৫ম–৬ষ্ঠ মঞ্জিল)',
    fullTitle: '৭ম মঞ্জিল: Preposition, Article ও Tag Question-এর চিরন্তন সূত্র',
    topicSummary: 'Preposition, Article ও Tag',
    satSobokLabel: '৫ম–৬ষ্ঠ মঞ্জিল',
    satSobokIds: ['5', '6'],
    blocks: [
      {
        type: 'rules',
        rules: [
          {
            id: 'm7-r1',
            badge: '১',
            title: 'Preposition — সময় ও স্থানের ত্রিভুজ সূত্র (AT, ON, IN)',
            formulaHighlight: 'AT = ঘড়ি/ছোট স্থান • ON = বার/তারিখ/তল • IN = মাস/বছর/বড় স্থান',
            bullets: [
              {
                prefix: 'AT:',
                segments: [
                  t('ঘড়ির নির্দিষ্ট সময় ('),
                  en('at 5 PM'),
                  t('), ছোট স্থান/মহল্লা ('),
                  en('at Molenga, at Shyamnagar'),
                  t('), রাত/দুপুর ('),
                  en('at night, at noon'),
                  t('), বয়স ও মূল্য ('),
                  en('at 20, at 50 taka'),
                  t(')।')
                ]
              },
              {
                prefix: 'ON:',
                segments: [
                  t('বার ও তারিখের আগে ('),
                  en('on Friday, on 16th December'),
                  t('), কোনো তলের ওপরে স্পর্শ করে থাকলে ('),
                  en('on the table'),
                  t('), যানবাহনে চলাচলযোগ্য মেঝে থাকলে ('),
                  en('on a bus/train'),
                  t(')।')
                ]
              },
              {
                prefix: 'IN:',
                segments: [
                  t('মাস, বছর, ঋতু ও শতাব্দীর আগে ('),
                  en('in October, in 2026, in winter'),
                  t('), বড় শহর বা দেশের আগে ('),
                  en('in Satkhira, in Bangladesh'),
                  t('), সকাল/বিকাল ('),
                  en('in the morning'),
                  t('), বদ্ধ ছোট গাড়ি ('),
                  en('in a car/taxi'),
                  t(')।')
                ]
              }
            ],
            example: {
              english: 'He was born at 8 AM on Friday in October in 2005.',
              bangla: 'সে ২০০৫ সালের অক্টোবর মাসের শুক্রবার সকাল ৮টায় জন্মগ্রহণ করেছিল।',
              speakText: 'He was born at 8 AM on Friday in October in 2005.'
            }
          },
          {
            id: 'm7-r2',
            badge: '২',
            title: 'Preposition-এর ৫টি সূক্ষ্ম পার্থক্য সূত্র',
            formulaHighlight: 'Between/Among • Beside/Besides • By/With • In/Into • Since/For',
            bullets: [
              {
                prefix: '(১)',
                segments: [
                  t('দুইয়ের মধ্যে হলে '),
                  en('Between'),
                  t(', অনেকের মধ্যে হলে '),
                  en('Among'),
                  t('।')
                ]
              },
              {
                prefix: '(২)',
                segments: [
                  t('পাশে বোঝাতে '),
                  en('Beside'),
                  t(", আর 'এছাড়াও/অধিকন্তু' বোঝাতে "),
                  en('Besides'),
                  t('।')
                ]
              },
              {
                prefix: '(৩)',
                segments: [
                  t('ব্যক্তি দ্বারা কাজ হলে '),
                  en('By'),
                  t(', আর বস্তু বা যন্ত্র দিয়ে কাজ হলে '),
                  en('With'),
                  t('।')
                ]
              },
              {
                prefix: '(৪)',
                segments: [
                  t('ভেতরে স্থির থাকলে '),
                  en('In'),
                  t(', আর বাইরে থেকে ভেতরে গতিশীল হয়ে প্রবেশ করলে '),
                  en('Into'),
                  t('।')
                ]
              },
              {
                prefix: '(৫)',
                segments: [
                  t('নির্দিষ্ট মেয়াদ/মোট সময় হলে '),
                  en('For'),
                  t(' ('),
                  en('for two hours'),
                  t('), শুরুর বিন্দু হলে '),
                  en('Since'),
                  t(' ('),
                  en('since morning'),
                  t('), এবং ভবিষ্যতে নির্দিষ্ট সময়ের মধ্যে শেষ হওয়া বোঝালে '),
                  en('By / Within'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'Divide the mangoes between the two boys, or among all the boys.',
              bangla: 'আমগুলো দুইজন বালকের মধ্যে অথবা সব বালকের মধ্যে ভাগ করে দাও।',
              speakText: 'Divide the mangoes between the two boys, or among all the boys.'
            }
          }
        ]
      },
      {
        type: 'appropriate-prepositions',
        heading: '৩০টি সর্বাধিক ব্যবহৃত Appropriate Preposition (এক নিঃশ্বাসে মুখস্থ করার ছন্দ)',
        leftColumnTitle: '১–১৫ (শব্দ + Preposition ও অর্থ)',
        rightColumnTitle: '১৬–৩০ (শব্দ + Preposition ও অর্থ)',
        pairs: [
          [
            { id: 1, banglaNumber: '১', segments: [en('Abide by'), t(' — মেনে চলা')], speakText: 'Abide by' },
            { id: 16, banglaNumber: '১৬', segments: [en('Die for'), t(' — দেশের জন্য মরা')], speakText: 'Die for' }
          ],
          [
            { id: 2, banglaNumber: '২', segments: [en('Absented from'), t(' — অনুপস্থিত')], speakText: 'Absented from' },
            { id: 17, banglaNumber: '১৭', segments: [en('Fond of'), t(' — প্রিয়')], speakText: 'Fond of' }
          ],
          [
            { id: 3, banglaNumber: '৩', segments: [en('Accused of'), t(' — অভিযুক্ত')], speakText: 'Accused of' },
            { id: 18, banglaNumber: '১৮', segments: [en('Full of'), t(' — পূর্ণ')], speakText: 'Full of' }
          ],
          [
            { id: 4, banglaNumber: '৪', segments: [en('Addicted to'), t(' — মন্দ কাজে আসক্ত')], speakText: 'Addicted to' },
            { id: 19, banglaNumber: '১৯', segments: [en('Good at'), t(' — দক্ষ')], speakText: 'Good at' }
          ],
          [
            { id: 5, banglaNumber: '৫', segments: [en('Devoted to'), t(' — ভালো কাজে নিবেদিত')], speakText: 'Devoted to' },
            { id: 20, banglaNumber: '২০', segments: [en('Weak in'), t(' — অদক্ষ')], speakText: 'Weak in' }
          ],
          [
            { id: 6, banglaNumber: '৬', segments: [en('Afraid of'), t(' — ভীত')], speakText: 'Afraid of' },
            { id: 21, banglaNumber: '২১', segments: [en('Insist on'), t(' — জেদ করা')], speakText: 'Insist on' }
          ],
          [
            { id: 7, banglaNumber: '৭', segments: [en('Agree with'), t(' — ব্যক্তির সাথে একমত')], speakText: 'Agree with' },
            {
              id: 22,
              banglaNumber: '২২',
              segments: [en('Junior / Senior / Superior / Prior to'), t(' — চেয়ে ছোট/বড়/শ্রেষ্ঠ')],
              speakText: 'Junior to, Senior to, Superior to, Prior to'
            }
          ],
          [
            { id: 8, banglaNumber: '৮', segments: [en('Agree to'), t(' — প্রস্তাবে একমত')], speakText: 'Agree to' },
            { id: 23, banglaNumber: '২৩', segments: [en('Laugh at'), t(' — ঠাট্টা করা')], speakText: 'Laugh at' }
          ],
          [
            { id: 9, banglaNumber: '৯', segments: [en('Angry with'), t(' — ব্যক্তির ওপর রাগান্বিত')], speakText: 'Angry with' },
            { id: 24, banglaNumber: '২৪', segments: [en('Listen to'), t(' — শোনা')], speakText: 'Listen to' }
          ],
          [
            { id: 10, banglaNumber: '১০', segments: [en('Capable of'), t(' — সক্ষম')], speakText: 'Capable of' },
            { id: 25, banglaNumber: '২৫', segments: [en('Look at'), t(' — তাকানো')], speakText: 'Look at' }
          ],
          [
            { id: 11, banglaNumber: '১১', segments: [en('Consist of'), t(' — গঠিত হওয়া')], speakText: 'Consist of' },
            { id: 26, banglaNumber: '২৬', segments: [en('Look after'), t(' — দেখাশোনা করা')], speakText: 'Look after' }
          ],
          [
            { id: 12, banglaNumber: '১২', segments: [en('Consist in'), t(' — নিহিত থাকা')], speakText: 'Consist in' },
            { id: 27, banglaNumber: '২৭', segments: [en('Look for'), t(' — খোঁজা')], speakText: 'Look for' }
          ],
          [
            {
              id: 13,
              banglaNumber: '১৩',
              segments: [en('Depend on / Rely on'), t(' — নির্ভর করা')],
              speakText: 'Depend on, Rely on'
            },
            { id: 28, banglaNumber: '২৮', segments: [en('Proud of'), t(' — গর্বিত')], speakText: 'Proud of' }
          ],
          [
            { id: 14, banglaNumber: '১৪', segments: [en('Deprived of'), t(' — বঞ্চিত')], speakText: 'Deprived of' },
            {
              id: 29,
              banglaNumber: '২৯',
              segments: [en('Sure of'), t(' (নিশ্চিত) • '), en('Satisfied with'), t(' (সন্তুষ্ট)')],
              speakText: 'Sure of, Satisfied with'
            }
          ],
          [
            {
              id: 15,
              banglaNumber: '১৫',
              segments: [en('Die of'), t(' (রোগে মরা) • '), en('Die from'), t(' (অতিরিক্ত কারণে মরা)')],
              speakText: 'Die of, Die from'
            },
            { id: 30, banglaNumber: '৩০', segments: [en('Suffer from'), t(' — ভোগা')], speakText: 'Suffer from' }
          ]
        ]
      },
      {
        type: 'rules',
        rules: [
          {
            id: 'm7-r3',
            badge: '৩',
            title: 'Article (A, An, The)-এর ৩টি গোল্ডেন রুলস',
            formulaHighlight: 'স্বরধ্বনি = An • ইউ/ওয়া ও ব্যঞ্জনধ্বনি = A • নির্দিষ্ট = The',
            bullets: [
              {
                prefix: '(১) A ও An:',
                segments: [
                  t('শব্দের প্রথম অক্ষরের উচ্চারণ বাংলা স্বরবর্ণের (অ, আ, ই, এ, ও) মতো হলে '),
                  en('An'),
                  t(' ('),
                  en('an honest man, an hour, an M.A.'),
                  t(")। ব্যঞ্জনবর্ণ বা 'ইউ' (U) ও 'ওয়া' (O)-এর মতো হলে "),
                  en('A'),
                  t(' ('),
                  en('a university, a European, a one-taka note'),
                  t(')।')
                ]
              },
              {
                prefix: '(২) The:',
                segments: [
                  t('নদী, সাগর, মহাসাগর, পর্বতমালা, দ্বীপপুঞ্জ, ধর্মগ্রন্থ, সংবাদপত্র, জাহাজ, দিক এবং Superlative Degree-এর আগে সর্বদা '),
                  en('The'),
                  t(' বসে।')
                ]
              },
              {
                prefix: '(৩) Cross (X):',
                segments: [
                  t('ভাষার নাম, খেলার নাম, খাবারের নাম (Breakfast/Dinner), রোগ, সকাল-রাতের নাম ও Material/Abstract Noun-এর আগে সাধারণত কোনো Article বসে না।')
                ]
              }
            ],
            example: {
              english: 'He is an honest man who reads the Quran at X night.',
              bangla: 'তিনি একজন সৎ মানুষ যিনি রাতে কুরআন তিলাওয়াত করেন।',
              speakText: 'He is an honest man who reads the Quran at night.'
            }
          },
          {
            id: 'm7-r4',
            badge: '৪',
            title: 'Tag Question-এর ৫টি জাদুকরী সূত্র',
            formulaHighlight: 'Affirmative → Aux+n\'t + Pronoun? • Let\'s → shall we?',
            bullets: [
              {
                prefix: '(১)',
                segments: [
                  t('বাক্য হ্যাঁ-বোধক হলে Tag না-বোধক ('),
                  en("n't"),
                  t('); বাক্য না-বোধক হলে Tag হ্যাঁ-বোধক।')
                ]
              },
              {
                prefix: '(২) ব্যতিক্রম:',
                segments: [
                  en("am I not → aren't I?"),
                  t(' (বা '),
                  en("ain't I?"),
                  t('); '),
                  en("will not → won't"),
                  t('; '),
                  en("shall not → shan't"),
                  t('; '),
                  en("can not → can't"),
                  t('।')
                ]
              },
              {
                prefix: '(৩)',
                segments: [
                  en('Hardly, Scarcely, Rarely, Seldom, Few, Little, Never, Nothing'),
                  t(' থাকলে বাক্যটি নিজেই Negative, তাই Tag হবে হ্যাঁ-বোধক।')
                ]
              },
              {
                prefix: '(৪)',
                segments: [
                  en('Everyone, Everybody, Someone, Nobody, None'),
                  t(' থাকলে Subject হবে '),
                  en('they'),
                  t(' ('),
                  en("Everyone loves him, don't they?"),
                  t(')। '),
                  en('Nothing, Everything, Something'),
                  t(' থাকলে Subject হবে '),
                  en('it'),
                  t('।')
                ]
              },
              {
                prefix: '(৫)',
                segments: [
                  t('Imperative বাক্যে '),
                  en('will you?'),
                  t(' বা '),
                  en("won't you?"),
                  t('; কিন্তু '),
                  en("Let's"),
                  t(' বা '),
                  en('Let us'),
                  t(' থাকলে সর্বদা '),
                  en('shall we?'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'Let us memorize the grammar rules, shall we?',
              bangla: 'চলো গ্রামার নিয়মগুলো মুখস্থ করি, কেমন?',
              speakText: 'Let us memorize the grammar rules, shall we?'
            }
          }
        ]
      }
    ]
  },

  // ==================== ৮ম মঞ্জিল ====================
  {
    id: '8',
    order: 8,
    shortTitle: '৮ম মঞ্জিল',
    dayLabel: 'দিন ৮',
    metaBanner: 'দিন ৮ • সবক: ৮ম মঞ্জিল (সাত-সবক: ৬ষ্ঠ–৭ম মঞ্জিল)',
    fullTitle: '৮ম মঞ্জিল: Completing Sentence, Connectors ও WH-Questions',
    topicSummary: 'Completing, Connectors, WH',
    satSobokLabel: '৬ষ্ঠ–৭ম মঞ্জিল',
    satSobokIds: ['6', '7'],
    blocks: [
      {
        type: 'rules',
        rules: [
          {
            id: 'm8-r1',
            badge: '১',
            title: 'Completing Sentence-এর ১০টি ছাঁচ সূত্র (এক নজরে)',
            formulaHighlight: 'too...to + V1 • so...that + can/could not + V1 • unless/until + Affirmative',
            bullets: [
              {
                prefix: '(ক) Too... to:',
                segments: [
                  t('ব্যক্তিগত অক্ষমতায় '),
                  en('too + adj + to + V1'),
                  t('; ভিন্ন Subject হলে '),
                  en('too + adj + for + (me/him/us) + to + V1'),
                  t('।')
                ]
              },
              {
                prefix: '(খ) So... that:',
                segments: [t('এতই... যে → '), en('Subject + can/could + not + V1'), t('।')]
              },
              {
                prefix: '(গ) So that / In order that:',
                segments: [t('যাতে করে → '), en('Subject + can/could/may/might + V1'), t('।')]
              },
              {
                prefix: '(ঘ) Provided / Provided that / Providing that / In case:',
                segments: [t('যদি (১ম অংশ Future হলে পরের অংশ Present Indefinite)।')]
              },
              {
                prefix: '(ঙ) Unless ও Until/Till:',
                segments: [
                  t('এদের পরের অংশে কখনোই '),
                  en('not'),
                  t(' বসে না, সরাসরি Affirmative ('),
                  en('Sub + Verb'),
                  t(') বসে।')
                ]
              },
              {
                prefix: '(চ) Would that / I wish / Were / Had:',
                segments: [
                  t('অপূর্ণ ইচ্ছা → পরের অংশে '),
                  en('Sub + could + V1'),
                  t(' অথবা '),
                  en('Sub + were + Noun'),
                  t('।')
                ]
              },
              {
                prefix: '(ছ) Would you mind:',
                segments: [t('সরাসরি '), en('(Verb + ing) + ?'), t(' বসে।')]
              },
              {
                prefix: '(জ) Had better ও Would rather... than:',
                segments: [t('এদের পরে সর্বদা '), en('V1'), t(' বসে।')]
              },
              {
                prefix: '(ঝ) It is high time:',
                segments: [t('এর পরে '), en('Subject + V2'), t(' বসে।')]
              },
              {
                prefix: '(ঞ) প্রবাদ বাক্য:',
                segments: [
                  en('Time and tide wait for none'),
                  t(' • '),
                  en('A stitch in time saves nine'),
                  t(' • '),
                  en('All that glitters is not gold'),
                  t(' • '),
                  en('United we stand, divided we fall'),
                  t('।')
                ]
              }
            ],
            example: {
              english: 'The tea is too hot for me to drink. Wait here until I come back.',
              bangla: 'চা-টি আমার পান করার পক্ষে অতিরিক্ত গরম। আমি ফিরে না আসা পর্যন্ত এখানে অপেক্ষা করো।',
              speakText: 'The tea is too hot for me to drink. Wait here until I come back.'
            }
          },
          {
            id: 'm8-r2',
            badge: '২',
            title: 'Sentence Connectors (বাক্যের সংযোজক শব্দের ৬টি ক্যাটাগরি)',
            formulaHighlight: 'Firstly • Moreover • For example • However • Because • Therefore',
            bullets: [
              {
                prefix: 'ক্রম বা ধারাবাহিকতা:',
                segments: [en('Firstly, Secondly, Thirdly, Next, Then, Finally, Lastly')]
              },
              {
                prefix: 'অতিরিক্ত তথ্য যোগ:',
                segments: [en('Besides, Moreover, Furthermore, In addition, Also, Both...and')]
              },
              {
                prefix: 'উদাহরণ দিতে:',
                segments: [en('For example, For instance, Such as, Namely, In other words')]
              },
              {
                prefix: 'বিপরীত অর্থ বা তুলনা:',
                segments: [
                  en(
                    'On the other hand, On the contrary, But, Yet, Still, However, Nevertheless, Nonetheless, Instead, Whereas, While, Though, Although, Despite'
                  )
                ]
              },
              {
                prefix: 'কারণ বোঝাতে:',
                segments: [en('Because, Since, As, For, Due to, Owing to, Because of')]
              },
              {
                prefix: 'ফলাফল বা উপসংহার:',
                segments: [
                  en(
                    'So, Therefore, As a result, Consequently, Thus, Hence, In brief, In short, To sum up, In conclusion'
                  )
                ]
              }
            ],
            example: {
              english: 'He worked hard; therefore, he succeeded in life.',
              bangla: 'সে কঠোর পরিশ্রম করেছিল; তাই সে জীবনে সফল হয়েছে।',
              speakText: 'He worked hard; therefore, he succeeded in life.'
            }
          },
          {
            id: 'm8-r3',
            badge: '৩',
            title: 'WH-Questions তৈরির নিখুঁত সূত্র',
            formulaHighlight: 'WH-Word + Auxiliary Verb + Subject + Main Verb + ?',
            lines: [
              {
                label: 'মূল গঠন:',
                segments: [
                  f(
                    'WH-Word + Auxiliary Verb (do/does/did/am/is/are/have/can/will) + Subject + Main Verb + বাকি অংশ + ?'
                  )
                ]
              }
            ],
            bullets: [
              {
                prefix: 'পরিচয় ও কাজ:',
                segments: [
                  en('Who'),
                  t(' (কে — ব্যক্তি সাবজেক্ট হলে সরাসরি Verb), '),
                  en('Whom'),
                  t(' (কাকে), '),
                  en('Whose'),
                  t(' (কার), '),
                  en('What'),
                  t(' (কী/পেশা)।')
                ]
              },
              {
                prefix: 'সময়, স্থান ও কারণ:',
                segments: [
                  en('When'),
                  t(' (কখন), '),
                  en('Where'),
                  t(' (কোথায়), '),
                  en('Why'),
                  t(' (কেন)।')
                ]
              },
              {
                prefix: 'উপায় ও পরিমাণ:',
                segments: [
                  en('How'),
                  t(' (কীভাবে/কেমন), '),
                  en('How many'),
                  t(' (কতগুলো), '),
                  en('How much'),
                  t(' (কতটুকু), '),
                  en('How long'),
                  t(' (কতক্ষণ), '),
                  en('How far'),
                  t(' (কতদূর), '),
                  en('How often'),
                  t(' (কতবার)।')
                ]
              }
            ],
            example: {
              english: 'He goes to madrasah at 8 AM → When does he go to madrasah?',
              bangla: 'সে সকাল ৮টায় মাদ্রাসায় যায় → সে কখন মাদ্রাসায় যায়?',
              speakText: 'When does he go to madrasah?'
            }
          }
        ]
      }
    ]
  },

  // ==================== ৯ম মঞ্জিল ====================
  {
    id: '9',
    order: 9,
    shortTitle: '৯ম মঞ্জিল',
    dayLabel: 'দিন ৯',
    metaBanner: 'দিন ৯ • সবক: ৯ম মঞ্জিল (সাত-সবক: ৭ম–৮ম মঞ্জিল)',
    fullTitle: '৯ম মঞ্জিল: Modifiers, Punctuation ও Word Formation',
    topicSummary: 'Modifiers, Punctuation',
    satSobokLabel: '৭ম–৮ম মঞ্জিল',
    satSobokIds: ['7', '8'],
    blocks: [
      {
        type: 'rules',
        rules: [
          {
            id: 'm9-r1',
            badge: '১',
            title: 'Modifiers (Pre-modifier ও Post-modifier-এর ৮টি সূত্র)',
            formulaHighlight: 'Pre-modifier + Noun + Post-modifier (Appositive / Participle)',
            lines: [
              {
                segments: [
                  t('Noun-এর আগে বসে তথ্য দিলে '),
                  b('Pre-modifier'),
                  t(', আর পরে বসলে '),
                  b('Post-modifier'),
                  t('।')
                ]
              }
            ],
            bullets: [
              {
                prefix: '(ক) Pre-modify the noun →',
                segments: [t('Adjective ('), en('a good boy'), t(')')]
              },
              {
                prefix: '(খ) Use a Noun-adjective →',
                segments: [t('Noun-এর আগে আরেকটি Noun ('), en('a village doctor, a mango tree'), t(')')]
              },
              {
                prefix: '(গ) Determiner / Article / Quantifier →',
                segments: [en('a, an, the, this, that, these, those, some, many, much, few, little, one, two')]
              },
              {
                prefix: '(ঘ) Use a Possessive →',
                segments: [en('my, our, your, his, her, their, its')]
              },
              {
                prefix: '(ঙ) Use an Intensifier →',
                segments: [en('very, really, extremely, so, quite, fully')]
              },
              {
                prefix: '(চ) Present Participle →',
                segments: [en('Verb + ing'), t(' ('), en('a running train, barking dogs'), t(')')]
              },
              {
                prefix: '(ছ) Past Participle →',
                segments: [t('Verb-এর '), en('V3'), t(' ('), en('a polluted environment, a written letter'), t(')')]
              },
              {
                prefix: '(জ) Appositive (Post-modifier) →',
                segments: [t('Noun-এর ঠিক পরে দুটি কমার ('), en(', ...,'), t(') মাঝে অতিরিক্ত পরিচয় বা পদবি')]
              }
            ],
            example: {
              english: 'Masud, a dedicated student, reads English grammar daily.',
              bangla: 'মাসুদ, একজন নিবেদিতপ্রাণ ছাত্র, প্রতিদিন ইংরেজি গ্রামার পড়ে।',
              speakText: 'Masud, a dedicated student, reads English grammar daily.'
            }
          },
          {
            id: 'm9-r2',
            badge: '২',
            title: 'Pronoun Referencing (সর্বনামের অস্পষ্টতা দূর করার ৪টি সূত্র)',
            formulaHighlight: 'ব্যক্তি = who/whom/whose • বস্তু = which/that • One → one\'s',
            bullets: [
              {
                prefix: '(১)',
                segments: [
                  t('একাধিক ব্যক্তি/বস্তু থাকলে পরের বাক্যে '),
                  en('he/she/it/they'),
                  t(' না লিখে নির্দিষ্ট Noun-টি ('),
                  en('the boy, the teacher'),
                  t(') স্পষ্ট লিখুন।')
                ]
              },
              {
                prefix: '(২)',
                segments: [
                  t('Noun-এর লিঙ্গ ও বচন অনুযায়ী সঠিক Pronoun ('),
                  en('he/she/it/they/this/these'),
                  t(') বসান।')
                ]
              },
              {
                prefix: '(৩)',
                segments: [
                  t('ব্যক্তি হলে '),
                  en('who/whom/whose'),
                  t(', বস্তু বা ইতর প্রাণী হলে '),
                  en('which/that'),
                  t(' বসান।')
                ]
              },
              {
                prefix: '(৪)',
                segments: [
                  en('One'),
                  t(' Subject হলে তার Possessive হিসেবে সর্বদা '),
                  en("one's"),
                  t(' বসে ('),
                  en('his'),
                  t(' নয়)।')
                ]
              }
            ],
            example: {
              english: "One should do one's duty properly.",
              bangla: 'প্রত্যেকেরই নিজ দায়িত্ব সঠিকভাবে পালন করা উচিত।',
              speakText: "One should do one's duty properly."
            }
          },
          {
            id: 'm9-r3',
            badge: '৩',
            title: 'Capitalization ও Punctuation (বিরাম চিহ্নের ৬টি গোল্ডেন রুলস)',
            formulaHighlight: 'Capital • Full Stop (.) • Comma (,) • Semicolon (;) • Apostrophe (\') • "..."',
            bullets: [
              {
                prefix: 'Capital Letter:',
                segments: [
                  t('বাক্যের প্রথম অক্ষর, Proper Noun (ব্যক্তি-স্থান-নদী-পাহাড়-দেশ-জাতি-ধর্মগ্রন্থ), বার ও মাস, আল্লাহর নাম ও তাঁর সর্বনাম, '),
                  en("'I'"),
                  t(' এবং কোটেশনের প্রথম অক্ষর।')
                ]
              },
              {
                prefix: 'Full Stop (.):',
                segments: [
                  t('Assertive, Imperative, Optative বাক্যের শেষে এবং সংক্ষিপ্ত ডিগ্রির ('),
                  en('M.A., B.A.'),
                  t(') পরে।')
                ]
              },
              {
                prefix: 'Comma (,):',
                segments: [
                  t('একই জাতীয় ৩+ শব্দের মাঝে, সম্বোধনের পরে, '),
                  en('Yes/No/Well/However'),
                  t('-এর পরে, এবং Complex বাক্যে '),
                  en('If/Though/Since/When'),
                  t(' অংশটি প্রথমে থাকলে তার শেষে।')
                ]
              },
              {
                prefix: 'Semicolon (;):',
                segments: [
                  t('দুটি স্বাধীন বাক্যের মাঝে Conjunction না থাকলে বা '),
                  en('however, therefore, moreover'),
                  t(' থাকলে তার আগে।')
                ]
              },
              {
                prefix: "Apostrophe ('):",
                segments: [
                  t('অক্ষর বিলুপ্ত করতে ('),
                  en("don't, I'm"),
                  t(') ও অধিকার বোঝাতে ('),
                  en("Karim's book, boys' school"),
                  t(')।')
                ]
              },
              {
                prefix: 'Inverted Comma ("..."):',
                segments: [t('বক্তার হুবহু কথা (Direct Speech) আটকে রাখতে।')]
              }
            ],
            example: {
              english: 'The teacher said, "Honesty is a great virtue."',
              bangla: 'শিক্ষক বললেন, “সততা একটি মহৎ গুণ।”',
              speakText: 'The teacher said, Honesty is a great virtue.'
            }
          },
          {
            id: 'm9-r4',
            badge: '৪',
            title: 'Word Formation (Prefix ও Suffix দিয়ে শব্দ রূপান্তরের সূত্র)',
            formulaHighlight: 'Prefix + Root Word + Suffix (N → V → Adj → Adv)',
            lines: [
              {
                label: 'বিপরীত শব্দ তৈরির Prefix:',
                segments: [
                  en('un'),
                  t(' (unhappy), '),
                  en('in'),
                  t(' (inactive), '),
                  en('im'),
                  t(' (impossible), '),
                  en('il'),
                  t(' (illegal), '),
                  en('ir'),
                  t(' (irregular), '),
                  en('dis'),
                  t(' (dishonest), '),
                  en('mis'),
                  t(' (misuse), '),
                  en('non'),
                  t(' (non-stop), '),
                  en('de'),
                  t(' (devalue)।')
                ]
              },
              {
                label: 'Verb তৈরির Prefix ও Suffix:',
                segments: [
                  t('শুরুতে/শেষে '),
                  en('en'),
                  t(' ('),
                  en('enrich, enable, endanger, enlarge, ensure, shorten, weaken'),
                  t('), অথবা শেষে '),
                  en('fy'),
                  t(' ('),
                  en('beautify, purify'),
                  t('), '),
                  en('ize'),
                  t(' ('),
                  en('realize, memorize'),
                  t(')।')
                ]
              }
            ],
            example: {
              english: 'Success (N) → Succeed (V) → Successful (Adj) → Successfully (Adv)',
              bangla: 'সফলতা (বিশেষ্য) → সফল হওয়া (ক্রিয়া) → সফল (বিশেষণ) → সফলভাবে (ক্রিয়া বিশেষণ)',
              speakText: 'Success, Succeed, Successful, Successfully.'
            }
          }
        ]
      }
    ]
  },

  // ==================== ১০ম মঞ্জিল ====================
  {
    id: '10',
    order: 10,
    shortTitle: '১০ম মঞ্জিল',
    dayLabel: 'দিন ১০',
    metaBanner: 'দিন ১০ • সবক: ১০ম মঞ্জিল (সাত-সবক: ৮ম–৯ম মঞ্জিল)',
    fullTitle: '১০ম মঞ্জিল: ১০০টি সর্বাধিক ব্যবহৃত Strong ও Weak Verbs (ছন্দ চার্ট)',
    topicSummary: '১০০টি Strong ও Weak Verbs',
    satSobokLabel: '৮ম–৯ম মঞ্জিল',
    satSobokIds: ['8', '9'],
    blocks: [
      {
        type: 'verbs-chart'
      }
    ]
  }
];
