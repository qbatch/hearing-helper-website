/**
 * Invented sample content for the pictures of the app. It has no names and no medical details.
 * Labels and their order follow the app: `ExperienceSummary.swift` and `AppointmentReport.swift`.
 */

/** The app shows a phrase as large as it fits. `size` is that size on an iPhone, in points. */
export const phrases = [
  { id: 'repeat', text: 'Could you repeat that?', size: 114 },
  { id: 'slowly', text: 'Please speak a little more slowly', size: 92 },
  { id: 'write', text: 'Could you write that down?', size: 92 },
  /** The app's example of a phrase that the user wrote: `OwnPhrasesView.swift`. */
  { id: 'own', text: 'Please face me when you speak', size: 92 },
];

export const journalEntry = {
  when: 'November 14, 2026 at 12:30 PM',
  place: 'Restaurant or café',
  difficulties: [
    { text: 'Background noise', icon: 'waveform' },
    { text: 'Several people talking', icon: 'people' },
  ],
  note: 'We were seated next to the kitchen. I missed most of the jokes.',
  /** `rating` is a step from 1 to 5. */
  facts: [
    { label: 'Background noise', value: 'Noisy' },
    { label: 'Speech clarity', value: 'Hard', rating: 2 },
    { label: 'Listening effort', value: 'High', rating: 4 },
  ],
} as const;

/** The latest entries on Home, newest first. They are the same ones as in the report below. */
export const recentEntries = [
  { day: '5', month: 'Dec', place: 'Restaurant or café', highlight: 'Background noise and Several people talking' },
  { day: '22', month: 'Nov', place: 'Home or family', highlight: 'Distance from the speaker and Missed words' },
] as const;

export interface ReportGroup {
  heading?: string;
  rows: string[];
}

export interface ReportSection {
  heading: string;
  groups: ReportGroup[];
}

export const report = {
  title: 'Hearing appointment report',
  statement: 'User-reported observations; not a clinical assessment.',
  pages: [
    [
      {
        heading: 'About this report',
        groups: [
          {
            rows: [
              'Report name: Winter visit',
              'Appointment date: December 9, 2026',
              'Dates covered: November 9, 2026 to December 8, 2026',
              'Time zone for all dates: Eastern Time',
              'Report created: December 8, 2026',
              'Journal entries included: 3',
            ],
          },
        ],
      },
      {
        heading: 'How often each was recorded',
        groups: [
          {
            heading: 'Where',
            rows: ['Home or family: 1 of 3 entries', 'Restaurant or café: 2 of 3 entries'],
          },
          {
            heading: 'What was difficult',
            rows: [
              'One entry can have several difficulties, so these can add up to more than the number of entries.',
              'Background noise: 2 of 3 entries',
              'Distance from the speaker: 1 of 3 entries',
              'Several people talking: 2 of 3 entries',
              'Missed words: 1 of 3 entries',
            ],
          },
        ],
      },
    ],
    [
      {
        heading: 'Journal entries, oldest first',
        groups: [
          {
            heading: 'November 14, 2026 at 12:30 PM',
            rows: [
              'Where: Restaurant or café',
              'What was difficult: Background noise and Several people talking',
              'Background noise: Noisy',
              'What you tried: Moved to a table by the window',
            ],
          },
          {
            heading: 'November 22, 2026 at 6:00 PM',
            rows: [
              'Where: Home or family',
              'What was difficult: Distance from the speaker and Missed words',
              'Background noise: Quiet',
              'What you tried: Asked to talk in the same room',
            ],
          },
          {
            heading: 'December 5, 2026 at 1:15 PM',
            rows: [
              'Where: Restaurant or café',
              'What was difficult: Background noise and Several people talking',
              'Background noise: Very noisy',
            ],
          },
        ],
      },
      {
        heading: 'Questions for the appointment',
        groups: [
          {
            rows: [
              '1. What could help me follow conversations in restaurants?',
              '2. What can my family and friends do to make conversations easier?',
            ],
          },
        ],
      },
    ],
  ] satisfies ReportSection[][],
};
