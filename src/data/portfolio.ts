export interface NavItem {
  label: string;
  href: string;
}

export interface DescriptionSegment {
  text: string;
  code?: boolean;
}

export interface ProjectHighlight {
  title: string;
  segments: DescriptionSegment[];
}

export interface FeaturedProject {
  name: string;
  version: string;
  tagline: string;
  liveUrl: string;
  repoUrl: string;
  stack: string[];
  architectureFlow: string[];
  highlights: ProjectHighlight[];
  engineeringNote: string;
  nextMilestone: string;
}

export interface SkillRow {
  category: string;
  technologies: string[];
  context: string;
}

export interface CourseItem {
  name: string;
  code?: string;
}

export interface TimelineItem {
  date: string;
  title: string;
  titleCode?: string;
  titleSuffix?: string;
  description: string;
}

export interface Identity {
  name: string;
  role: string;
  pitch: string;
  githubHandle: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl: string;
  email: string;
  resumeUrl: string;
}

export interface PortfolioData {
  identity: Identity;
  navItems: NavItem[];
  about: string[];
  featuredProject: FeaturedProject;
  skills: SkillRow[];
  education: {
    institution: string;
    degree: string;
    coursework: CourseItem[];
    timeline: TimelineItem[];
  };
  connect: {
    description: string;
  };
  footer: string;
}

export const portfolio: PortfolioData = {
  identity: {
    name: 'Ayush Chand',
    role: 'Computer Science Student · Full-Stack & AI',
    pitch:
      "I'm a 20-year-old CS undergrad at VIT building practical software applications with AI/ML integration.",
    githubHandle: 'ayushchand-14all',
    githubUrl: 'https://github.com/ayushchand-14all',
    linkedinUrl: 'https://www.linkedin.com/in/ayush-chand-/',
    leetcodeUrl: 'https://leetcode.com/u/ayush_chand_775/',
    // Leave empty until ready; buttons render automatically once populated (e.g. "you@example.com" / "/resume.pdf").
    email: '',
    resumeUrl: '',
  },
  navItems: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Connect', href: '#connect' },
  ],
  about: [
    'I like building software that executes behind the scenes and turns a project vision into reality. I care about understanding why technical decisions matter, and I enjoy solving real-world problems by combining my current fundamentals with modern engineering tools.',
    "Right now, I'm focused on shipping projects in the open while strengthening my core computer science fundamentals and learning full-stack development. I actively sharpen my problem-solving skills on LeetCode and look forward to contributing to open source.",
  ],
  featuredProject: {
    name: 'BelieveFit',
    version: 'v0.1.0-beta',
    tagline:
      'An AI-assisted fitness and biomechanics app built to help people train with better form.',
    liveUrl: 'https://believefit.onrender.com/',
    repoUrl: 'https://github.com/ayushchand-14all/BelieveFit',
    stack: [
      'React 19',
      'TypeScript',
      'Python',
      'MediaPipe',
      'OpenCV',
      'edge-tts',
      'ffmpeg',
      'WebCodecs API',
      'mediabunny',
      'Supabase',
      'localStorage',
      'Render',
    ],
    architectureFlow: [
      'React 19 + MediaPipe (Browser)',
      'WebCodecs Compression',
      'Python Worker (OpenCV / FFmpeg / edge-tts)',
      'Supabase + localStorage',
    ],
    highlights: [
      {
        title: 'Real-time pose tracking',
        segments: [
          {
            text: 'Uses MediaPipe directly in the browser for pose estimation and exercise form scoring across multiple strength movements.',
          },
        ],
      },
      {
        title: 'AI video processing pipeline',
        segments: [
          {
            text: 'Pairs a React 19 frontend with a Python processing backend built with OpenCV, MediaPipe, edge-tts, and ffmpeg.',
          },
        ],
      },
      {
        title: 'Client-side video compression',
        segments: [
          {
            text: 'Built browser-side compression using the WebCodecs API and mediabunny (with a canvas fallback) on the ',
          },
          { text: 'feat/client-video-compression', code: true },
          {
            text: ' branch to reduce upload payloads before they hit the server.',
          },
        ],
      },
      {
        title: 'Storage & release workflow',
        segments: [
          {
            text: 'Combines localStorage and Supabase for persistence, shipped via pull requests and tagged release ',
          },
          { text: 'v0.1.0-beta', code: true },
          { text: ' on GitHub.' },
        ],
      },
    ],
    engineeringNote:
      "Running into Render's free-tier limits early on pushed me to solve bandwidth bloat at the source with client-side WebCodecs compression instead of just reaching for a paid server.",
    nextMilestone:
      'Splitting and migrating backend responsibilities toward Java Spring Boot alongside the Python computer vision service.',
  },
  skills: [
    {
      category: 'Building With',
      technologies: [
        'Python',
        'OpenCV',
        'MediaPipe',
        'React 19',
        'TypeScript',
        'WebCodecs API',
        'Supabase',
        'Git/GitHub',
        'Render',
      ],
      context:
        'Shipping full-stack features, pose tracking, video compression, and pull-request workflows in BelieveFit',
    },
    {
      category: 'Core Foundations',
      technologies: ['C', 'C++', 'Java', 'Python', 'HTML', 'CSS', 'MERN Stack'],
      context:
        'Academic foundations, programming fundamentals, and building core web interfaces',
    },
    {
      category: 'Currently Exploring',
      technologies: [
        'Data Structures & Algorithms (DSA)',
        'Java Spring Boot',
        'Relational Databases (SQL)',
        'Vercel + Render Architecture',
      ],
      context:
        'Strengthening problem-solving basics through LeetCode and planning multi-service backend architecture',
    },
  ],
  education: {
    institution: 'VIT',
    degree: 'Computer Science & Engineering (Undergraduate)',
    coursework: [
      { name: 'Computer Networks', code: 'CSE3006' },
      { name: 'Signals & Transforms' },
    ],
    timeline: [
      {
        date: 'Dec 2026',
        title: 'BelieveFit',
        titleCode: 'v0.1.0-beta',
        titleSuffix: 'Release',
        description:
          'Shipped browser-side MediaPipe pose scoring, Python/OpenCV/ffmpeg processing, and WebCodecs client-side compression via a GitHub PR workflow.',
      },
      {
        date: 'Late 2026',
        title: 'Core CS & Foundations',
        description:
          'Deepening fundamentals across Computer Networks, Z-transform analysis, and structured DSA practice alongside C/C++ and Java.',
      },
    ],
  },
  connect: {
    description:
      "I'm open to software engineering internships, collaborating on full-stack or computer vision student projects, and honest feedback on UI, code structure, or system design.",
  },
  footer: 'Built by Ayush Chand · 2026',
};
