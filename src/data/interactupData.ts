export const WHATSAPP_URL = 'https://wa.me/918383848516';

export interface ImpactMetric {
  id: string;
  value?: number;
  suffix?: string;
  staticLabel?: string;
  title: string;
  subtitle: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'members',
    value: 6000,
    suffix: '+',
    title: '6,000+',
    subtitle: 'Community Members Pan-India',
  },
  {
    id: 'campuses',
    value: 45,
    suffix: '+',
    title: '45+',
    subtitle: 'Campus Chapters & Reach',
  },
  {
    id: 'live-projects',
    staticLabel: 'Live Projects',
    title: 'Live Projects',
    subtitle: 'Field Audits, Research & Campus Drives',
  },
  {
    id: 'national',
    staticLabel: 'National',
    title: 'National',
    subtitle: 'Competitions & Case Leagues',
  },
  {
    id: 'internships',
    staticLabel: 'Internships',
    title: 'Internships',
    subtitle: '& Freelancing Pathways',
  },
  {
    id: 'global-meets',
    staticLabel: 'Global Meets',
    title: 'Global Meets',
    subtitle: 'International Monthly Meets',
  },
  {
    id: 'startup-lab',
    staticLabel: 'Startup Lab',
    title: 'Startup Lab',
    subtitle: 'Pitching & Idea Testing Ground',
  },
  {
    id: 'ai-career',
    staticLabel: 'AI & Career',
    title: 'AI & Career',
    subtitle: 'AI Updates & Career Readiness',
  },
];

export interface WorkPromiseTrack {
  id: string;
  audience: string;
  headline: string;
  description: string;
  accentColor: 'primary' | 'success' | 'tertiary';
}

export const WORK_PROMISE_TRACKS: WorkPromiseTrack[] = [
  {
    id: 'students',
    audience: 'STUDENTS',
    headline: 'LEADERSHIP, CAREERS & REAL EXECUTION',
    description:
      'Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.',
    accentColor: 'primary',
  },
  {
    id: 'professionals',
    audience: 'WORKING PROFESSIONALS',
    headline: 'DOMAIN CIRCLES, WEALTH & MEETUPS',
    description:
      'Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.',
    accentColor: 'success',
  },
  {
    id: 'startups',
    audience: 'STARTUPS & BUILDERS',
    headline: 'FUNDING, SUMMITS & GLOBAL TESTING GROUND',
    description:
      'Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.',
    accentColor: 'tertiary',
  },
];

export interface LiveProjectTrack {
  id: string;
  title: string;
  subtitle: string;
  status: 'Past Live Project' | 'Pan-India Track';
  badgeLabel: string;
  cohortTag: string;
  description: string;
  cities: string[];
}

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    subtitle: 'Pan-India store, branch & customer experience audits',
    status: 'Past Live Project',
    badgeLabel: 'Past Live Project • Pan-India',
    cohortTag: 'Pan-India Multidisciplinary Cohort',
    description:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    subtitle: 'Physical asset verification, tagging & location reconciliation',
    status: 'Past Live Project',
    badgeLabel: 'Past Live Project • Field Ops',
    cohortTag: 'Verified Campus Audit Squads',
    description:
      'Structured physical asset verification, barcode tagging, and location-by-location reconciliation executed for multi-branch enterprises with photographic proof and daily reporting.',
    cities: ['Delhi NCR', 'Mumbai', 'Hyderabad', 'Chennai', 'Ahmedabad'],
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    subtitle: 'Warehouse & retail physical inventory verification',
    status: 'Past Live Project',
    badgeLabel: 'Past Live Project • Retail & Hubs',
    cohortTag: 'Trained Student Audit Leads',
    description:
      'End-to-end physical inventory counts, SKU variance checks, and retail store audit sign-offs coordinated across regional hubs and campus cohorts.',
    cities: ['Mumbai', 'Delhi NCR', 'Pune', 'Jaipur', 'Lucknow'],
  },
  {
    id: 'market-research',
    title: 'Pan-India Market & Youth Research',
    subtitle: 'Primary field surveys, retail checks & youth consumer insights',
    status: 'Pan-India Track',
    badgeLabel: 'Pan-India Track • Insights',
    cohortTag: '45+ Campus Research Network',
    description:
      'Primary field surveys, campus focus groups, and retail observation studies delivering authentic youth consumer intelligence across academic streams.',
    cities: ['45+ Campuses', 'Metro Hubs', 'Tier-2 Cities', 'Tier-3 Towns'],
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation & Youth Awareness',
    subtitle: '45+ campus outreach, product launches & brand awareness drives',
    status: 'Pan-India Track',
    badgeLabel: 'Pan-India Track • Activation',
    cohortTag: 'National Campus Committees',
    description:
      'High-energy campus workshops, product demonstrations, and student ambassador activations executed directly inside partner colleges nationwide.',
    cities: ['Delhi NCR', 'Bengaluru', 'Mumbai', 'Chandigarh', 'Indore'],
  },
  {
    id: 'corporate-collabs',
    title: 'Corporate Collaborations & Competitions',
    subtitle: 'Custom corporate collaborations, case leagues & managed competitions',
    status: 'Pan-India Track',
    badgeLabel: 'Pan-India Track • Enterprise',
    cohortTag: 'All-Branch Student Talent',
    description:
      'Bespoke case leagues, hackathons, and managed corporate problem-solving sprints uniting Engineering, Management, Law, Medical, and Arts students.',
    cities: ['Pan-India', 'Virtual & Hybrid', 'New Delhi Flagship'],
  },
];

export type EcosystemCategory =
  | 'All Initiatives (13)'
  | 'Soft Skills & Stage'
  | 'Hard Skills & Careers'
  | 'Execution & Startups'
  | 'Wellness & Global';

export interface EcosystemService {
  id: string;
  title: string;
  tag: string;
  category: Exclude<EcosystemCategory, 'All Initiatives (13)'>;
  description: string;
  highlight: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
  ctaLabel: string;
}

export const ECOSYSTEM_CATEGORIES: EcosystemCategory[] = [
  'All Initiatives (13)',
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
];

export const ECOSYSTEM_SERVICES: EcosystemService[] = [
  {
    id: 'core-student-community',
    title: 'Core Student Community',
    tag: 'Mock Interviews & Contests',
    category: 'Soft Skills & Stage',
    description:
      'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    highlight: 'Open to Engineering, Medical, Law, Management, Commerce, Arts & Sciences',
    layoutSpan: 'wide',
    ctaLabel: 'Join Student Core',
  },
  {
    id: 'interactup-professionals',
    title: 'InteractUp Professionals',
    tag: 'Networking & Career Moves',
    category: 'Hard Skills & Careers',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    highlight: 'Online & offline domain circles across Finance, Tech, Law, Medical & Management',
    layoutSpan: 'standard',
    ctaLabel: 'Enter Domain Circle',
  },
  {
    id: 'fluency-weekend-sessions',
    title: 'Fluency & Weekend Sessions',
    tag: 'Soft & Interpersonal Skills',
    category: 'Soft Skills & Stage',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    highlight: 'Includes Shweta Shukla’s weekly 4-person certified coaching cohorts',
    layoutSpan: 'tall',
    ctaLabel: 'Reserve Free Batch',
  },
  {
    id: 'mind-nutrients',
    title: 'Mind Nutrients',
    tag: 'Valuations, AI & Strategy',
    category: 'Hard Skills & Careers',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    highlight: 'Peer-led deep dives into financial modeling, AI workflows & strategy',
    layoutSpan: 'standard',
    ctaLabel: 'Apply for Access',
  },
  {
    id: 'live-projects-ecosystem',
    title: 'Live Projects',
    tag: 'Audits, Research & Corporate',
    category: 'Execution & Startups',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    highlight: 'Hands-on corporate exposure beyond textbooks across 45+ cities',
    layoutSpan: 'wide',
    ctaLabel: 'Explore Live Audits',
  },
  {
    id: 'inspiretalk-leadership',
    title: 'InspireTalk (Leadership)',
    tag: 'Leaders & Founders',
    category: 'Hard Skills & Careers',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    highlight: 'Unfiltered Q&A with operators, VPs, and startup builders',
    layoutSpan: 'standard',
    ctaLabel: 'Upcoming Talks',
  },
  {
    id: 'theatre-group',
    title: 'Theatre Group',
    tag: 'Stage Acting & Expression',
    category: 'Soft Skills & Stage',
    description:
      'Expressive voice projection, stage presence, storytelling, and dramatic improvisation built to transform nervous speakers into commanding performers.',
    highlight: 'Body language, vocal modulation & live stage command',
    layoutSpan: 'standard',
    ctaLabel: 'Join Stage Lab',
  },
  {
    id: 'linkedin-branding',
    title: 'LinkedIn Personal Branding',
    tag: 'Profile & Audience Growth',
    category: 'Hard Skills & Careers',
    description:
      'Structured profile positioning and audience-growth playbook to accelerate professional reach, inbound opportunities, and authentic networking.',
    highlight: 'Lifetime access pathway to grow reach and network selflessly',
    layoutSpan: 'standard',
    ctaLabel: 'Build Your Presence',
  },
  {
    id: 'blueprint-syndicate',
    title: 'Blueprint Syndicate',
    tag: 'Build & Test New Ideas',
    category: 'Execution & Startups',
    description:
      'Collaborative venture lab where builders co-create business ideas, assemble cross-disciplinary founding teams, and co-lead startup projects.',
    highlight: 'International & peer testing ground for early product concepts',
    layoutSpan: 'wide',
    ctaLabel: 'Co-Create Ideas',
  },
  {
    id: 'startup-group',
    title: 'Start-Up Group',
    tag: 'Funding Expos & Summits',
    category: 'Execution & Startups',
    description:
      'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    highlight: 'Pitch arenas, startup summits & investor readiness tracks',
    layoutSpan: 'standard',
    ctaLabel: 'Enter Pitch Arena',
  },
  {
    id: 'connect-circle',
    title: 'Connect Circle',
    tag: 'Friendships & Wellbeing',
    category: 'Wellness & Global',
    description:
      'Warm, supportive peer circles of 10–12 peers where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    highlight: 'Curated wellness circles built for genuine human connection',
    layoutSpan: 'tall',
    ctaLabel: 'Find Your Circle',
  },
  {
    id: 'interactup-social',
    title: 'InteractUp Social',
    tag: 'Schools & Community Care',
    category: 'Wellness & Global',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support, mentorship, and measurable civic impact.',
    highlight: 'Student-led community outreach & educational drives',
    layoutSpan: 'standard',
    ctaLabel: 'Volunteer With Us',
  },
  {
    id: 'interactup-international',
    title: 'InteractUp International',
    tag: 'Global Delegates & Summits',
    category: 'Wellness & Global',
    description:
      'International monthly meets, cross-border speaking exchanges, and global delegation pathways linking Indian campuses with peers worldwide.',
    highlight: 'Monthly international meets & global delegation cohorts',
    layoutSpan: 'wide',
    ctaLabel: 'Join Global Meets',
  },
];

export interface CampusBenefit {
  id: string;
  tag: string;
  title: string;
  description: string;
  featured?: boolean;
}

export const CAMPUS_BENEFITS: CampusBenefit[] = [
  {
    id: 'campus-competitions',
    tag: 'Skill & Leadership',
    title: 'Campus Competitions',
    description:
      'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
  },
  {
    id: 'campus-rnd',
    tag: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    description:
      'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
  },
  {
    id: 'campus-live-projects',
    tag: 'Campus Impact',
    title: 'Campus Live Projects',
    description:
      'Industry live projects brought directly to campus requirements for measurable experience and elevated campus visibility.',
  },
  {
    id: 'delegation-exposure',
    tag: 'Global Pathways',
    title: 'Global Delegation Exposure',
    description:
      'InteractUp International hosts monthly meets with global delegates—partner campus students receive exclusive global delegation opportunities.',
  },
  {
    id: 'immersion-programs',
    tag: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    description:
      'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
  },
  {
    id: 'case-leagues',
    tag: 'National Recognition',
    title: 'National Case Leagues & Committees',
    description:
      'Verified campus chapters receive priority seats in national committees, case competitions, and inter-college leadership summits.',
  },
  {
    id: 'evolving-benefits',
    tag: 'Disclosed to Partner Colleges',
    title: 'Many Other Evolving Benefits',
    description:
      'Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.',
    featured: true,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'practice-free',
    question: 'How can I practice public speaking online for free on InteractUp?',
    answer:
      'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    id: 'who-can-join',
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes. InteractUp is a 100% free global & pan-India ecosystem welcoming students from Engineering, Medical, Law, Management, Commerce, Arts & Sciences as well as working professionals and startup founders worldwide.',
  },
  {
    id: 'stage-fear',
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'Instead of passive lectures, you practice in supportive 10–12 peer circles, friendly 2-minute impromptu speaking rounds, Theatre Group expression drills, and weekly 4-person coaching batches where mistakes are welcomed.',
  },
  {
    id: 'partner-colleges',
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official InteractUp College Chapter through our National Committees, while companies can sponsor case leagues or deploy pan-India live project cohorts for audits, research, and campus activations.',
  },
];

export interface PortalItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  actionType: 'modal' | 'whatsapp';
}

export const PORTAL_ITEMS: PortalItem[] = [
  {
    id: 'whatsapp-official',
    title: 'INTERACTUP WHATSAPP OFFICIAL',
    description: 'Main entry point to communicate, interact and join weekend debates.',
    tag: 'Instant Entry',
    actionType: 'whatsapp',
  },
  {
    id: 'connect-circle-reg',
    title: 'CONNECT CIRCLE REGISTRATION',
    description: 'Join curated emotional wellness circles of 10-12 peers.',
    tag: '100% Free',
    actionType: 'modal',
  },
  {
    id: 'fluency-coaching',
    title: 'CERTIFIED FLUENCY COACHING',
    description: "Secure your place in Shweta Shukla's weekly 4-person coaching.",
    tag: 'Weekly Batch',
    actionType: 'modal',
  },
  {
    id: 'linkedin-branding-portal',
    title: 'LINKEDIN PERSONAL BRANDING',
    description: 'Lifetime access pathway to accelerate reach and network selflessly.',
    tag: 'Career Growth',
    actionType: 'modal',
  },
  {
    id: 'mind-nutrients-portal',
    title: 'MIND NUTRIENTS PEER NETWORK',
    description: 'Apply to the invite-only weekly hard-skills micro-sharing network.',
    tag: 'Invite-Only',
    actionType: 'modal',
  },
  {
    id: 'blueprint-syndicate-portal',
    title: 'BLUEPRINT SYNDICATE PARTNERS',
    description: 'Apply to co-create business ideas and co-lead startup projects.',
    tag: 'Builders Track',
    actionType: 'modal',
  },
];
