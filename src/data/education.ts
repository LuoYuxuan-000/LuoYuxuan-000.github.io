import { profile } from './profile';

export const education = [
  {
    period: '2027 –',
    school: 'Tsinghua University',
    location: 'Beijing, China',
    program: 'Incoming Ph.D. Student, School of Biomedical Engineering',
    advisor: profile.advisor,
  },
  {
    period: '2023 – 2027',
    school: 'Huazhong University of Science and Technology (HUST)',
    location: 'Wuhan, China',
    program: 'B.Eng. in Biomedical Engineering, School of Life Science and Technology',
  },
] as const;
