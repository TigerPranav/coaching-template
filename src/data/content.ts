import type {
  AboutContent,
  Course,
  FAQItem,
  Faculty,
  Feature,
  GalleryItem,
  ResultStat,
  ScholarshipCard,
  Testimonial,
  Topper,
} from "../types/site";

export const marqueeItems = [
  "NEET 2024 — 45 Selections",
  "JEE Advanced — 12 Qualifiers",
  "MPSC 2024 — 28 Selections",
  "UPSC Prelims — 7 Cleared",
  "SSC CGL — 35 Selections",
  "Banking — 60+ Placed",
  "5000+ Students Trained",
  "10+ Years Trusted Excellence",
];

export const aboutContent: AboutContent = {
  badge: "About Us",
  title: "Aurangabad's Most Trusted Coaching",
  subtitle:
    "Founded with a mission to make quality education accessible, Bright Future Academy has been shaping careers for over a decade. We combine expert faculty, proven methods, and modern technology.",
  founderQuote:
    "Our goal is simple — every student who walks in deserves the best shot at their dream. We don't just teach, we mentor, motivate, and mould future leaders.",
  founderAttribution: "Founder, BFA",
  points: [
    "Experienced faculty from IITs, NITs & Civil Services background",
    "Small batch sizes for personal attention (max 30 students)",
    "Weekly tests, doubt sessions & regular parent updates",
    "Digital notes, recorded lectures & mobile app access included",
    "Career counselling & scholarship support for meritorious students",
  ],
  imageEmoji: "🏫",
  imageBadgeValue: "10+",
  imageBadgeLabel: "Years of Excellence",
  stats: [
    { value: "5000+", label: "Students Trained" },
    { value: "98%", label: "Result Rate" },
    { value: "50+", label: "Expert Faculty" },
    { value: "12+", label: "Courses Offered" },
  ],
};

export const courses: Course[] = [
  {
    id: "neet",
    tag: "Medical",
    title: "NEET Coaching",
    description:
      "Comprehensive preparation for NEET-UG with expert Biology, Physics and Chemistry faculty.",
    duration: "1 Year / 2 Year",
    timing: "Morning & Evening Batch",
    icon: "🩺",
    gradient: "from-blue-100 to-blue-200",
    features: [
      "Chapter-wise tests every week",
      "1500+ practice questions",
      "NCERT + previous year papers",
    ],
  },
  {
    id: "jee",
    tag: "Engineering",
    title: "JEE Coaching",
    description:
      "JEE Main and Advanced preparation with IIT alumni faculty and rigorous problem-solving.",
    duration: "1 Year / 2 Year",
    timing: "All Shifts",
    icon: "⚙️",
    gradient: "from-emerald-100 to-green-200",
    features: [
      "Advanced problem-solving sessions",
      "Mock JEE tests monthly",
      "Crash course available",
    ],
  },
  {
    id: "mpsc-upsc",
    tag: "State Services",
    title: "MPSC / UPSC",
    description:
      "Crack Maharashtra Public Service Commission and UPSC Civil Services with expert guidance.",
    duration: "6-12 Months",
    timing: "Weekend Batch Available",
    icon: "🏛️",
    gradient: "from-amber-100 to-yellow-200",
    features: [
      "GS + Optional subjects",
      "Current affairs daily digest",
      "Interview guidance",
    ],
  },
  {
    id: "ssc-banking",
    tag: "Banking / SSC",
    title: "SSC / Banking",
    description:
      "SBI PO, IBPS, SSC CGL and CHSL preparation with high success ratio and mock tests.",
    duration: "3-6 Months",
    timing: "Fast-track Batch",
    icon: "🏦",
    gradient: "from-pink-100 to-rose-200",
    features: [
      "Quant, Reasoning and English",
      "Online mock tests included",
      "GK and Banking awareness",
    ],
  },
  {
    id: "school",
    tag: "School Classes",
    title: "8th – 12th Classes",
    description:
      "Strong foundation classes for school students with science and commerce streams.",
    duration: "Academic Year",
    timing: "Daily Batches",
    icon: "📖",
    gradient: "from-violet-100 to-purple-200",
    features: ["CBSE & State Board", "Doubt solving every day", "Homework tracking"],
  },
  {
    id: "english",
    tag: "Soft Skills",
    title: "Spoken English",
    description: "Build fluency and confidence in spoken English for professional and academic success.",
    duration: "3 Months",
    timing: "Morning / Evening",
    icon: "🗣️",
    gradient: "from-emerald-100 to-teal-200",
    features: ["Group conversation sessions", "Vocabulary & grammar", "Interview preparation"],
  },
];

export const facultyMembers: Faculty[] = [
  {
    id: "suresh",
    name: "Dr. Suresh Joshi",
    subject: "Physics — JEE/NEET",
    experience: "15 Years | Ex-IIT Kharagpur",
    avatar: "👨‍🔬",
    badges: ["IIT Alumni", "200+ Toppers"],
  },
  {
    id: "meena",
    name: "Dr. Meena Kulkarni",
    subject: "Biology — NEET",
    experience: "12 Years | MBBS + M.Sc",
    avatar: "👩‍⚕️",
    badges: ["NEET Specialist", "150+ Selections"],
  },
  {
    id: "ravi",
    name: "Prof. Ravi Sharma",
    subject: "Mathematics — JEE/SSC",
    experience: "10 Years | NIT Nagpur",
    avatar: "👨‍💻",
    badges: ["NIT Alumni", "Advanced Math"],
  },
  {
    id: "prashant",
    name: "Mr. Prashant Nikam",
    subject: "GS / MPSC / UPSC",
    experience: "8 Years | Ex-PSI, MPSC",
    avatar: "👨‍⚖️",
    badges: ["MPSC Cleared", "50+ Selections"],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "rahul",
    name: "Rahul Sharma",
    role: "NEET AIR 47 | 2024",
    initials: "RS",
    message:
      "Joining BFA was the best decision of my life. The faculty is incredible — patient, knowledgeable, and genuinely invested in every student's success. I cleared NEET with AIR 47.",
  },
  {
    id: "rajesh",
    name: "Rajesh Mehta",
    role: "Parent of JEE Topper | 2024",
    initials: "RM",
    message:
      "As a parent, I was worried about my daughter's preparation. BFA gave her structure, confidence, and the right environment. She got into IIT Bombay — we couldn't be prouder!",
  },
  {
    id: "amit",
    name: "Amit Kumar",
    role: "MPSC Rank 12 | 2023",
    initials: "AK",
    message:
      "The recorded lecture feature was a lifesaver. I could revise difficult topics multiple times. Weekly tests kept me on track throughout my MPSC journey.",
  },
  {
    id: "sneha",
    name: "Sneha Patil",
    role: "SBI PO Selected | 2024",
    initials: "SP",
    message:
      "Small batch size makes all the difference. My doubts were always addressed personally. BFA helped me crack SBI PO in my first attempt!",
  },
  {
    id: "vishal",
    name: "Vishal Desai",
    role: "SSC CGL Rank 89 | 2024",
    initials: "VD",
    message:
      "The career counselling at BFA is exceptional. They helped me decide between MPSC and UPSC and guided me throughout. Cleared SSC CGL with Rank 89.",
  },
];

export const whyChooseFeatures: Feature[] = [
  {
    id: "expert-faculty",
    icon: "👨‍🏫",
    title: "Expert Faculty",
    description: "IIT / NIT alumni + Civil Services toppers teaching your subjects.",
  },
  {
    id: "weekly-tests",
    icon: "📝",
    title: "Weekly Tests",
    description: "Regular chapter and full-syllabus tests to track progress.",
  },
  { id: "doubt-solving", icon: "🙋", title: "Doubt Solving", description: "Daily doubt-clearing sessions so no question stays unanswered." },
  { id: "digital-notes", icon: "📱", title: "Digital Notes", description: "Structured PDF notes and study material delivered digitally." },
  { id: "recorded", icon: "🎥", title: "Recorded Lectures", description: "Missed a class? Watch recorded lectures anytime on our app." },
  {
    id: "parent-reports",
    icon: "👪",
    title: "Parent Reports",
    description: "Monthly performance reports and parent-teacher meetings.",
  },
  { id: "small-batches", icon: "🔬", title: "Small Batches", description: "Maximum 30 students per batch for personalised attention." },
  { id: "career-guidance", icon: "🧭", title: "Career Guidance", description: "One-on-one counselling to help students find the right path." },
];

export const toppers: Topper[] = [
  { id: "rahul", initials: "RS", name: "Rahul Sharma", exam: "NEET 2024", rank: "AIR 47 | 715/720" },
  { id: "priya", initials: "PM", name: "Priya Mehta", exam: "JEE Advanced 2024", rank: "AIR 142 | IIT Bombay" },
  { id: "amit", initials: "AK", name: "Amit Kumar", exam: "MPSC 2023", rank: "Rank 12 | Class I" },
  { id: "sneha", initials: "SP", name: "Sneha Patil", exam: "SBI PO 2024", rank: "Selected | Pune Zone" },
  { id: "vishal", initials: "VD", name: "Vishal Desai", exam: "SSC CGL 2024", rank: "Rank 89 | Inspector" },
];

export const resultStats: ResultStat[] = [
  { id: "students", value: 5000, suffix: "+", label: "Students Trained" },
  { id: "result", value: 98, suffix: "%", label: "Result Rate" },
  { id: "selections", value: 200, suffix: "+", label: "Selections This Year" },
  { id: "years", value: 10, suffix: "+", label: "Years Excellence" },
];

export const scholarshipCards: ScholarshipCard[] = [
  {
    id: "scholarship",
    tag: "🎓 Scholarship",
    title: "Bright Star Scholarship Test",
    description:
      "Meritorious students can earn up to 100% fee waiver based on entrance test performance. Open to all new admissions.",
    gradient: "from-blue-700 to-violet-600",
    cta: "Apply for Scholarship →",
  },
  {
    id: "tests",
    tag: "📝 Test Series",
    title: "Online Mock Test Series",
    description:
      "Comprehensive test series for NEET, JEE, MPSC & SSC with detailed analysis, rank predictions and improvement suggestions.",
    gradient: "from-emerald-600 to-teal-600",
    cta: "Join Test Series →",
  },
  {
    id: "counselling",
    tag: "👨‍👩‍👧 Free Counselling",
    title: "Free Career Counselling",
    description:
      "Confused about which exam to target? Book a free 30-minute session with our counsellors to find your best path.",
    gradient: "from-orange-600 to-red-600",
    cta: "Book Free Session →",
  },
];

export const appFeatures = [
  "Live Classes",
  "Recorded Lectures",
  "Online Tests",
  "Attendance Tracker",
  "Notes Download",
  "Homework Tracking",
  "Push Notifications",
  "Parent Reports",
];

export const galleryItems: GalleryItem[] = [
  { id: "campus", emoji: "🏫", label: "Campus", gradient: "from-blue-100 to-blue-200", featured: true },
  { id: "library", emoji: "📚", label: "Library", gradient: "from-emerald-100 to-green-200" },
  { id: "toppers", emoji: "🏆", label: "Toppers Wall", gradient: "from-amber-100 to-yellow-200" },
  { id: "result-day", emoji: "🎉", label: "Result Day", gradient: "from-pink-100 to-rose-200" },
  { id: "lab", emoji: "🧪", label: "Science Lab", gradient: "from-violet-100 to-purple-200" },
  { id: "exam", emoji: "📝", label: "Exam Session", gradient: "from-emerald-100 to-teal-200" },
];

export const faqItems: FAQItem[] = [
  {
    id: "fees",
    question: "What is the fee structure?",
    answer:
      "Fees vary by course. For NEET/JEE it starts from ₹45,000/year, MPSC/UPSC from ₹30,000, and school classes from ₹15,000. Scholarships are available up to 100%. Call us for exact fees.",
  },
  {
    id: "demo",
    question: "Is a demo class available before enrollment?",
    answer:
      "Yes. We offer a free demo class for all courses. You can attend 1–2 classes before deciding. Fill the enquiry form to book your demo.",
  },
  {
    id: "online",
    question: "Are online classes available?",
    answer:
      "Yes. We offer live online classes via our app and recorded lectures 24/7. Students can choose offline, online, or hybrid mode.",
  },
  {
    id: "timings",
    question: "What are the batch timings?",
    answer:
      "Morning (6–9 AM), Afternoon (12–3 PM) and Evening (5–8 PM). Weekend batches are available for working students.",
  },
  {
    id: "materials",
    question: "Are study notes and materials included?",
    answer:
      "Yes. Students receive printed notes, digital PDFs via the app, and access to a large question bank with tests and analysis.",
  },
  {
    id: "apply-scholarship",
    question: "How can I apply for a scholarship?",
    answer:
      "We conduct the Bright Star Scholarship Test regularly. Based on your score, you can get 25%, 50%, 75% or 100% waiver. Register via our enquiry form or visit the center.",
  },
];
