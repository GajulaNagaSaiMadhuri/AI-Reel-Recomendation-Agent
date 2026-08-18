export const reels = [
  {
    id: 1,
    title: 'Java Programmer Problems 😂',
    topic: 'Java programming',
    category: 'Programming',
    interaction: ['Watched', 'Liked'],
    watchPercent: 95,
    liked: true,
    saved: false,
    skipped: false,
  },
  {
    id: 2,
    title: 'A Day in the Life of a Software Engineer',
    topic: 'Software engineering',
    category: 'Career',
    interaction: ['Liked'],
    watchPercent: 88,
    liked: true,
    saved: false,
    skipped: false,
  },
  {
    id: 3,
    title: 'When the Interviewer Says Explain Your Approach',
    topic: 'Coding interviews',
    category: 'Interviews',
    interaction: ['Watched'],
    watchPercent: 91,
    liked: false,
    saved: false,
    skipped: false,
  },
  {
    id: 4,
    title: 'MacBook vs Windows Laptop for Developers',
    topic: 'Developer hardware',
    category: 'Hardware',
    interaction: ['Saved'],
    watchPercent: 94,
    liked: false,
    saved: true,
    skipped: false,
  },
  {
    id: 5,
    title: '10 AI Tools That Will Get You a Job',
    topic: 'AI career hype',
    category: 'Hype',
    interaction: ['Skipped'],
    watchPercent: 18,
    liked: false,
    saved: false,
    skipped: true,
  },
  {
    id: 6,
    title: 'DSA Problem That Looks Easy...',
    topic: 'DSA',
    category: 'DSA',
    interaction: ['Watched', 'Liked'],
    watchPercent: 87,
    liked: true,
    saved: false,
    skipped: false,
  },
  {
    id: 7,
    title: 'Latest AI Model Explained',
    topic: 'AI technology',
    category: 'AI',
    interaction: ['Watched'],
    watchPercent: 72,
    liked: false,
    saved: false,
    skipped: false,
  },
  {
    id: 8,
    title: 'Funny Gaming Highlights',
    topic: 'Gaming',
    category: 'Gaming',
    interaction: ['Watched'],
    watchPercent: 35,
    liked: false,
    saved: false,
    skipped: false,
  },
]

export const analysisResult = {
  primaryInterest: 'Software Engineering & Technology',
  secondaryInterests: [
    'DSA / Coding Interviews',
    'Developer Tools & Hardware',
    'AI Technology',
  ],
  confidence: 92,
  confidenceLabel: 'High Confidence',
  explanation:
    'The recommendation is based on repeated high-engagement signals across programming, software-engineering, coding-interview, DSA and developer-hardware content. The system identifies a broader software-engineering interest rather than treating Java as an isolated preference.',
}

export const recommendation = {
  currentReel: 'DSA Problem That Looks Easy...',
  interestDetected: 'Software Engineering & Technology',
  why:
    'High engagement with coding interviews, DSA, programming and software-engineering content suggests an interest in building and understanding software rather than Java alone.',
  recommendedReel: 'How DSA Concepts Actually Power Real Software Systems',
  category: 'DSA',
  whyThisRecommendation:
    "Connects the student's strong DSA and software-engineering signals to practical engineering knowledge. It provides educational value without relying on generic career hype.",
  difficulty: 'Intermediate',
  confidence: 'High',
}

export const insights = [
  {
    id: 1,
    title: 'Cross-Reel Understanding',
    description: 'Signals from multiple Reels are combined.',
    icon: 'layers',
  },
  {
    id: 2,
    title: 'Context Over Keywords',
    description:
      'Java is treated as one signal within a broader programming interest.',
    icon: 'brain',
  },
  {
    id: 3,
    title: 'Engagement Matters',
    description:
      'Likes, saves and high watch completion increase interest strength.',
    icon: 'pulse',
  },
  {
    id: 4,
    title: 'Quality Filter',
    description:
      'Skipped hype content is down-weighted instead of being blindly recommended.',
    icon: 'shield',
  },
]

export const interestProfile = [
  { label: 'Software Engineering', percent: 92, color: '#6366f1' },
  { label: 'DSA & Coding', percent: 86, color: '#8b5cf6' },
  { label: 'AI Technology', percent: 72, color: '#06b6d4' },
  { label: 'Developer Hardware', percent: 68, color: '#10b981' },
  { label: 'Gaming', percent: 31, color: '#64748b' },
]
