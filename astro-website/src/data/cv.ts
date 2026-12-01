// CV entries shared by the homepage (Experience section) and the /cv/ page.
// `heading` and `detail` may contain inline HTML (links, <strong>).

export type CvEntry = {
  heading: string;
  detail?: string;
  date: string;
};

export type CvBlock = {
  id: string;
  label: string;
  entries: CvEntry[];
};

export const education: CvBlock = {
  id: 'education',
  label: 'Education',
  entries: [
    {
      heading: '<strong>University of Notre Dame</strong>',
      detail:
        'Ph.D. in Computer Science · Advisor: <a href="https://engineering.nd.edu/faculty/yanfang-fanny-ye/" target="_blank" rel="noopener">Prof. Fanny Ye</a>',
      date: 'Sep 2026 – Present',
    },
    {
      heading: '<strong>Sichuan University</strong>',
      detail: 'B.Eng. in Cyber Science and Engineering',
      date: 'Sep 2021 – Jun 2026',
    },
  ],
};

export const experience: CvBlock = {
  id: 'experience',
  label: 'Research Experience',
  entries: [
    {
      heading: '<strong>University of Notre Dame</strong>, Visiting Research Student',
      detail:
        'Advisor: <a href="https://sites.nd.edu/xiangliang-zhang/" target="_blank" rel="noopener">Prof. Xiangliang Zhang</a> · Trustworthy Generative Models, LLM Alignment, Agent Evaluation',
      date: 'Aug 2024 – Present',
    },
    {
      heading: '<strong>National University of Singapore</strong>, Summer Workshop Participant',
      detail: 'Advisor: Prof. Tianbai Ma · Cloud Computing, Network Traffic Analysis',
      date: 'Jul 2024',
    },
  ],
};

export const awards: CvBlock = {
  id: 'awards',
  label: 'Honors & Awards',
  entries: [
    {
      heading: 'Provincial Third Prize, China Undergraduate Mathematical Contest in Modeling',
      detail: 'Chinese Society for Industrial and Applied Mathematics (CSIAM)',
      date: 'Nov 2023',
    },
    {
      heading: 'Second-Class Scholarship (Top 10%)',
      detail: 'School of Cyber Science and Engineering, Sichuan University',
      date: 'Sep 2023',
    },
  ],
};

export const service: CvBlock = {
  id: 'service',
  label: 'Academic Service',
  entries: [
    {
      heading: 'Reviewer',
      detail: 'International Conference on Learning Representations (ICLR 2027)',
      date: '2027',
    },
    {
      heading: 'Reviewer',
      detail: 'The ACM Web Conference (WWW 2027)',
      date: '2027',
    },
    {
      heading: 'Reviewer',
      detail: 'AAAI Conference on Artificial Intelligence (AAAI 2026)',
      date: '2026',
    },
    {
      heading: 'Program Committee / Reviewer',
      detail: 'NeurIPS 2025 Workshop on Socially Responsible and Trustworthy Foundation Models',
      date: '2025',
    },
  ],
};
