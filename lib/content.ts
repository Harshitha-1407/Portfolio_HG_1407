// All copy for the site lives here so the components stay purely presentational.
// Fields wrapped in [ square brackets ] are intentional placeholders waiting to be replaced.

export type NavLink = { label: string; href: string }

export type Project = {
  id: string
  plate: string
  image: string
  imageAlt: string
  title: string
  description: string
  technologies: string[]
  status: string
  href: string | null
}

export type FieldNote = {
  index: string
  category: string
  title: string
  excerpt: string
  meta: string
  href: string | null
}

export type ContactLink = { label: string; value: string; href: string | null }

export const profile = {
  name: 'Harshitha Golla',
  monogram: 'HG',
  role: 'Artificial Intelligence Undergraduate',
  institution: 'SAI University, Chennai',
  location: 'Chennai, India',
  coordinates: '13.08° N · 80.27° E',
  portrait: {
    // Drop a photo into /public/images and set this to '/images/portrait.jpg' to replace the placeholder.
    image: null as string | null,
    alt: 'Portrait of Harshitha Golla',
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
    "I'm an Artificial Intelligence undergraduate interested in exploring the intersections of technology, people and ideas.",
  support:
    'I enjoy questioning conventional approaches, discovering overlooked problems and connecting ideas to explore new possibilities.',
  actions: [
    { label: 'Explore my work', href: '#projects', kind: 'primary' },
    { label: 'Discover how I think', href: '#my-lens', kind: 'ghost' },
  ],
  annotations: {
    top: 'still becoming',
    bottom: 'questions first —',
  },
  caption: {
    fig: 'Fig. 01 — a portrait, to be placed',
    place: 'Chennai',
  },
  placeholderLabel: 'Portrait placeholder',
} as const

export const exploring = {
  label: 'Currently Exploring',
  headline: 'What holds my attention right now.',
  intro:
    'Between lectures and late-night rabbit holes, these are the threads I keep pulling on.',
  items: [
    {
      title: 'Artificial Intelligence',
      description: 'Models, systems and the questions they quietly raise.',
    },
    {
      title: 'Human-centred technology',
      description: 'Designing around people, not just around what is possible.',
    },
    {
      title: 'Problem discovery',
      description: 'Finding what is overlooked before proposing what comes next.',
    },
    {
      title: 'Application development',
      description: 'Turning loose ideas into something that actually works.',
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
    'Four habits shape the way I approach a problem — whether it is a dataset, a classroom or an ordinary afternoon.',
  principles: [
    { number: '01', title: 'Observe', description: 'Notice what is usually walked past.' },
    { number: '02', title: 'Question', description: 'Ask what is being assumed — and by whom.' },
    { number: '03', title: 'Connect', description: 'Look for the thread between distant ideas.' },
    { number: '04', title: 'Build', description: 'Make the thought tangible enough to test.' },
  ],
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
  note: 'Three slots are held open for real projects. Every field on these cards is a marked placeholder, ready to be replaced with the work itself.',
  entryLabel: 'Entry',
  linkLabel: 'View project',
} as const

export const projects: Project[] = [
  {
    id: 'project-01',
    plate: 'Plate 01',
    image: '/images/plate-01.png',
    imageAlt: 'Blank notebook and brass dividers resting on a dark wooden desk',
    title: '[ Project title ]',
    description:
      '[ Short description — the problem it looks at, the questions it began with, and what it set out to make. ]',
    technologies: ['[ Technology ]', '[ Technology ]', '[ Technology ]'],
    status: '[ Status — to be updated ]',
    href: null,
  },
  {
    id: 'project-02',
    plate: 'Plate 02',
    image: '/images/plate-02.png',
    imageAlt: 'Brass wire and beads arranged as an abstract constellation on dark paper',
    title: '[ Project title ]',
    description:
      '[ Short description — what it explores, who it is for, and what changed between the first idea and the last. ]',
    technologies: ['[ Technology ]', '[ Technology ]', '[ Technology ]'],
    status: '[ Status — to be updated ]',
    href: null,
  },
  {
    id: 'project-03',
    plate: 'Plate 03',
    image: '/images/plate-03.png',
    imageAlt: 'A small stack of clothbound books with a dried stem laid across them',
    title: '[ Project title ]',
    description:
      '[ Short description — the overlooked problem, the approach taken, and the questions it left open. ]',
    technologies: ['[ Technology ]', '[ Technology ]', '[ Technology ]'],
    status: '[ Status — to be updated ]',
    href: null,
  },
]

export const beyondCode = {
  label: 'Beyond the Code',
  headline: 'Beyond the Code',
  lead: 'A second-year Artificial Intelligence undergraduate at SAI University, Chennai — most of what shapes the work happens outside the syllabus: in conversations, side projects and the questions that follow me home.',
  note: 'The details below are held open as placeholders for now.',
  entries: [
    { label: 'Academics', value: '[ Degree focus, coursework or academic note — add here ]' },
    { label: 'Campus life', value: '[ Student involvement or community — add here ]' },
    { label: 'Leadership', value: '[ Leadership experience or initiative — add here ]' },
    { label: 'Off-screen', value: '[ Interests beyond programming — add here ]' },
  ],
} as const

export const fieldNotes = {
  label: 'Field Notes',
  headline: {
    lead: 'Notes from the margins',
    emphasis: 'of a degree.',
  },
  intro:
    'A space for future writing — questions, observations, technical explorations and things learned the slow way.',
  entries: [
    {
      index: '01',
      category: 'Question',
      title: '[ Note title ]',
      excerpt:
        '[ One or two lines of the note will sit here — an observation, a question or something learned along the way. ]',
      meta: '[ Date ] · [ Reading time ]',
      href: null,
    },
    {
      index: '02',
      category: 'Observation',
      title: '[ Note title ]',
      excerpt:
        '[ One or two lines of the note will sit here — an observation, a question or something learned along the way. ]',
      meta: '[ Date ] · [ Reading time ]',
      href: null,
    },
    {
      index: '03',
      category: 'Learning',
      title: '[ Note title ]',
      excerpt:
        '[ One or two lines of the note will sit here — an observation, a question or something learned along the way. ]',
      meta: '[ Date ] · [ Reading time ]',
      href: null,
    },
  ] satisfies FieldNote[],
  forthcomingLabel: 'Forthcoming',
  readLabel: 'Read note',
} as const

export const contact = {
  label: 'Contact',
  headline: {
    lead: 'Have something',
    emphasis: 'interesting in mind?',
  },
  intro:
    'A project, a research idea, an internship or simply a question worth chasing — I would like to hear about it.',
  links: [
    { label: 'Email', value: '[ your email address ]', href: null },
    { label: 'LinkedIn', value: '[ your LinkedIn profile ]', href: null },
    { label: 'GitHub', value: '[ your GitHub profile ]', href: null },
  ] satisfies ContactLink[],
  signoff: '— Harshitha',
  addLinkLabel: 'Add link',
} as const

export const footer = {
  note: 'A personal journal of an emerging technologist.',
  setIn: 'Set in Playfair Display & DM Sans',
  backToTop: 'Back to top',
} as const
