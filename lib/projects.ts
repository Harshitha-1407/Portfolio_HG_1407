// Project cards and case studies. Everything here is editable.
// Values wrapped in [ square brackets ] are placeholders that have not been confirmed yet.

export type CaseStudyItem = {
  marker?: string
  title?: string
  text?: string
  detail?: string[]
}

export type CaseStudyGroup = { label: string; items: string[] }

export type CaseStudyChipGroup = { label: string; items: string[] }

export type CaseStudySection = {
  id: string
  label: string
  title: string
  paragraphs?: string[]
  quote?: string
  items?: CaseStudyItem[]
  groups?: CaseStudyGroup[]
  chips?: CaseStudyChipGroup[]
  note?: string
  placeholder?: string
}

export type Project = {
  slug: string
  number: string
  title: string
  fullTitle: string
  tagline?: string
  categoryLine: string
  categories: string[]
  summary: string
  status: string
  visual: 'talechemy' | 'lost-found' | 'vander'
  visualLabel: string
  repository: { name: string; language: string; url: string | null }
  // Verified technology labels only — kept deliberately short on the homepage card.
  technologies: string[]
  caseStudy: CaseStudySection[]
}

export const projects: Project[] = [
  {
    slug: 'talechemy',
    number: '01',
    title: 'Talechemy',
    fullTitle: 'Talechemy — Human–AI Collaborative Story and Comic Creator',
    tagline: 'Transforming Ideas into Illustrated Worlds.',
    categoryLine: 'Artificial Intelligence · Human–AI Collaboration · Application Development',
    categories: ['Artificial Intelligence', 'Human–AI Collaboration', 'Application Development'],
    summary:
      'Talechemy explores how human creativity and artificial intelligence can collaborate to transform ideas into illustrated stories and comics, while keeping the creator in control.',
    status: '[ Status — to be confirmed ]',
    visual: 'talechemy',
    visualLabel: 'Project 01 — Storyboard composition',
    repository: { name: 'talechemy-comic-generator', language: 'Python', url: null },
    technologies: ['Python'],
    caseStudy: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Project overview',
        paragraphs: [
          'Talechemy explores a collaborative approach to storytelling and comic creation, where artificial intelligence assists the creative process without taking control away from the human creator.',
          'The concept allows users to develop characters, shape narratives, generate illustrations and refine their stories through AI-assisted suggestions.',
          'The broader concept and the talechemy-comic-generator Python repository are related but distinct in scope: the concept spans a wider imagined workflow, while the repository is the current Python implementation space.',
        ],
      },
      {
        id: 'problem',
        label: 'Problem & opportunity',
        title: 'Problem or opportunity',
        paragraphs: [
          'AI tools can generate stories and images quickly, but it is easy for the creative direction to pass from the creator to the tool.',
          'Talechemy treats that as the opportunity: explore how AI can assist storytelling while the creator stays in charge of the choices, characters and narrative.',
        ],
      },
      {
        id: 'idea',
        label: 'Idea & approach',
        title: 'Idea and proposed solution',
        paragraphs: [
          'Rather than producing a finished story in one direction, the concept places AI assistance inside the creator’s process — suggesting characters, plot directions and illustrations that the user can accept, edit or reject.',
        ],
        quote: 'AI should support creativity, not replace the creator.',
      },
      {
        id: 'features',
        label: 'Core features & concepts',
        title: 'Core features and concepts',
        note: 'These are concepts explored by Talechemy; the implementation state of each idea is tracked separately under Current status.',
        items: [
          {
            title: 'Character development',
            text: 'Characters and their identities are developed with the creator directing who they are.',
          },
          {
            title: 'Narrative shaping',
            text: 'The story, plot and dialogue take shape with room for refinement along the way.',
          },
          {
            title: 'Illustration generation',
            text: 'The concept explores generating illustrations for the narrative once it is approved.',
          },
          {
            title: 'AI-assisted suggestions',
            text: 'AI offers suggestions and alternative creative possibilities rather than a single fixed output.',
          },
          {
            title: 'Human approval',
            text: 'The creator can accept, edit or reject AI-generated suggestions before they become part of the story.',
          },
        ],
      },
      {
        id: 'workflow',
        label: 'Workflow',
        title: 'Planned workflow',
        note: 'Steps describe the concept; they are not a claim that every step is fully implemented.',
        items: [
          {
            marker: '01',
            title: 'Idea Input',
            text: 'The user begins with an initial story idea.',
          },
          {
            marker: '02',
            title: 'Character Development',
            text: 'Characters and their identities are developed.',
          },
          {
            marker: '03',
            title: 'Story Creation',
            text: 'The narrative, plot and dialogue take shape.',
          },
          {
            marker: '04',
            title: 'AI Assistance',
            text: 'AI provides suggestions and alternative creative possibilities.',
          },
          {
            marker: '05',
            title: 'Human Approval',
            text: 'The user can accept, edit or reject AI-generated suggestions.',
          },
          {
            marker: '06',
            title: 'Comic Creation',
            text: 'The approved narrative is transformed into illustrated panels.',
          },
          {
            marker: '07',
            title: 'Final Story',
            text: 'The user brings the story and visuals together.',
          },
        ],
      },
      {
        id: 'technologies',
        label: 'Technologies & implementation',
        title: 'Technologies and implementation',
        chips: [
          { label: 'Verified from the repository', items: ['Python'] },
          {
            label: 'Technologies explored by the concept',
            items: ['HTML', 'CSS', 'JavaScript', 'Next.js', 'Flask', 'SQLite', 'Gemini API'],
          },
        ],
        note: 'The concept and the Python repository differ in scope — technologies listed as explored belong to the broader idea and should not be read as implemented features.',
        placeholder: '[ Implementation notes for the Python repository — to be added ]',
      },
      {
        id: 'process',
        label: 'Process & decisions',
        title: 'Development process and decisions',
        placeholder: '[ Development process and decision notes — to be added ]',
      },
      {
        id: 'challenges',
        label: 'Challenges & learning',
        title: 'Challenges and learning',
        placeholder: '[ Challenges faced and lessons learned — to be added ]',
      },
      {
        id: 'status',
        label: 'Current status',
        title: 'Current project status',
        paragraphs: [
          'Status is intentionally kept editable until it is confirmed, so the portfolio does not claim more than the project currently is.',
        ],
        placeholder: '[ Current status — to be confirmed ]',
      },
      {
        id: 'future',
        label: 'Future possibilities',
        title: 'Future possibilities',
        placeholder: '[ Future possibilities — to be added as the concept develops ]',
      },
    ],
  },
  {
    slug: 'lost-and-found',
    number: '02',
    title: 'Lost & Found',
    fullTitle: 'Lost & Found — University Lost and Found Portal',
    categoryLine: 'Web Application · Campus Technology · Community Problem Solving',
    categories: ['Web Application', 'Campus Technology', 'Community Problem Solving'],
    summary:
      'A university-focused platform designed to help students and staff reconnect with lost belongings through a centralised system for reporting, browsing and discovering lost and found items.',
    status: '[ Status — to be confirmed ]',
    visual: 'lost-found',
    visualLabel: 'Project 02 — Category index composition',
    repository: { name: 'Lost_-_Found', language: 'TypeScript', url: null },
    technologies: ['TypeScript', 'JavaScript', 'CSS'],
    caseStudy: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Project overview',
        paragraphs: [
          'Lost & Found explores how a digital platform can simplify the process of recovering belongings within a university campus.',
          'Instead of relying on scattered announcements, physical notice boards or word of mouth, the platform provides an organised place for students and staff to report missing belongings, browse found items and discover potential matches.',
        ],
      },
      {
        id: 'problem',
        label: 'Problem & opportunity',
        title: 'The problem it looks at',
        paragraphs: [
          'When belongings go missing on campus, information can become scattered across different people and communication channels. This makes it difficult for owners and finders to connect.',
          'Lost & Found aims to bring these reports together in one accessible platform.',
        ],
      },
      {
        id: 'idea',
        label: 'Idea & approach',
        title: 'Idea and proposed solution',
        paragraphs: [
          'A centralised, university-focused portal for lost and found items, where students and staff can report both lost and found belongings, browse existing reports and look for potential matches in one organised place.',
        ],
        groups: [
          {
            label: 'Intended benefits',
            items: [
              'Simplify reporting lost belongings.',
              'Help people discover existing found-item reports.',
              'Encourage community participation.',
              'Organise campus lost and found information.',
              'Reduce dependence on scattered announcements.',
            ],
          },
        ],
      },
      {
        id: 'features',
        label: 'Core features',
        title: 'Core features and functionalities',
        note: 'Documented core functionalities; the current implementation state of each is tracked under Current status.',
        items: [
          {
            marker: '01',
            title: 'User authentication and registration',
            detail: [
              'University email-based registration and validation.',
              'Full name.',
              'University email.',
              'Student or staff ID number.',
              'Contact number.',
              'Login and registration interface.',
              'University membership validation.',
            ],
          },
          {
            marker: '02',
            title: 'Item management',
            text: 'Users can report both lost and found belongings. Each listing supports:',
            detail: [
              'Lost or Found status.',
              'Item title.',
              'Category selection.',
              'Detailed description.',
              'Location.',
              'Date and time.',
              'Optional image upload.',
            ],
          },
          {
            marker: '03',
            title: 'Item categories',
            detail: [
              'Electronics.',
              'Books and Notes.',
              'Keys.',
              'Wallets.',
              'Bags.',
              'Accessories.',
              'Watches.',
              'Others.',
            ],
          },
          {
            marker: '04',
            title: 'Browsing and search',
            detail: [
              'Search across item listings.',
              'Filter by category.',
              'Browse all lost and found reports.',
              'View clear Lost and Found status badges.',
            ],
          },
          {
            marker: '05',
            title: 'User dashboard',
            detail: [
              'Personalised welcome message.',
              'View item counts.',
              'Quick access to post new items.',
              'Manage personal reports.',
              'Logout functionality.',
            ],
          },
        ],
        groups: [
          {
            label: 'Design approach',
            items: [
              'Dark-themed interface.',
              'Purple accent colours.',
              'Animated star background on the authentication screen.',
              'Responsive desktop and mobile interface.',
              'Category icons.',
              'Search interface.',
              'Clear item status indicators.',
            ],
          },
        ],
      },
      {
        id: 'workflow',
        label: 'User journey',
        title: 'User journey',
        note: 'Describes the journey implied by the documented features; a formal user flow has not been documented yet.',
        items: [
          {
            marker: '01',
            title: 'Register or sign in',
            text: 'A student or staff member registers with their university email and membership details.',
          },
          {
            marker: '02',
            title: 'Report an item',
            text: 'Report a lost or found belonging with its category, description, location, date and an optional image.',
          },
          {
            marker: '03',
            title: 'Browse and search',
            text: 'Browse all reports, search listings or filter by category to discover a potential match.',
          },
          {
            marker: '04',
            title: 'Manage reports',
            text: 'Use the personal dashboard to view item counts and manage the reports you have posted.',
          },
        ],
      },
      {
        id: 'technologies',
        label: 'Technologies & implementation',
        title: 'Technologies and implementation',
        chips: [
          { label: 'Repository language (verified)', items: ['TypeScript'] },
          {
            label: 'Documented in project notes',
            items: [
              'Modern JavaScript frontend',
              'Custom CSS',
              'Responsive UI components',
              'Modal dialogs',
              'Category cards',
              'Custom SVG icons',
              'Email-based user validation',
            ],
          },
        ],
        note: 'The specific frontend framework, backend, database and technical architecture are not documented here and remain editable.',
        placeholder: '[ Architecture and implementation notes — to be added ]',
      },
      {
        id: 'process',
        label: 'Process & decisions',
        title: 'Development process and decisions',
        placeholder: '[ Development process and decision notes — to be added ]',
      },
      {
        id: 'challenges',
        label: 'Challenges & learning',
        title: 'Challenges and learning',
        placeholder: '[ Challenges faced and lessons learned — to be added ]',
      },
      {
        id: 'status',
        label: 'Current status',
        title: 'Current project status',
        paragraphs: [
          'Status is intentionally kept editable until it is confirmed, so the portfolio does not claim more than the project currently is.',
        ],
        placeholder: '[ Current status — to be confirmed ]',
      },
      {
        id: 'future',
        label: 'Future possibilities',
        title: 'Future possibilities',
        note: 'Future possibilities — kept separate from the documented current functionality.',
        items: [
          { text: 'Email notifications for potential matches.' },
          { text: 'In-app messaging.' },
          { text: 'QR code-based reporting.' },
          { text: 'Mobile application.' },
          { text: 'Multilingual support.' },
          { text: 'Campus security integration.' },
          { text: 'Administrative analytics.' },
          { text: 'Automated matching of item descriptions.' },
        ],
      },
    ],
  },
  {
    slug: 'vander',
    number: '03',
    title: 'Vander',
    fullTitle: 'Vander — Interest-Based Social Discovery and Collaboration',
    categoryLine: 'Social Technology · Community Discovery · Collaborative Experiences',
    categories: ['Social Technology', 'Community Discovery', 'Collaborative Experiences'],
    summary:
      'An application concept exploring how people with shared interests can discover one another, explore nearby places, participate in quests and find opportunities to collaborate.',
    status: '[ Status — to be confirmed ]',
    visual: 'vander',
    visualLabel: 'Project 03 — Constellation composition',
    repository: { name: 'Vander', language: 'TypeScript', url: null },
    technologies: ['TypeScript'],
    caseStudy: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Project overview',
        paragraphs: [
          'Vander is an application concept designed to connect people who may be strangers but share similar interests, ideas or ambitions.',
          'It explores how technology can bring people together through shared experiences rather than limiting connections to conventional online social networking.',
        ],
      },
      {
        id: 'problem',
        label: 'Problem & opportunity',
        title: 'Problem or opportunity',
        paragraphs: [
          'Conventional online networking tends to connect people who already know each other, or through profiles rather than shared activity.',
          'Vander looks at the space in between: strangers with common interests who might collaborate, explore or simply do something together — if they had a way to find each other.',
        ],
      },
      {
        id: 'idea',
        label: 'Idea & approach',
        title: 'Idea and proposed solution',
        paragraphs: [
          'Connecting people through shared interests and transforming those connections into meaningful experiences.',
          'Vander explores the intersection of social discovery, location-based experiences and collaborative communities.',
          'Rather than focusing only on connecting people online, the concept aims to encourage interactions through shared interests, activities and real-world opportunities.',
        ],
      },
      {
        id: 'features',
        label: 'Core concepts',
        title: 'Core concepts',
        note: 'Concepts the application explores as a concept — see Current status.',
        items: [
          {
            marker: '01',
            title: 'Interest-based discovery',
            text: 'Help people discover strangers who share similar interests and passions.',
          },
          {
            marker: '02',
            title: 'Collaborative quests',
            text: 'Organise quests and shared activities that encourage people to interact, participate and connect.',
          },
          {
            marker: '03',
            title: 'Nearby exploration',
            text: 'Help users discover nearby places and navigate while exploring alongside others.',
          },
          {
            marker: '04',
            title: 'Project and startup collaboration',
            text: 'Create opportunities for people with similar projects, ideas or startup ambitions to connect and collaborate.',
          },
          {
            marker: '05',
            title: 'Meaningful connections',
            text: 'Move beyond basic social networking by encouraging shared experiences, collaboration and discovery.',
          },
        ],
      },
      {
        id: 'workflow',
        label: 'Workflow',
        title: 'User journey and workflow',
        placeholder: '[ User journey and workflow — to be documented as the concept develops ]',
      },
      {
        id: 'technologies',
        label: 'Technologies & implementation',
        title: 'Technologies and implementation',
        chips: [{ label: 'Repository language (verified)', items: ['TypeScript'] }],
        note: 'No framework, backend or additional technologies are documented; they remain editable until verified.',
        placeholder: '[ Additional technologies — to be added ]',
      },
      {
        id: 'process',
        label: 'Process & decisions',
        title: 'Development process and decisions',
        placeholder: '[ Development process and decision notes — to be added ]',
      },
      {
        id: 'challenges',
        label: 'Challenges & learning',
        title: 'Challenges and learning',
        placeholder: '[ Challenges faced and lessons learned — to be added ]',
      },
      {
        id: 'status',
        label: 'Current status',
        title: 'Current project status',
        paragraphs: [
          'Status is intentionally kept editable until it is confirmed, so the portfolio does not claim more than the project currently is.',
        ],
        placeholder: '[ Current status — to be confirmed ]',
      },
      {
        id: 'future',
        label: 'Future possibilities',
        title: 'Future possibilities',
        placeholder: '[ Future possibilities — to be added as the concept develops ]',
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return null
  return projects[(index + 1) % projects.length]
}
