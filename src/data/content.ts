export interface Program {
  id: string
  name: string
  badge: 'Certificate' | 'Diploma' | 'Degree' | 'Short Course'
  duration: string
  mode: string
  level: string
  modules: string[]
  entry?: string
  fee: string
  description: string
  filterTags: string[]
}

export const programs: Program[] = [
  {
    id: 'biblical-theology',
    name: 'Certificate in Biblical Theology',
    badge: 'Certificate',
    duration: '6 Months',
    mode: 'In-person & Online',
    level: 'Beginner',
    modules: [
      'Introduction to Scripture',
      'Old Testament Survey',
      'New Testament Survey',
      'Hermeneutics 101',
    ],
    entry: 'WASCE / equivalent or pastoral referral',
    fee: 'XAF 180,000/term',
    description:
      'A foundational certificate exploring the unified narrative of Scripture and essential principles of biblical interpretation.',
    filterTags: ['certificate', 'online'],
  },
  {
    id: 'christian-apologetics',
    name: 'Certificate in Christian Apologetics',
    badge: 'Certificate',
    duration: '6 Months',
    mode: 'Online',
    level: 'Beginner–Intermediate',
    modules: [
      'Philosophy of Religion',
      'World Religions',
      'Classical Arguments for God',
      'Responding to Objections',
    ],
    fee: 'XAF 150,000/term',
    description:
      'Equip yourself to articulate and defend the Christian faith with clarity, charity, and intellectual rigor.',
    filterTags: ['certificate', 'online'],
  },
  {
    id: 'christian-ministry',
    name: 'Diploma in Christian Ministry',
    badge: 'Diploma',
    duration: '1 Year',
    mode: 'In-person',
    level: 'Intermediate',
    modules: [
      'Pastoral Theology',
      'Homiletics',
      'Church Administration',
      'Counseling Foundations',
      'Ecclesiology',
    ],
    fee: 'XAF 280,000/year',
    description:
      'Comprehensive pastoral training for those called to lead, preach, and shepherd congregations with theological depth.',
    filterTags: ['diploma'],
  },
  {
    id: 'systematic-theology',
    name: 'Diploma in Systematic Theology',
    badge: 'Diploma',
    duration: '1 Year',
    mode: 'In-person & Online',
    level: 'Intermediate',
    modules: [
      'Prolegomena',
      'Theology Proper',
      'Christology',
      'Pneumatology',
      'Soteriology',
      'Eschatology',
    ],
    fee: 'XAF 280,000/year',
    description:
      'A rigorous survey of Christian doctrine organized around the great themes of the faith, from creation to consummation.',
    filterTags: ['diploma', 'online'],
  },
  {
    id: 'bachelor-theology',
    name: 'Bachelor of Theology (B.Th.)',
    badge: 'Degree',
    duration: '3 Years',
    mode: 'Full-time In-person',
    level: 'Advanced',
    modules: [
      'Greek & Hebrew Foundations',
      'Biblical Exegesis',
      'Church History',
      'Ethics',
      'Missiology',
      'Research Methods',
    ],
    entry: 'HND, A-Levels, or equivalent',
    fee: 'XAF 450,000/year',
    description:
      'Our flagship degree program preparing scholars, pastors, and teachers for a lifetime of faithful theological service.',
    filterTags: ['degree'],
  },
  {
    id: 'theology-leadership',
    name: 'Theology & Leadership (Short Course)',
    badge: 'Short Course',
    duration: '8 Weeks',
    mode: 'Online',
    level: 'Open to all',
    modules: [
      'Servant Leadership',
      'Vision & Strategy',
      'Leading with Scripture',
      'Conflict Resolution in Ministry',
    ],
    fee: 'XAF 90,000 (one-time)',
    description:
      'An accessible short course blending biblical leadership principles with practical ministry strategy for leaders at every level.',
    filterTags: ['online'],
  },
]

export const featuredPrograms = programs.filter((p) =>
  ['biblical-theology', 'christian-ministry', 'bachelor-theology'].includes(p.id),
)

export const events = [
  {
    title: 'Systematic Theology Seminar',
    date: 'June 14, 2025',
    location: 'Yaoundé Campus',
  },
  {
    title: 'Hermeneutics Intensive Workshop',
    date: 'July 5–6, 2025',
    location: 'Online',
  },
  {
    title: 'Annual Theological Forum',
    date: 'August 22–24, 2025',
    location: 'Main Campus',
  },
]

export const testimonials = [
  {
    quote:
      'Theoslogos didn\'t just give me a certificate — it gave me a theological framework for life and ministry.',
    author: 'Rev. Emmanuel Fon',
    role: 'Class of 2021',
  },
  {
    quote:
      'The faculty here are world-class. The depth of teaching I received has transformed how I preach.',
    author: 'Pastor Grace Mbah',
    role: 'Diploma Graduate',
  },
  {
    quote:
      'I was a layperson with questions. Theoslogos gave me answers — and better questions.',
    author: 'David Tabi',
    role: 'Certificate Graduate',
  },
]

export const faculty = [
  {
    name: 'Dr. Samuel Nkongho',
    title: 'President & Professor of Systematic Theology',
    credential: 'PhD, University of Edinburgh',
  },
  {
    name: 'Rev. Dr. Adaeze Okonkwo',
    title: 'Dean of Studies & Professor of Biblical Studies',
    credential: 'ThD, UNISA',
  },
  {
    name: 'Prof. Jean-Pierre Ateba',
    title: 'Professor of Church History & Patristics',
    credential: 'PhD, Université de Strasbourg',
  },
  {
    name: 'Dr. Miriam Bello',
    title: 'Professor of Pastoral Theology & Counseling',
    credential: 'DMin, Gordon-Conwell',
  },
]

export const articles = [
  {
    title: 'The Importance of Systematic Theology for the Local Church',
    author: 'Dr. Samuel Nkongho',
    excerpt:
      'Why every congregation benefits when its leaders understand the great doctrines of the faith — and how to teach them faithfully.',
  },
  {
    title: 'Reading the Old Testament as Christian Scripture',
    author: 'Rev. Dr. Adaeze Okonkwo',
    excerpt:
      'A guide to interpreting the Hebrew Scriptures through the lens of Christ, without flattening their original context or intent.',
  },
  {
    title: 'Why African Theology Matters for Global Christianity',
    author: 'Prof. Jean-Pierre Ateba',
    excerpt:
      'The African church has something vital to contribute to the theological conversation — if the world will listen.',
  },
]

export const lectureSeries = [
  {
    title: 'Christology in the Creeds',
    parts: 4,
    description: 'Tracing the development of Christological doctrine from Nicaea to Chalcedon.',
  },
  {
    title: 'Pauline Soteriology',
    parts: 6,
    description: 'An exegetical journey through Paul\'s teaching on justification, sanctification, and union with Christ.',
  },
  {
    title: 'Introduction to Biblical Greek',
    parts: 8,
    description: 'Foundational Greek grammar and vocabulary for reading the New Testament in its original language.',
  },
]

export const recommendedBooks = [
  { title: 'Systematic Theology', author: 'Wayne Grudem' },
  { title: 'The Apostolic Preaching of the Cross', author: 'Leon Morris' },
  { title: 'The Christian Mind', author: 'Harry Blamires' },
  { title: 'Created for Community', author: 'Stanley Grenz' },
  { title: 'Gospel and Kingdom', author: 'Graeme Goldsworthy' },
]

export type NewsCategory = 'announcements' | 'events' | 'faculty' | 'campus'

export interface NewsPost {
  slug: string
  title: string
  category: NewsCategory
  categoryLabel: string
  date: string
  author: string
  excerpt: string
  body: string[]
}

export const newsPosts: NewsPost[] = [
  {
    slug: 'applications-open-2025-2026',
    title: 'Applications Open for the 2025–2026 Academic Year',
    category: 'announcements',
    categoryLabel: 'Announcements',
    date: 'May 12, 2025',
    author: 'Office of Admissions',
    excerpt:
      'Theoslogos Institute is now accepting applications for all certificate, diploma, and degree programmes beginning September 2025.',
    body: [
      'The admissions window for the 2025–2026 academic year is officially open. Prospective students may apply for any of our six programmes — from the Certificate in Biblical Theology to the Bachelor of Theology — through our online application portal or in person at the Yaoundé main campus.',
      'Complete applications require two references (one pastoral, one academic or professional), a personal statement of 500–800 words, and certified copies of prior academic credentials. Admissions decisions are issued within fourteen working days of receiving a complete file.',
      'Merit scholarships covering up to fifty percent of tuition are available for outstanding applicants. Serving pastors and missionaries may also qualify for ministry grants. For questions about fees or financial aid, contact finance@theoslogos.org.',
    ],
  },
  {
    slug: 'annual-theological-forum-2025',
    title: 'Annual Theological Forum Returns to Main Campus',
    category: 'events',
    categoryLabel: 'Events',
    date: 'May 3, 2025',
    author: 'Institute Events Office',
    excerpt:
      'Join scholars, pastors, and students for three days of plenary lectures, panel discussions, and worship — August 22–24, 2025.',
    body: [
      'The Annual Theological Forum is Theoslogos Institute\'s flagship public event, gathering believers from across Central Africa and beyond for rigorous conversation about Scripture, the church, and culture.',
      'This year\'s theme, "Faithful Witness in a Changing World," will feature keynote addresses from Dr. Samuel Nkongho and guest lecturer Rev. Dr. Mfon Udo of Lagos Baptist Seminary. Breakout sessions will cover apologetics, pastoral care, and African contributions to global theology.',
      'Registration is open to alumni, current students, and the general public. Early-bird registration closes July 1. Day passes and full conference packages are available. Visit the admissions desk or email admissions@theoslogos.org to reserve your place.',
    ],
  },
  {
    slug: 'dr-nkongho-actea-conference',
    title: 'Dr. Nkongho Presents at ACTEA Regional Conference',
    category: 'faculty',
    categoryLabel: 'Faculty',
    date: 'April 18, 2025',
    author: 'Communications Office',
    excerpt:
      'Theoslogos president delivered a plenary on systematic theology and African ecclesiology at the ACTEA gathering in Nairobi.',
    body: [
      'Dr. Samuel Nkongho represented Theoslogos Institute at the Association for Christian Theological Education in Africa (ACTEA) regional conference in Nairobi, Kenya, where he presented on "Systematic Theology and the African Church: Building Doctrinal Depth at the Grassroots."',
      'His address argued that theological education in Africa must remain both globally informed and locally rooted — equipping pastors to preach Christ faithfully while engaging the particular questions of their congregations and communities.',
      'The presentation was well received by delegates from twelve nations. Dr. Nkongho also participated in a panel on accreditation standards and credit transfer across ACTEA member institutions, strengthening Theoslogos\'s partnerships across the continent.',
    ],
  },
  {
    slug: 'douala-campus-first-cohort',
    title: 'Douala Extension Campus Welcomes First Cohort',
    category: 'campus',
    categoryLabel: 'Campus',
    date: 'March 22, 2025',
    author: 'Campus Life Office',
    excerpt:
      'Forty-two students began certificate and diploma studies at our new Douala location, expanding access across Cameroon\'s economic capital.',
    body: [
      'Theoslogos Institute celebrated the opening of its Douala extension campus with a dedication service attended by local church leaders, city officials, and the first cohort of forty-two students.',
      'The Douala campus currently offers the Certificate in Biblical Theology and the Diploma in Christian Ministry, with classes held on weekday evenings and Saturday mornings to accommodate working adults. A dedicated library, seminar room, and chapel space serve the growing community.',
      'Plans are underway to introduce online-hybrid options and additional programmes in the 2026 academic year. Prospective students in the Littoral region may schedule a campus visit by contacting admissions@theoslogos.org.',
    ],
  },
  {
    slug: 'merit-scholarship-recipients-2025',
    title: 'Merit Scholarship Recipients Announced',
    category: 'announcements',
    categoryLabel: 'Announcements',
    date: 'February 10, 2025',
    author: 'Office of Financial Aid',
    excerpt:
      'Twelve incoming students received merit awards of up to fifty percent tuition reduction for the 2025–2026 academic year.',
    body: [
      'Theoslogos Institute is pleased to announce the recipients of its 2025 merit scholarship programme. Twelve students — representing certificate, diploma, and degree tracks — were selected based on academic achievement, ministry potential, and personal statements demonstrating theological seriousness.',
      'Scholarships range from twenty-five to fifty percent tuition reduction and are renewable annually contingent on satisfactory academic progress and continued ministry involvement.',
      'Applications for the next scholarship cycle will open alongside general admissions in May. All applicants to Theoslogos programmes are automatically considered; no separate scholarship application is required.',
    ],
  },
  {
    slug: 'hermeneutics-workshop-july-2025',
    title: 'Hermeneutics Intensive Workshop Registration Open',
    category: 'events',
    categoryLabel: 'Events',
    date: 'January 28, 2025',
    author: 'Continuing Education Office',
    excerpt:
      'A two-day online intensive on biblical interpretation — July 5–6, 2025 — led by Rev. Dr. Adaeze Okonkwo.',
    body: [
      'Registration is now open for the Hermeneutics Intensive Workshop, a two-day online event designed for pastors, Bible study leaders, and lay teachers who want to read Scripture with greater skill and confidence.',
      'Rev. Dr. Adaeze Okonkwo will lead sessions on literary genre, historical context, Christological reading, and common interpretive pitfalls. Participants will work through selected passages from both Testaments and receive a digital workbook.',
      'The workshop fee is XAF 35,000 and includes live access, session recordings for thirty days, and a certificate of completion. Spaces are limited to sixty participants to ensure meaningful interaction. Register through the contact form or email admissions@theoslogos.org with the subject line "Hermeneutics Workshop."',
    ],
  },
]

export const newsCategories: { id: 'all' | NewsCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'events', label: 'Events' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'campus', label: 'Campus' },
]

export function getNewsPost(slug: string): NewsPost | undefined {
  return newsPosts.find((post) => post.slug === slug)
}
