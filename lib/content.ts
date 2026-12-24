// All homepage copy lives here so the components stay purely presentational.
// Field Notes entries and article bodies live in lib/field-notes.ts.
// Values wrapped in [ square brackets ] are intentional placeholders waiting to be replaced.

export type NavLink = { label: string; href: string }

export type ContactLink = {
  label: string
  value: string
  href: string
  ariaLabel: string
  external?: boolean
}

export const profile = {
  name: 'Harshitha Golla',
  monogram: 'HG',
  role: 'Artificial Intelligence Undergraduate',
  institution: 'SAI University, Chennai',
  identity: 'AI Undergraduate · Emerging Technologist · Curious Builder',
  location: 'Chennai, India',
  coordinates: '13.08° N · 80.27° E',
  portrait: {
    // Set this to null to show the monogram placeholder instead of the photo.
    image: '/images/portrait.png' as string | null,
    alt: 'Harshitha Golla, photographed in a mirror selfie',
  },
} as const

export const nav: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'My Lens', href: '#my-lens' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Field Notes', href: '#field-notes' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  headline: {
    lead: 'Beyond the obvious.',
    emphasis: 'Curiosity into creation.',
  },
  intro:
    "I'm an Artificial Intelligence undergraduate at SAI University, Chennai, interested in exploring the intersections of technology, people and ideas.",
  support:
    'I enjoy questioning conventional approaches, discovering overlooked problems and connecting seemingly unrelated ideas to explore new possibilities.',
  actions: [
    { label: 'Explore my work', href: '#projects', kind: 'primary' },
    { label: 'Discover how I think', href: '#my-lens', kind: 'ghost' },
  ],
  annotations: {
    top: 'still becoming',
    bottom: 'questions first —',
  },
  caption: {
    fig: 'Fig. 01 — Harshitha Golla',
    place: 'Chennai',
  },
  placeholderLabel: 'Portrait placeholder',
} as const

export const exploring = {
  label: 'Currently Exploring',
  headline: 'What holds my attention right now.',
  intro:
    'A snapshot of what currently holds my attention — a working list that shifts as my interests evolve.',
  items: [
    {
      number: '01',
      title: 'Artificial Intelligence',
      description:
        'Exploring intelligent systems, machine learning and the possibilities and limitations of AI.',
    },
    {
      number: '02',
      title: 'Human-centred Technology',
      description:
        'Interested in how technology can work alongside people and address meaningful human needs.',
    },
    {
      number: '03',
      title: 'Problem Discovery',
      description:
        'Exploring overlooked problems, questioning assumptions and understanding real needs before proposing solutions.',
    },
    {
      number: '04',
      title: 'Application Development',
      description:
        'Learning to transform ideas into practical applications through experimentation and building.',
    },
  ],
  questionLabel: 'An open question',
  question:
    'How can technology connect fragmented ideas and solve problems that often go unnoticed?',
} as const

export const lens = {
  label: 'My Lens',
  headline: {
    lead: 'I don’t start with solutions.',
    emphasis: 'I start with questions.',
  },
  intro:
    'I’m interested in understanding the problem before deciding what the solution should look like. My approach combines observation, questioning, connecting ideas, investigation and experimentation.',
  principles: [
    {
      number: '01',
      title: 'Notice',
      description: 'Recognise overlooked details, patterns and problems.',
    },
    {
      number: '02',
      title: 'Question',
      description: 'Challenge assumptions and understand why something works the way it does.',
    },
    {
      number: '03',
      title: 'Connect',
      description: 'Bring together different ideas, technologies and perspectives.',
    },
    {
      number: '04',
      title: 'Investigate',
      description: 'Explore real needs, research possibilities and understand constraints.',
    },
    {
      number: '05',
      title: 'Build',
      description: 'Experiment, prototype and turn ideas into something tangible.',
    },
    {
      number: '06',
      title: 'Reflect',
      description: 'Evaluate what worked, what didn’t and what could be improved.',
    },
  ],
  footnote: 'A personal philosophy, not a fixed process — every project bends it a little differently.',
  link: {
    label: 'See how the approach takes shape in Field Notes',
    href: '#field-notes',
  },
} as const

export const selectedWork = {
  label: 'Selected Work',
  headline: {
    lead: 'Space for work',
    emphasis: 'worth showing.',
  },
  note: 'Three projects from different parts of my development journey — human–AI collaboration, practical problem-solving and social technology.',
  entryLabel: 'Project',
  linkLabel: 'View case study',
} as const

export const beyondCode = {
  label: 'Beyond the Code',
  headline: 'Beyond the Code',
  intro: [
    'I’m currently pursuing a Bachelor of Technology in Artificial Intelligence at SAI University, Chennai.',
    'My academic journey has exposed me to areas including artificial intelligence, machine learning, data science and fintech. Alongside my coursework, I enjoy exploring application development, experimenting with ideas and understanding how technology can address real-world problems.',
    'I’m particularly interested in interdisciplinary thinking — discovering how concepts from different fields can come together to create new possibilities.',
    'I’m still exploring the kind of technologist I want to become, and I see learning, experimenting and building as an important part of that journey.',
  ],
  education: {
    label: 'Education',
    degree: 'B.Tech in Artificial Intelligence',
    school: 'SAI University, Chennai',
    standing: 'Second-year undergraduate',
    rows: [
      { label: 'Academic achievement', value: '9.48 CGPA after first year' },
      {
        label: 'Additional learning',
        value: 'IIT Madras BS in Data Science — [ participation status to be confirmed ]',
      },
    ],
  },
  involvement: {
    label: 'Leadership & campus involvement',
    roles: [
      {
        title: 'Student Representative — School of AI',
        description:
          'Involved in student representation, communication and raising academic or student-related concerns.',
      },
      {
        title: 'Hostel Committee Administrator',
        description:
          'Involved in coordinating hostel-related concerns, gathering student feedback and communicating issues through the committee.',
      },
    ],
  },
  interests: {
    label: 'Academic interests',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Human-Centred AI',
      'Data Science',
      'Business Analytics',
      'FinTech',
    ],
  },
  beyondAcademics: {
    label: 'Beyond academics',
    value: '[ Personal interests and creative pursuits — to be added ]',
  },
} as const

export const contact = {
  label: 'Contact',
  headline: {
    lead: 'Have something',
    emphasis: 'interesting in mind?',
  },
  intro:
    'A project, an interesting problem, a research idea or an opportunity to collaborate — I’m open to meaningful conversations and new possibilities.',
  links: [
    {
      label: 'Email',
      value: 'srimahahari1407@gmail.com',
      href: 'mailto:srimahahari1407@gmail.com',
      ariaLabel: 'Email Harshitha Golla at srimahahari1407@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'Harshitha Golla',
      href: 'https://www.linkedin.com/in/harshitha-golla-58711037b/',
      ariaLabel: 'Harshitha Golla on LinkedIn (opens in a new tab)',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'Harshitha-1407',
      href: 'https://github.com/Harshitha-1407',
      ariaLabel: 'Harshitha-1407 on GitHub (opens in a new tab)',
      external: true,
    },
  ] satisfies ContactLink[],
  signoff: '— Harshitha',
} as const

export const footer = {
  note: 'A personal journal of an emerging technologist.',
  setIn: 'Set in Playfair Display & DM Sans',
  backToTop: 'Back to top',
} as const
