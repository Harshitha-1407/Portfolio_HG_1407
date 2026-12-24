// Field Notes — the journal section of the portfolio.
// Each note is plain data: edit titles, dates, categories and blocks freely.
// These are exploratory sample articles, not reports of finished research.

export type NoteBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'question'; label: string; text: string }

export type NoteVisualVariant = 'collaborator' | 'friction' | 'building' | 'intersections'

export type FieldNoteEntry = {
  slug: string
  index: string
  category: string
  title: string
  subtitle: string
  excerpt: string
  date: string
  readingTime?: string
  visual: NoteVisualVariant
  visualCaption: string
  // Keep content as null to leave a note as a "Forthcoming" placeholder.
  content: NoteBlock[] | null
}

export type FieldNotesContent = {
  label: string
  headline: { lead: string; emphasis: string }
  intro: string
  categories: { number: string; title: string; description: string }[]
  entriesLabel: string
  entriesNote: string
  entries: FieldNoteEntry[]
  forthcomingLabel: string
  readLabel: string
}

export const fieldNotes: FieldNotesContent = {
  label: 'Field Notes',
  headline: {
    lead: 'Notes from the margins',
    emphasis: 'of a degree.',
  },
  intro:
    'A personal research and exploration journal — things I discover, questions I explore, technologies I learn and ideas I investigate.',
  categories: [
    {
      number: '01',
      title: 'AI & Technology',
      description:
        'Explorations of artificial intelligence, emerging technologies and their possibilities.',
    },
    {
      number: '02',
      title: 'Questions & Observations',
      description: 'Overlooked problems, assumptions worth questioning and interesting observations.',
    },
    {
      number: '03',
      title: 'Building & Learning',
      description:
        'Technical experiments, lessons from application development and reflections on projects.',
    },
    {
      number: '04',
      title: 'Intersections',
      description:
        'Ideas connecting technology, people, data, business and other disciplines.',
    },
  ],
  entriesLabel: 'Sample articles',
  entriesNote: 'Four exploratory notes — written to think things through, kept editable as they evolve.',
  entries: [
    {
      slug: 'when-ai-becomes-a-collaborator',
      index: '01',
      category: 'AI & Technology',
      title: 'When AI becomes a collaborator, not just a tool',
      subtitle:
        'On moving from generation to partnership — and what that asks of the human in the loop.',
      excerpt:
        'Artificial intelligence is usually described as a tool that turns input into output. This note explores a different relationship: one where AI suggests and responds while human judgement keeps the creator in control.',
      date: 'December 2026',
      visual: 'collaborator',
      visualCaption: 'Fig. 01 — From one-way generation to a shared loop of suggestion and judgement.',
      content: [
        {
          type: 'paragraph',
          text: "Most conversations about artificial intelligence still describe it the way we describe a hammer or a spreadsheet: you give it something, it gives you something back. That framing is useful, but it quietly decides the relationship before the relationship has begun.",
        },
        {
          type: 'paragraph',
          text: 'A tool waits to be used. A collaborator participates. The difference is subtle in a demonstration and enormous in practice — especially in creative work, where the quality of the result depends on the quality of the back-and-forth rather than the speed of the first answer.',
        },
        {
          type: 'question',
          label: 'The question underneath',
          text: 'What changes when we stop asking AI to produce things for us, and start asking it to think with us?',
        },
        { type: 'heading', text: 'The tool model and its limits' },
        {
          type: 'paragraph',
          text: 'In the tool model, the human does all the thinking first: decide what you want, write a prompt, receive an output, judge whether it is good. The process is a pipeline — one direction, a beginning and an end. It is efficient, but it has no room for everything that happened before the request: the hesitation, the false starts, the half-formed question.',
        },
        {
          type: 'paragraph',
          text: 'That is why a first output so often feels either magical or useless. It answered the prompt we were able to articulate, not the question we were actually circling. The pipeline rewards precision at the moment of asking, which is often the moment a creative person is least precise.',
        },
        { type: 'heading', text: 'What makes a collaborator' },
        {
          type: 'paragraph',
          text: 'Collaboration is a loop, not a pipeline. A good collaborator does more than return a finished answer: they offer alternatives, name assumptions, ask what you meant, and occasionally push back. They can be wrong, and being wrong is part of how they contribute.',
        },
        {
          type: 'paragraph',
          text: 'The most useful moments with an AI system rarely feel like receiving an answer. They feel like being nudged: a different phrasing that shows what you were trying to say, a suggestion you reject immediately but that clarifies why, a plausible direction that exposes a gap in your own thinking.',
        },
        {
          type: 'list',
          items: [
            'Exploration is not the same as completion.',
            'Suggestions are more valuable when they arrive as options, not verdicts.',
            'Disagreement can be a feature — rejecting a proposal is itself a form of thinking.',
          ],
        },
        { type: 'heading', text: 'Keeping the human in the loop, meaningfully' },
        {
          type: 'paragraph',
          text: 'A loop only works if the human inside it is actually steering. There is a real difference between approving something and deciding it. If a suggestion is accepted every time because checking takes effort, the loop collapses back into a pipeline with extra steps.',
        },
        {
          type: 'paragraph',
          text: 'Meaningful control means keeping judgement, taste and responsibility in human hands: deciding what the work is for, which direction fits, and what to leave out. This is the idea behind Talechemy’s central philosophy — AI should support creativity, not replace the creator. The person stays accountable for the whole, while the system contributes possibilities to a part of it.',
        },
        { type: 'quote', text: 'AI should support creativity, not replace the creator.' },
        {
          type: 'paragraph',
          text: 'That principle is easy to agree with in a sentence and hard to honour in a workflow. Honouring it means designing for the pause before acceptance — the moment where a person can genuinely say no, ask for something different, or fold the suggestion into their own idea.',
        },
        { type: 'heading', text: 'The case for a collaborative future' },
        {
          type: 'paragraph',
          text: 'It is tempting to imagine the future of AI only as a question of capability: what can the model do next? A more interesting question is relational: what will people be able to think, try and make that they could not manage alone?',
        },
        {
          type: 'paragraph',
          text: 'In that future, the most valuable skill is not prompting but judgement — knowing what to ask, what to discard, and when to close the laptop and think without it. The technology will keep changing; the habits of a careful collaborator will not.',
        },
        { type: 'heading', text: 'Closing thought' },
        {
          type: 'paragraph',
          text: 'The point of a collaborator is not to make the work disappear. It is to make the thinking more visible, more patient and more willing to wander. If we build AI relationships around that idea, we might end up with something more interesting than automation: a genuine partner in curiosity.',
        },
      ],
    },
    {
      slug: 'the-problems-we-notice-only-when-something-goes-wrong',
      index: '02',
      category: 'Questions & Observations',
      title: 'The problems we notice only when something goes wrong',
      subtitle:
        'Invisible systems, quiet workarounds and the small friction that reveals larger failures.',
      excerpt:
        'Most systems become visible only when they break. This note is about paying attention earlier — to the workarounds people invent and the small frustrations that point at larger problems worth solving.',
      date: 'December 2026',
      visual: 'friction',
      visualCaption: 'Fig. 02 — The routine path, the gap nobody reports, and the detour people take instead.',
      content: [
        {
          type: 'paragraph',
          text: 'There is a strange rule to how we notice things: the better something works, the less it exists. A door handle is only a topic of conversation when it does not open. A password reset only becomes an experience when it fails.',
        },
        {
          type: 'paragraph',
          text: 'Reliable systems disappear. Broken ones become the most visible thing in the room. Somewhere in that gap lives a class of problems that rarely get named, because people have quietly reorganised their lives around them.',
        },
        {
          type: 'question',
          label: 'The question underneath',
          text: 'Why do we only see the systems that hold us up after they stop working?',
        },
        { type: 'heading', text: 'Why some problems stay invisible' },
        {
          type: 'paragraph',
          text: 'A problem tends to stay unseen when it is nobody’s job, when its cost is paid in small doses by many people, or when the people affected have stopped expecting anything better. None of these situations requires bad intentions. They only require that everyone is busy.',
        },
        {
          type: 'paragraph',
          text: 'This is why things that work “well enough” survive for years. A process can be slow, confusing and quietly exhausting while still technically functioning — and anything that functions is easy to stop questioning.',
        },
        { type: 'heading', text: 'The quiet genius of the workaround' },
        {
          type: 'paragraph',
          text: 'Ask someone how they really use a system and watch the extra steps appear. The door propped open with a chair. The sticky note taped over one line of a form. The group chat that becomes the official record because the official system is slow. Each workaround is evidence: it shows exactly where a design assumes something its users do not.',
        },
        {
          type: 'paragraph',
          text: 'We tend to read workarounds as user error. They are better read as feedback. A workaround is a small piece of design thinking done by someone who noticed a gap first.',
        },
        {
          type: 'list',
          items: [
            'A sign that explains another sign is a design opinion that failed.',
            'If people keep two records of the same thing, one of them is the real system.',
            'The step everyone skips is usually a step that should not exist.',
          ],
        },
        { type: 'heading', text: 'Small frictions, larger signals' },
        {
          type: 'paragraph',
          text: 'A single slow page is an inconvenience. The same pause on the one page a whole campus visits on the same afternoon is a design decision with consequences. Small friction is not always small; it is a hint about how a system was imagined, who it was imagined for, and who was silently asked to adapt.',
        },
        { type: 'heading', text: 'Observation before solution' },
        {
          type: 'paragraph',
          text: 'This is why problem discovery deserves more time than it usually gets. The instinct in technology is to move fast — to hear a complaint and reach for a feature. But a feature that answers the complaint can miss the problem. Before designing, it helps to ask who is affected, what they do instead, and what that workaround reveals.',
        },
        {
          type: 'paragraph',
          text: 'Sometimes the honest answer is that a system is doing something reasonable and only needs a clearer path. Sometimes it is that information already exists and simply never reaches the people it concerns — which is, in its own way, a technology question.',
        },
        { type: 'heading', text: 'Where technology can help, carefully' },
        {
          type: 'paragraph',
          text: 'Technology is good at the unglamorous work of making information visible and findable: gathering scattered announcements into one organised place, or making it easier to notice when something goes missing. A university lost-and-found portal is a quiet example. The hard part is not the interface; it is understanding how belongings actually get misplaced and what owners and finders do today.',
        },
        {
          type: 'paragraph',
          text: 'The caution is never to digitise a bad process without questioning it. A confusing form on paper becomes a confusing form with a loading spinner. Automation should follow understanding, not replace it.',
        },
        { type: 'heading', text: 'A practice of noticing' },
        {
          type: 'list',
          items: [
            'Watch what people do, not only what they say.',
            'Treat every workaround as a clue.',
            'Ask who pays the cost of the current arrangement, and how often.',
            'Wait before solving — the first explanation is usually about symptoms.',
          ],
        },
        {
          type: 'paragraph',
          text: 'The problems worth solving are rarely on a dashboard. They are the small adjustments people make without noticing. Learning to see them early is a skill, and like any skill it begins with refusing to rush.',
        },
      ],
    },
    {
      slug: 'from-an-idea-to-an-application',
      index: '03',
      category: 'Building & Learning',
      title: 'From an idea to an application: what building teaches you',
      subtitle: 'Notes on the distance between imagining something and making it work.',
      excerpt:
        'An idea is a compressed promise; an application is a hundred decisions in a row. This note reflects on the gap between the two, and why the gap is where the real learning happens.',
      date: 'December 2026',
      visual: 'building',
      visualCaption: 'Fig. 03 — Three stages of the same thought: a sentence, boxes on paper, a working application.',
      content: [
        {
          type: 'paragraph',
          text: 'Every application begins as a sentence that feels finished. “A platform where people can…” The sentence has nothing to prove. The build has to prove everything.',
        },
        {
          type: 'paragraph',
          text: 'The journey from that sentence to an application is rarely a straight line. It is a series of small confrontations with reality — and each one makes the idea more specific, more modest and more useful.',
        },
        {
          type: 'question',
          label: 'The question underneath',
          text: 'What happens to an idea when it has to survive contact with reality?',
        },
        { type: 'heading', text: 'The idea is the easy part' },
        {
          type: 'paragraph',
          text: 'An idea is a compression. It hides requirements, edge cases, empty states, unreachable buttons and the way a single screen has to behave on a phone with one bar of signal. Building is the slow process of expanding that compression one decision at a time.',
        },
        {
          type: 'paragraph',
          text: 'It is also why ideas feel abundant and finished applications feel rare. The idea costs one moment of insight; the application costs a hundred ordinary hours of attention.',
        },
        { type: 'heading', text: 'Start with the problem, not the feature' },
        {
          type: 'paragraph',
          text: 'It is tempting to begin with a feature list because features feel like progress. But a feature is only a guess about how someone might want to solve a problem. Defining the problem first — who is stuck, where, and what they try first — gives every later decision something to be checked against.',
        },
        {
          type: 'paragraph',
          text: 'Requirements are where an idea meets its users. They are also where it makes its first ethical claims: what information do we collect, who can see it, what happens when something goes wrong. In a university lost-and-found portal, deciding what a listing must contain is not a detail — it is the whole argument.',
        },
        { type: 'heading', text: 'Learning unfamiliar technologies without pretending' },
        {
          type: 'paragraph',
          text: 'New technology is humbling in a useful way. A tutorial makes everything look linear; a project does not, because a project needs the parts that tutorials skip — environment setup, the unreadable error message at midnight, the feature that only misbehaves with real data.',
        },
        {
          type: 'paragraph',
          text: 'Learning to build means learning how to be a beginner on purpose: reading slowly, testing assumptions in small pieces, and resisting the urge to understand everything before touching anything.',
        },
        { type: 'heading', text: 'The gap between imagining and implementing' },
        {
          type: 'paragraph',
          text: 'Every builder eventually meets the gap. On one side, the plan is complete; on the other side, the first click does nothing. The gap is not a sign of failure — it is where the work actually lives. It contains the unglamorous questions: What does this look like when it is empty? What does it say when it fails? What happens if someone submits the same thing twice?',
        },
        {
          type: 'list',
          items: [
            'Sketch the simplest version before the impressive one.',
            'Design the state where nothing has happened yet.',
            'Ask what the system says when it is unsure.',
            'Prototype until the idea changes — that is the idea getting honest.',
          ],
        },
        { type: 'heading', text: 'Experimentation, iteration and changing your mind' },
        {
          type: 'paragraph',
          text: 'The best thing a prototype does is make your first idea specific enough to disagree with. Seeing it move changes what you want. Iteration is not polishing; it is a series of small, honest mind-changes, each making the application a little more like the problem and a little less like the fantasy.',
        },
        {
          type: 'paragraph',
          text: 'Projects like Talechemy, Lost & Found and Vander may sit at different stages, but the process is always the same species of learning: a concept turning into constraints, and constraints slowly turning into something usable.',
        },
        { type: 'heading', text: 'What building leaves behind' },
        {
          type: 'paragraph',
          text: 'The durable output of a project is not the interface. It is the judgement: how to break a problem into pieces, how to tell a reversible choice from an important one, when to ask for help, and how to name things so that future-you recognises them.',
        },
        { type: 'heading', text: 'Closing thought' },
        {
          type: 'paragraph',
          text: 'The gap between idea and application never fully disappears; it just becomes easier to travel. Building teaches you to respect the distance — and to keep walking into it.',
        },
      ],
    },
    {
      slug: 'where-technology-people-and-ideas-meet',
      index: '04',
      category: 'Intersections',
      title: 'Where technology, people and ideas meet',
      subtitle: 'On why the most interesting problems refuse to stay inside one discipline.',
      excerpt:
        'Technology problems rarely stay technical. This note looks at what becomes visible when people, data, business and computing are considered together — and how combining perspectives opens unconventional possibilities.',
      date: 'December 2026',
      visual: 'intersections',
      visualCaption: 'Fig. 04 — Four fields of thought overlapping; the space between them is where unfamiliar questions appear.',
      content: [
        {
          type: 'paragraph',
          text: 'We tend to sort problems into subjects the way schools sort books: computing on one shelf, psychology on another, business on a third. The problems themselves never sorted themselves that way. They keep spilling across the shelves.',
        },
        {
          type: 'paragraph',
          text: 'An AI undergraduate is told to specialise early. That advice makes sense for depth, but the most memorable questions usually arrive at the border of two disciplines, where neither side owns the answer.',
        },
        {
          type: 'question',
          label: 'The question underneath',
          text: 'What becomes visible when we stop treating technology, people, data and business as separate questions?',
        },
        { type: 'heading', text: 'Problems rarely exist in isolation' },
        {
          type: 'paragraph',
          text: 'Take something as ordinary as a lost item on a university campus. On the surface it is an information problem: someone does not know where their keys are. Underneath, it is a set of behaviours, habits and trust. Where do people post notices? Who believes a message from a stranger? A lost-and-found portal is at once a technology project, a design question and a small study of how a community behaves.',
        },
        { type: 'heading', text: 'Human behaviour shapes technology' },
        {
          type: 'paragraph',
          text: 'Tools are rarely used the way designers imagine; they are used the way people already live. People invent workarounds, prefer the group chat, and skip the step that asks them to retype something they know. Behaviour is not an obstacle to good design — it is the material that design works with.',
        },
        {
          type: 'paragraph',
          text: 'The same is true of trust. A system that asks for too much information can fail even when it works perfectly. Understanding people is often the difference between a tool that exists and a tool that gets used.',
        },
        { type: 'heading', text: 'Data is a way of seeing' },
        {
          type: 'paragraph',
          text: 'Data gives a vague situation a shape: who is asking, what keeps being reported, what keeps repeating. It is also selective. Whatever is not recorded tends to disappear from the discussion, which means a data-minded question is not only “What does the data say?” but also “Who does not appear here, and why?”',
        },
        {
          type: 'paragraph',
          text: 'Data science becomes far more interesting when it is treated as a lens rather than an answer — a way of noticing patterns that no single person could see from their desk.',
        },
        { type: 'heading', text: 'The meeting point of technology and business' },
        {
          type: 'paragraph',
          text: 'Business, at its best, is a way of asking whether something is sustainable enough to exist: who the people are, how the system keeps itself alive, where value is created and for whom. Those questions are not outside a technical project; they shape it, sometimes usefully limiting it.',
        },
        { type: 'heading', text: 'Combining perspectives reveals opportunities' },
        {
          type: 'paragraph',
          text: 'Interdisciplinary thinking is not the same as knowing a little about everything. It is the practice of connecting ideas from different fields and letting the connection change the work: an AI system designed around creative control, a campus tool built around trust, a social concept built around shared activity rather than profiles. Each lives at an intersection — and each is more interesting because of it.',
        },
        {
          type: 'list',
          items: [
            'Ask a naive question and stay with it.',
            'Borrow a framework from another field and see what it makes visible.',
            'Invite disagreement — it is often a neighbouring perspective pointing at something.',
            'Write the problem in plain language before choosing a solution.',
          ],
        },
        { type: 'heading', text: 'Closing thought' },
        {
          type: 'paragraph',
          text: 'The most interesting opportunities tend to appear when a problem from one field is looked at by someone still curious about others. That kind of thinking is less a technique than a habit — and this journal is one place to keep practising it.',
        },
      ],
    },
  ],
  forthcomingLabel: 'Forthcoming',
  readLabel: 'Read note',
}

export function getFieldNote(slug: string) {
  return fieldNotes.entries.find((entry) => entry.slug === slug)
}

export function isPublished(note: FieldNoteEntry) {
  return Boolean(note.content && note.content.length > 0)
}

export function getReadingTime(note: FieldNoteEntry) {
  if (note.readingTime) return note.readingTime

  const text = (note.content ?? [])
    .map((block) => {
      switch (block.type) {
        case 'list':
          return block.items.join(' ')
        case 'question':
          return `${block.label} ${block.text}`
        default:
          return block.text
      }
    })
    .join(' ')

  const words = text.trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / 200))} min read`
}
