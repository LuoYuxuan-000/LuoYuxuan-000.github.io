import type { ImageMetadata } from 'astro';
import framework from '../assets/dpo-clin-framework.webp';

export interface Publication {
  id: string;
  venue: string;
  title: string;
  authors: { name: string; equal?: boolean; self?: boolean }[];
  description: string;
  paper: string;
  arxiv: string;
  code: string;
  image: ImageMetadata;
  imageAlt: string;
  bibtex: string;
}

export const publications: Publication[] = [
  {
    id: 'dpo-clin',
    venue: 'ECCV 2026',
    title: 'Linguistically-Aligned and Visually-Grounded Preference Optimization for Clinically-Augmented Medical Report Generation',
    authors: [
      { name: 'Qiang Hu', equal: true },
      { name: 'Yuxuan Luo', equal: true, self: true },
      { name: 'Yingjie Guo' },
      { name: 'Hao Wang' },
      { name: 'Qimei Wang' },
      { name: 'Qiang Li' },
      { name: 'Zhiwei Wang' },
    ],
    description: 'A multimodal preference optimization framework combining entity-level clinical alignment with retrieval-augmented visual grounding to improve the factual accuracy and clinical fidelity of medical report generation.',
    paper: 'https://link.springer.com/chapter/10.1007/978-3-032-37211-6_11',
    arxiv: 'https://arxiv.org/abs/2608.08494',
    code: 'https://github.com/Huster-Hq/DPO-Clin',
    image: framework,
    imageAlt: 'DPO-Clin framework overview showing supervised training, preference data curation, and preference optimization',
    bibtex: `@InProceedings{10.1007/978-3-032-37211-6_11,
  author = {Hu, Qiang and Luo, Yuxuan and Guo, Yingjie and Wang, Hao and Wang, Qimei and Li, Qiang and Wang, Zhiwei},
  editor = {Favaro, Paolo and Kukelova, Zuzana and Maki, Atsuto and Rohrbach, Anna and Schindler, Konrad and Tombari, Federico},
  title = {Linguistically-Aligned and Visually-Grounded Preference Optimization for Clinically-Augmented Medical Report Generation},
  booktitle = {Computer Vision -- ECCV 2026},
  year = {2026},
  publisher = {Springer Nature Switzerland},
  address = {Cham},
  pages = {187--204},
  isbn = {978-3-032-37211-6},
  doi = {10.1007/978-3-032-37211-6_11}
}`,
  },
];
