export type TextPart = string | { emphasis: string } | { label: string; href: string; strong?: boolean };

const lab = 'https://zhouhy.org/';
const advisor = { name: 'Hong-Yu Zhou', url: lab };

export const profile = {
  name: 'Yu-Xuan Luo',
  chineseName: '罗宇轩',
  discipline: 'Biomedical Engineering · Huazhong University of Science and Technology',
  appointment: 'Incoming Ph.D. Student · AIMS Lab, Tsinghua University (Fall 2027)',
  location: 'Wuhan, China',
  email: 'lyx050112@gmail.com',
  scholar: 'https://scholar.google.com/citations?user=atTs9ScAAAAJ',
  github: 'https://github.com/LuoYuxuan-000',
  orcid: 'https://orcid.org/0009-0008-1719-9454',
  lab,
  advisor,
  about: [
    [
      'I am an undergraduate student in Biomedical Engineering at the School of Life Science and Technology, Huazhong University of Science and Technology (HUST). Starting in Fall 2027, I will join the ',
      { label: 'AIMS Lab', href: lab },
      ' at the School of Biomedical Engineering, Tsinghua University, as a Ph.D. student advised by Prof. ',
      { label: advisor.name, href: advisor.url },
      '.',
    ],
    [
      'My research lies at the intersection of ',
      { emphasis: 'medical AI' }, ', ',
      { emphasis: 'multimodal vision–language models' }, ', and ',
      { emphasis: 'reliable clinical decision support' },
      '. I am particularly interested in aligning foundation models with grounded visual and clinical evidence—improving factual faithfulness, reasoning reliability, and real-world trustworthiness in high-stakes healthcare settings.',
    ],
  ],
  copyrightYear: 2026,
} as const;
