/**
 * Every question and answer on the site. The FAQs page shows all of them, and the landing page
 * shows those with `onLanding`.
 *
 * Answers are HTML, one string for each paragraph. `{{captionLimits}}` and other names in double
 * braces come from `src/config/site.ts` and `src/data/statements.ts`. An `id` is a public link:
 * do not change it after the site is published.
 */
export interface Faq {
  id: string;
  question: string;
  answer: string[];
  onLanding?: boolean;
}

export interface FaqGroup {
  id: string;
  title: string;
  faqs: Faq[];
}

export const faqGroups: FaqGroup[] = [
  {
    id: 'getting-started',
    title: 'Getting started',
    faqs: [
      {
        id: 'what-it-does',
        question: 'What does Said Aloud do, and who is it for?',
        answer: [
          'It does three things. <strong>Listen</strong> shows nearby speech as text. <strong>Note</strong> gives you a private journal for listening situations that were difficult. <strong>Prepare</strong> turns the journal entries and questions you choose into a report for a hearing care appointment.',
          'It is for adults who have difficulty understanding speech, with or without hearing aids. You can use one part of the app without the others.',
          'Family members and hearing care professionals can read what you choose to share with them.',
        ],
      },
      {
        id: 'price-and-account',
        question: 'What does it cost, and do I need an account?',
        onLanding: true,
        answer: [
          'The app is free. There is no subscription, there are no ads, and no features are locked.',
          'You do not need an account. You can start as soon as the app is installed.',
        ],
      },
      {
        id: 'supported-devices',
        question: 'Which devices does it work on? Is there an Android app?',
        onLanding: true,
        answer: [
          'It works on iPhone and iPad with iOS 26 or iPadOS 26 or later. There is no Android app and no Apple Watch app.',
          'Live captions also need a download for the language you choose, of about 30 to 40 MB. The journal and appointment reports work without it.',
        ],
      },
      {
        id: 'app-languages',
        question: 'Which languages is the app itself in?',
        answer: [
          'There are 19: Arabic, Chinese (simplified and traditional), Dutch, English (UK and US), Filipino, French, German, Haitian Creole, Hindi, Italian, Japanese, Korean, Portuguese (Portugal), Russian, Spanish (Spain and Mexico) and Vietnamese.',
          'The app follows the language of your device. To choose another one, open the Settings tab, then App language. Buttons, phrase cards and reports change with it. What you wrote yourself stays as it is.',
          'The language of captions is a separate choice. See <a href="/faqs/#caption-languages">Which languages can captions show?</a>',
        ],
      },
    ],
  },
  {
    id: 'live-captions',
    title: 'Live captions',
    faqs: [
      {
        id: 'start-captions',
        question: 'How do I start captions?',
        answer: [
          'Tap Start Listening on Home, or Start in the Listen tab. The app asks if people nearby know. Tap “Yes, Start” when they do.',
          'The first time, the Listen tab offers a download for your caption language. Tap Download, and start when it has finished.',
          'Tap Pause to take a break, and Stop when you have finished. Captions also stop if you leave the app, lock your device or take a phone call. Tap Resume to go on.',
        ],
      },
      {
        id: 'microphone-permission',
        question: 'Why does the app ask to use the microphone?',
        answer: [
          'Captions need the microphone to pick up nearby speech. The app also uses it when you <a href="/faqs/#who-is-speaking">save someone’s voice</a>. It asks the first time you do either one. The only other permission it can ask for is to send you notifications, and only after you have contacted support.',
          'If you said no, open the Settings app on your device, choose Apps, then Said Aloud, and turn on Microphone.',
        ],
      },
      {
        id: 'which-microphone',
        question: 'Can I use AirPods or another headset as the microphone?',
        answer: [
          'You can use a wired headset. Otherwise the app listens through the microphone of your iPhone or iPad.',
          'It does not use AirPods or other Bluetooth headsets. They are made to pick up your own voice, not the person speaking to you.',
        ],
      },
      {
        id: 'offline-and-speech-model',
        question: 'Do captions work without an internet connection?',
        onLanding: true,
        answer: [
          'Yes, after you have downloaded your caption language once. For the download you need an internet connection and enough free storage.',
          'The app shows the size first, about 30 to 40 MB, and downloads nothing until you tap Download. The file comes from Hugging Face, a company that hosts speech models. It can see your internet address and which languages you download, but never what is said.',
          'To free up space, open the Settings tab, then Downloaded languages, and delete the ones you no longer need. Your saved conversations are kept.',
        ],
      },
      {
        id: 'caption-languages',
        question: 'Which languages can captions show?',
        answer: [
          'There are 95 languages and variants to choose from: Afrikaans, Albanian, Amharic, Arabic (standard and 11 dialects), Armenian, Assamese, Azerbaijani, Bashkir, Belarusian, Bengali, Bosnian, Bulgarian, Burmese, Cantonese, Chinese (simplified and traditional), Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, Georgian, German, Greek, Gujarati, Hebrew, Hindi, Hungarian, Icelandic, Indonesian, Italian, Japanese, Kannada, Kazakh, Khmer, Korean, Kurdish (Kurmanji and Sorani), Kyrgyz, Lao, Latvian, Lithuanian, Macedonian, Malay, Malayalam, Marathi, Mongolian, Norwegian (Bokmål and Nynorsk), Odia, Persian, Polish, Portuguese, Punjabi, Romanian, Russian, Serbian, Sinhala, Slovak, Slovenian, Spanish, Swedish, Tajik, Tamil, Tatar, Telugu, Thai, Turkish, Turkmen, Ukrainian, Urdu, Uzbek and Vietnamese.',
          'To choose one, tap Caption language in the Listen tab or in the Settings tab. Then choose the language that will be spoken. Languages that are listed together share one download, so you can change between them without another one.',
          'The app does not translate. Captions are in the language you choose, so choose the one that people are speaking.',
        ],
      },
      {
        id: 'wrong-captions',
        question: 'Why are captions sometimes wrong?',
        answer: [
          'Captions are made automatically. Noise, distance, and several people talking at once can make them harder to follow. The text may also change while someone is still speaking.',
          'If captions often get the same name or word wrong, <a href="/faqs/#names-and-words">add it to your list</a>.',
          '{{captionLimits}}',
        ],
      },
      {
        id: 'names-and-words',
        question: 'Captions keep getting a name wrong. Can I add it?',
        answer: [
          'Yes. Open the Settings tab, then Names and words, and add names of people or places, medicines, or other words. Captions then recognize them more often, but not always.',
          'There is room for 32 words, and each part of a full name counts as one. Words need at least 3 letters and no symbols, and some writing systems are only partly supported. The app tells you when it cannot use a word.',
        ],
      },
      {
        id: 'better-results',
        question: 'What can I do to get better results?',
        answer: [
          'Place your device near the person speaking, with nothing covering the microphone. On an iPhone, <a href="/faqs/#turn-screen">Turn Screen</a> helps you point it at them. If you can, choose a quieter spot and ask people to speak one at a time.',
          'Captions can still be wrong, so ask again when something matters. A phrase card such as “Could you write that down?” can help you ask, and <a href="/faqs/#type-a-reply">you can write your own</a>.',
        ],
      },
      {
        id: 'turn-screen',
        question: 'What does Turn Screen do?',
        answer: [
          'It turns everything on the screen of an iPhone upside down while captions are on. You can then point the bottom of the iPhone, where the microphone is, at the person speaking, and still read the text.',
          'Tap Turn Screen again to turn it back. It also turns back when you tap Stop. An iPad does not have this button.',
        ],
      },
      {
        id: 'caption-size',
        question: 'Can I make captions larger while people are talking?',
        answer: [
          'Yes. Tap Text Size below the captions and choose Standard, Large or Extra large. Captions do not stop. It is the same choice as in the Settings tab.',
        ],
      },
      {
        id: 'type-a-reply',
        question: 'Can I answer without speaking?',
        answer: [
          'Yes. While captions are on, tap Show a Phrase, then Type a Reply. Tap Show in Large Text, and your words fill the screen for the other person to read. The app never says them aloud, and captions go on behind them.',
          'A reply can have up to 200 characters. It is not kept unless you tap Save to Your Phrases.',
          'To prepare phrases before a conversation, open the Settings tab, then Your phrases. There is room for 20. You find them under Show a Phrase.',
        ],
      },
      {
        id: 'who-is-speaking',
        question: 'Do captions show who is speaking?',
        answer: [
          'Only for people whose voice you saved. Captions then show their name after a few seconds of speech, and “Unknown speaker” for everyone else. If you save no voices, captions show only the words.',
          'To save a voice, ask the person first. Then open the Settings tab, then Voices, enter a name, and let the person talk. It takes about 15 seconds of speech. There is room for 25 voices.',
          'Names can be missing or wrong, especially with noise or short answers, or when people talk at the same time. “Unknown speaker” can also be someone you saved, if the voice was not clear enough to be sure.',
          'Voices are recognized on your device. See <a href="/faqs/#saved-voices">What does the app keep when I save a voice?</a>',
        ],
      },
      {
        id: 'telling-people-nearby',
        question: 'Should I tell people nearby that I am using captions?',
        answer: [
          'Yes. Captions can show what anyone near you says, so tell people before you start. You could say: “I am using captions to help me follow. Is that all right?”',
          'Before you save someone’s voice, ask that person too. Save it only if they agree.',
          'The rules about capturing conversations differ from place to place. Please follow the law where you are.',
        ],
      },
    ],
  },
  {
    id: 'saved-conversations-and-journal',
    title: 'Saved conversations and journal',
    faqs: [
      {
        id: 'what-is-saved',
        question: 'Are captions saved?',
        answer: [
          'Only if you save them. After you tap Stop, choose Save Text. If you do not save, the text is gone when you discard it or close the app.',
          'In a very long conversation, the oldest text is removed to make room for new text, and the app tells you. That is roughly after an hour of listening.',
        ],
      },
      {
        id: 'edit-and-delete',
        question: 'Can I change or delete what I saved?',
        answer: [
          'You can edit or delete a journal entry at any time. You can rename or delete a saved conversation, but you cannot change its words or the names of speakers.',
          'To find saved conversations, tap Saved Conversations on Home or in the Listen tab. There is no search inside them.',
        ],
      },
      {
        id: 'conversations-stay-separate',
        question: 'Are conversations added to my journal or to a report?',
        answer: [
          'No. Saved conversations are separate. The app never adds them to your journal or to a report.',
        ],
      },
    ],
  },
  {
    id: 'appointment-reports',
    title: 'Appointment reports',
    faqs: [
      {
        id: 'what-is-in-a-report',
        question: 'What is in a report, and what is left out?',
        answer: [
          'You choose the dates to cover. All journal entries from those dates are included at first, and you can turn off any you want to leave out. For each entry, the report shows the date, the place, what was difficult, the noise level and what you tried. It also counts how often you recorded each place and difficulty, and lists up to 10 questions.',
          'Your ratings, your notes, and your device and program names are left out unless you turn them on.',
        ],
      },
      {
        id: 'pdf-and-plain-text',
        question: 'Can I print a report or send it by email?',
        answer: [
          'Yes. You can share a report as a PDF, which is best for printing, or as plain text. Tap Preview Report first to see exactly what will be shared. Then tap Share and choose where to send it.',
        ],
      },
      {
        id: 'clinical-assessment',
        question: 'Is the report a clinical assessment?',
        answer: [
          'No. The report repeats and counts what you wrote. It does not explain it, score it or suggest a cause. It says so at the top: “User-reported observations; not a clinical assessment.”',
        ],
      },
    ],
  },
  {
    id: 'privacy-and-data',
    title: 'Privacy and data',
    faqs: [
      {
        id: 'recording-and-storage',
        question: 'Is audio recorded, and where is my information kept?',
        onLanding: true,
        answer: [
          'Audio is never recorded. Speech is turned into text on your device.',
          'What you save stays on your device. The app does not send it to us, and it does not sync with your other devices. If you back up your device, the backup may include what you saved, but not saved voices. Our <a href="/privacy/">privacy policy</a> has the details.',
        ],
      },
      {
        id: 'saved-voices',
        question: 'What does the app keep when I save a voice?',
        answer: [
          'The name you enter, and numbers that describe the voice. The app uses them to recognize the person in captions. It does not keep the sound.',
          'They stay on your device. They are never sent to us or anyone else, they are not part of a backup, and they cannot be read while your device is locked.',
          'To delete a voice, open the Settings tab, then Voices. Conversations that you already saved keep the name.',
        ],
      },
      {
        id: 'new-device-and-export',
        question: 'How do I export my data or move to a new device?',
        answer: [
          'Open the Settings tab, then Privacy and Data, then Export All Data. This makes one file with everything you saved. For saved voices, it has only the names. The file is not encrypted, so keep it somewhere safe.',
          'You can keep the file as a copy, but this version of the app cannot import it on a new device.',
        ],
      },
      {
        id: 'delete-everything',
        question: 'How do I delete everything?',
        answer: [
          'Open the Settings tab, then Privacy and Data, then Delete All Data. This removes your conversations, journal entries, appointment drafts, names and words, phrases, saved voices, settings and downloaded languages from the app. You cannot undo it.',
          'You can also delete the app from your device. Neither one affects backups, copies you already shared or exported, or support tickets you already sent us. Our <a href="/privacy/#11-support-tickets">privacy policy</a> explains how to have tickets deleted.',
        ],
      },
    ],
  },
  {
    id: 'safety-and-support',
    title: 'Safety and support',
    faqs: [
      {
        id: 'medical-use-and-emergencies',
        question: 'Can I use the app for medical information or in an emergency?',
        onLanding: true,
        answer: [
          'Please do not rely on it for either. {{notMedical}}',
          'In an emergency, contact your local emergency services directly. For questions about your hearing, talk to a hearing care professional.',
        ],
      },
      {
        id: 'contact-support',
        question: 'How do I contact support?',
        answer: [
          'In the app, open the Settings tab, then Contact Support, then Report a problem. Our replies arrive in the app too, under My tickets. This is the only way to contact support: we have no support email address or phone number.',
          'Tell us what you were doing and what happened. The app adds its version, your version of iOS or iPadOS, whether you use an iPhone or an iPad, and the language of the app. You can also add a screenshot and a list of recent app activity.',
          'If the ticket cannot be sent, for example without an internet connection, the app can keep it on your device for up to 7 days. To send it, open Contact Support again and tap Send now.',
          'We cannot see your conversations or your journal. Please leave those, and any health information, out of the ticket and the screenshot.',
        ],
      },
      {
        id: 'reply-notifications',
        question: 'Why does the app ask to send notifications?',
        answer: [
          'To tell you when we have replied to a support ticket. The app asks only after you have sent your first ticket, and it sends no other notifications.',
          'A notification does not show the reply itself. If you say no, you can still read our replies in the app, under My tickets.',
        ],
      },
    ],
  },
];

export const shortFaqs: Faq[] = faqGroups.flatMap(({ faqs }) => faqs).filter(({ onLanding }) => onLanding);
