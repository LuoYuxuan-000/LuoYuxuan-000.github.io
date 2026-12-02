import { profile, type TextPart } from './profile';

export const news: { date: string; parts: TextPart[] }[] = [
  {
    date: '2026-10',
    parts: [
      'Received ', { emphasis: 'Second Prize (Oral Presentation)' },
      ' at the 2nd Beijing Tsinghua Medical AI Forum.',
    ],
  },
  {
    date: '2026-09',
    parts: [
      'Awarded the ', { emphasis: 'National Scholarship' },
      ' (2026), my third consecutive year receiving this honor.',
    ],
  },
  {
    date: '2026-09',
    parts: [
      'Admitted as a direct Ph.D. student to the School of Biomedical Engineering, ',
      { emphasis: 'Tsinghua University' },
      ' (', { label: 'AIMS Lab', href: profile.lab }, ', starting Fall 2027).',
    ],
  },
  {
    date: '2026-06',
    parts: [
      'Our paper ', { label: 'DPO-Clin', href: '#publications', strong: true }, ' was accepted to ',
      { emphasis: 'ECCV 2026' }, '.',
    ],
  },
  {
    date: '2026-05',
    parts: [
      'Named a ', { emphasis: 'Finalist' },
      ' in the 2026 Mathematical Contest in Modeling (MCM/ICM).',
    ],
  },
];
