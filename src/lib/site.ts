/**
 * Central content & configuration for the YEGT Africa website.
 * Mirrors the structure defined in the PRD (Information Architecture §6,
 * Brand §9, Appendix §17). Acts as a lightweight stand-in for the CMS.
 */

export const site = {
  name: "YEGT Africa",
  legalName:
    "Association for Youth Empowerment and Governance Transformation",
  tagline: "Empowering Youth. Transforming Governance. Building Africa.",
  pill: "Youth Led · Impact Driven · Africa Focused",
  phone: "+234 803 622 3267",
  email: "info@yegtafrica.org",
  url: "https://www.yegtafrica.org",
  address: "Pan-African Headquarters · Abuja, Nigeria",
  socials: {
    facebook: "https://facebook.com/YEGTAfrica",
    instagram: "https://instagram.com/YEGTAfrica",
    twitter: "https://x.com/YEGTAfrica",
    linkedin: "https://linkedin.com/company/YEGTAfrica",
  },
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about#who-we-are", desc: "Our story & founding context" },
      { label: "Vision & Mission", href: "/about#vision-mission", desc: "Where we're headed" },
      { label: "Core Values", href: "/about#values", desc: "What we stand for" },
      { label: "Our Team", href: "/about#team", desc: "Leadership & board" },
    ],
  },
  {
    label: "Our Work",
    href: "/our-work",
    children: [
      { label: "Focus Areas", href: "/our-work#focus-areas", desc: "Our six pillars of impact" },
      { label: "Programs", href: "/our-work#programs", desc: "Current & past programs" },
      { label: "Our Impact", href: "/our-work#impact", desc: "Stories, data & reports" },
    ],
  },
  {
    label: "Get Involved",
    href: "/get-involved",
    children: [
      { label: "Become a Member", href: "/get-involved/member", desc: "Join the movement" },
      { label: "Partner With Us", href: "/get-involved/partner", desc: "Collaborate for impact" },
      { label: "Volunteer", href: "/get-involved/volunteer", desc: "Give your time & skills" },
      { label: "Donate", href: "/get-involved/donate", desc: "Fund the mission" },
    ],
  },
  {
    label: "News & Events",
    href: "/news",
    children: [
      { label: "News & Stories", href: "/news", desc: "Latest from the movement" },
      { label: "Events", href: "/events", desc: "Upcoming & past events" },
      { label: "Resources", href: "/resources", desc: "Reports, briefs & toolkits" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const focusAreas = [
  {
    slug: "good-governance",
    title: "Good Governance & Citizen Engagement",
    short: "Promoting transparency, accountability, and active citizen participation.",
    icon: "scale",
    color: "green",
  },
  {
    slug: "capacity-building",
    title: "Youth Capacity Building & Leadership",
    short: "Equipping young people with skills, knowledge, and leadership.",
    icon: "users",
    color: "orange",
  },
  {
    slug: "innovation",
    title: "Innovation & Entrepreneurship",
    short: "Driving innovation and supporting young entrepreneurs.",
    icon: "bulb",
    color: "green",
  },
  {
    slug: "community",
    title: "Community Development",
    short: "Building stronger communities through sustainable initiatives.",
    icon: "home",
    color: "orange",
  },
  {
    slug: "advocacy",
    title: "Advocacy & Policy Influence",
    short: "Advocating for youth inclusion and influencing better policies.",
    icon: "mega",
    color: "green",
  },
  {
    slug: "partnerships",
    title: "Partnerships & Networking",
    short: "Building strategic partnerships for greater impact.",
    icon: "handshake",
    color: "orange",
  },
] as const;

/** Shown on the home page ("Who We Are") and the About page. */
export const vision =
  "A transformed Africa where young people are empowered, engaged, and leading good governance and sustainable development.";

export const mission =
  "To empower youth, promote good governance, and drive sustainable development through leadership, partnerships, innovation and advocacy across Africa.";

/**
 * `icon` keys into <Icon>. `accent: "all"` renders the whole icon in brand
 * orange; otherwise only the icon's accent strokes are orange.
 */
export const coreValues = [
  {
    title: "Integrity",
    desc: "We uphold the highest ethical standards, transparency, and dependability in all our actions.",
    icon: "shieldCheck",
  },
  {
    title: "Leadership",
    desc: "We inspire and develop young people to lead with courage, vision, and a deep sense of responsibility.",
    icon: "leader",
  },
  {
    title: "Accountability",
    desc: "We take responsibility for our commitments and results, and we remain answerable to the people we serve.",
    icon: "scale",
    accent: "all",
  },
  {
    title: "Innovation",
    desc: "We embrace creativity and forward-thinking to solve challenges and design sustainable solutions for Africa's development.",
    icon: "bulbBright",
  },
  {
    title: "Inclusivity",
    desc: "We value diversity, respect every voice, and create opportunities for all young African people regardless of background.",
    icon: "groupAccent",
  },
  {
    title: "Service",
    desc: "We serve our communities with empathy, humility, and a passion to make a positive and lasting difference.",
    icon: "handshake",
    accent: "all",
  },
] as const;

export const impactStats = [
  { value: "10,000+", label: "Young People Empowered" },
  { value: "150+", label: "Communities Reached" },
  { value: "200+", label: "Trainings & Capacity Sessions" },
  { value: "50+", label: "Partners & Collaborators" },
];

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  readTime: string;
  body: string[];
  /** Card photo (public path). Cards without one show a branded placeholder. */
  image?: string;
};

export const articles: Article[] = [
  {
    slug: "youth-governance-summit-2026",
    image: "/images/our-work-panel.jpg",
    title: "500 Young Leaders Convene at the Pan-African Youth Governance Summit",
    category: "Events",
    date: "2026-05-28",
    author: "YEGT Communications",
    readTime: "4 min",
    excerpt:
      "Delegates from 18 countries gathered in Abuja to chart a bold agenda for youth-led governance reform across the continent.",
    body: [
      "Over three days, more than 500 young leaders, policymakers and civil-society partners came together for the inaugural Pan-African Youth Governance Summit — a flagship convening hosted by YEGT Africa.",
      "Sessions spanned democratic accountability, civic-tech innovation, and the role of youth in shaping national budgets. Delegates left with a shared declaration and country-level action plans.",
      "“This is what a movement looks like,” said one delegate from Nairobi. “We are no longer waiting to be invited into the room — we are building the room.”",
    ],
  },
  {
    slug: "leadership-fellowship-cohort-3",
    image: "/images/about-youth.jpg",
    title: "Announcing Cohort 3 of the YEGT Leadership Fellowship",
    category: "Programs",
    date: "2026-05-12",
    author: "Programs Team",
    readTime: "3 min",
    excerpt:
      "Applications are now open for our six-month leadership fellowship equipping 200 young changemakers with the skills to lead.",
    body: [
      "The YEGT Leadership Fellowship is back for a third cohort, and this year we are doubling our reach to 200 fellows drawn from across the continent.",
      "Fellows receive mentorship, a structured leadership curriculum, project funding and a lifelong network of peers committed to ethical governance.",
      "Applications close at the end of the month. Eligible candidates are between 18 and 35 and demonstrate a commitment to community impact.",
    ],
  },
  {
    slug: "civic-tech-hackathon",
    image: "/images/get-involved-team.jpg",
    title: "Young Innovators Build Tools for Transparent Local Government",
    category: "Innovation",
    date: "2026-04-30",
    author: "Innovation Desk",
    readTime: "5 min",
    excerpt:
      "Our 48-hour civic-tech hackathon produced six working prototypes aimed at making local budgets visible to citizens.",
    body: [
      "Forty teams. Forty-eight hours. One mission: make government more transparent. Our civic-tech hackathon brought together developers, designers and community organisers.",
      "The winning team built an SMS-based budget tracker that lets citizens in low-connectivity areas query how local funds are being spent.",
      "Three of the prototypes are now being piloted with partner local governments.",
    ],
  },
  {
    slug: "partnership-with-development-bank",
    image: "/images/hero-youth.jpg",
    title: "YEGT Africa Signs Landmark Partnership for Rural Youth Programs",
    category: "Partnerships",
    date: "2026-04-15",
    author: "YEGT Communications",
    readTime: "3 min",
    excerpt:
      "A new multi-year partnership will extend our leadership and entrepreneurship programs to 50 rural communities.",
    body: [
      "We are proud to announce a multi-year partnership that will see our flagship programs reach an additional 50 rural communities over the next two years.",
      "The collaboration focuses on entrepreneurship training, digital skills and civic education for young people far from urban centres.",
      "“Talent is everywhere — opportunity is not,” said our Executive Director. “This partnership helps close that gap.”",
    ],
  },
  {
    slug: "women-in-governance",
    title: "Spotlight: Young Women Reshaping Governance in West Africa",
    category: "Stories",
    date: "2026-03-22",
    author: "Stories Team",
    readTime: "6 min",
    excerpt:
      "Meet five YEGT alumnae who are running for office, leading NGOs, and changing the face of public service.",
    body: [
      "When we talk about transforming governance, we mean changing who gets to lead. This month we celebrate five young women from our alumni network.",
      "From a 27-year-old councillor in Accra to a community organiser mobilising voters in Lagos, their stories show what is possible.",
      "Their advice to the next generation? “Start where you are. Use what you have. The community is waiting.”",
    ],
  },
  {
    slug: "annual-impact-report-2025",
    title: "Our 2025 Impact Report Is Here",
    category: "Stories",
    date: "2026-02-10",
    author: "YEGT Africa",
    readTime: "2 min",
    excerpt:
      "Read the full account of a year of growth — 10,000 youth empowered, 150 communities reached, and lasting change.",
    body: [
      "Our 2025 Annual Impact Report is now available to download. It tells the story of a year in which our movement grew faster than ever.",
      "Inside you will find programme data, financial transparency, partner testimonials and the voices of the young people at the heart of our work.",
      "Thank you to every member, partner and donor who made this possible.",
    ],
  },
];

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  location: string;
  description: string;
  status: "upcoming" | "past";
};

export const events: EventItem[] = [
  {
    slug: "leadership-bootcamp-lagos",
    title: "Youth Leadership Bootcamp — Lagos",
    date: "2026-07-18",
    location: "Lagos, Nigeria",
    description:
      "A two-day intensive on ethical leadership, public speaking and community organising for emerging leaders.",
    status: "upcoming",
  },
  {
    slug: "governance-webinar",
    title: "Webinar: Youth & the Future of Democracy",
    date: "2026-07-02",
    location: "Online",
    description:
      "A live conversation with policymakers and young activists on building accountable institutions.",
    status: "upcoming",
  },
  {
    slug: "community-clean-nairobi",
    title: "Community Development Day — Nairobi",
    date: "2026-08-09",
    location: "Nairobi, Kenya",
    description:
      "Join volunteers for a day of community-led projects, mentorship and civic dialogue.",
    status: "upcoming",
  },
  {
    slug: "youth-governance-summit-2026",
    title: "Pan-African Youth Governance Summit",
    date: "2026-05-26",
    location: "Abuja, Nigeria",
    description:
      "Our flagship summit convened 500 young leaders from 18 countries to shape a continental agenda.",
    status: "past",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  initials: string;
  /** Full biography, one entry per paragraph. The first doubles as the card intro. */
  bio: string[];
  /** Headshot (public path, e.g. "/images/team/name.jpg"). Initials show without one. */
  photo?: string;
};

export const team: TeamMember[] = [
  {
    name: "Emmanuel Babatunde",
    role: "Founder/President",
    initials: "EB",
    photo: "/images/team/emmanuel-babatunde.jpg",
    bio: [
      "Emmanuel Babatunde is an Environmental Management professional with experience in administrative and organisational management, and a development-oriented leader and youth governance advocate with a longstanding commitment to youth empowerment, leadership development, civic engagement and sustainable development.",
      "His leadership journey began through student unionism, where he developed an early appreciation for representation, collective responsibility, advocacy and the importance of young people in shaping decisions that affect their communities. His commitment to youth development subsequently earned him opportunities to serve in various leadership capacities, including Vice President of the Congress of Nigeria Youth, North Central Zone, Nigeria and National Secretary of the Nigerian Youth and Student Coalition. He also served as one of the promoters of the Nigerian Youth Empowerment Project in 2021. These experiences contributed significantly to his understanding of youth mobilisation, institutional engagement, leadership development and collaborative action.",
      "Emmanuel brings an interdisciplinary perspective to development, recognising the connections between effective governance, environmental sustainability, social inclusion and economic progress. He is particularly interested in advancing practical approaches to sustainable development that create opportunities for young people while strengthening institutions and communities.",
      "As the Founder/President of YEGT Africa, he provides strategic leadership and direction towards building an institution that empowers young people, promotes good governance and advances sustainable development across Africa.",
      "His motivation for establishing YEGT Africa stems from the conviction that Africa's sustainable transformation requires more than the potential of its young population; it requires deliberate investment in their leadership capacity, meaningful participation in governance, access to opportunities and the platforms necessary to translate ideas into measurable impact. He believes that young people should not merely be regarded as beneficiaries of development but recognised as active contributors, partners and leaders in shaping Africa's future.",
      "Through YEGT Africa, Emmanuel is committed to building strategic partnerships, strengthening youth leadership and civic participation, promoting innovation and supporting initiatives that contribute to accountable governance, inclusive development and a more sustainable African continent.",
      "His leadership philosophy is anchored in the belief that empowering young people today is fundamental to building stronger institutions, responsible leadership and a transformed Africa tomorrow.",
    ],
  },
  {
    name: "Chinelo Obiekwe",
    role: "Secretary General",
    initials: "CO",
    photo: "/images/team/chinelo-obiekwe.jpg",
    bio: [
      "Chinelo Obiekwe is a legal practitioner with five years of post-qualification experience in corporate and commercial law, regulatory compliance, corporate governance, data protection and legal advisory. She holds an LL.B. from the University of Nigeria, Enugu Campus, and a Barrister-at-Law (B.L.) qualification from the Nigerian Law School. She is also a Certified Data Protection Officer.",
      "As Secretary General of YEGT Africa, Chinelo provides executive and administrative leadership, coordinates the organisation's secretariat and supports the effective implementation of its strategic objectives. She plays an important role in strengthening the organisation's institutional governance, administrative processes, operational effectiveness and strategic partnerships.",
      "Through her professional expertise and responsibilities, she contributes to promoting sound institutional practices, accountability and organisational effectiveness in furtherance of YEGT Africa's mission to empower young people, promote good governance and advance sustainable development across Africa.",
    ],
  },
  {
    name: "Amos Watti",
    role: "Director of Finance",
    initials: "AW",
    photo: "/images/team/amos-watti.jpg",
    bio: [
      "Amos Watti is an accounting and finance professional with over 10 years of experience in financial management, accounting operations, financial control and technology-driven financial solutions. He brings a distinctive blend of financial expertise and technological innovation, with a strong interest in developing intelligent financial tools that enhance accuracy, efficiency, accountability and informed decision-making.",
      "His professional experience spans financial reconciliation, cash management, investment accounting, financial reporting and audit trail management. He also specialises in developing technology-enabled financial solutions, including financial dashboards, investment tracking applications, automated reconciliation systems and AI-powered tools designed to improve financial operations and strengthen financial oversight.",
      "At YEGT Africa, Amos serves as Director of Finance, providing leadership and oversight for the organisation's financial management, budgeting, accounting, compliance and financial reporting functions. He contributes to establishing sound financial management practices, strengthening internal controls and promoting transparency and accountability in the utilisation of organisational resources.",
      "Through his combined expertise in finance and technology, he supports the development of efficient financial systems and data-driven approaches that enhance organisational effectiveness, responsible resource management and long-term institutional sustainability.",
      "He is committed to promoting a culture of financial discipline, transparency and accountability, recognising that effective financial governance is fundamental to building credible institutions and sustaining meaningful development initiatives across Africa.",
    ],
  },
  {
    name: "Umoru Jafaru",
    role: "Director, Environmental Sustainability and Climate Action",
    initials: "UJ",
    photo: "/images/team/umoru-jafaru.jpg",
    bio: [
      "Umoru Jafaru is an Environmental Management specialist, researcher and development advocate with interests in environmental sustainability, biodiversity conservation, ecological assessment and sustainable resource management. He brings knowledge and experience in environmental research, academic development, geospatial analysis and the application of scientific approaches to addressing contemporary environmental challenges.",
      "His areas of expertise and research interest span environmental management, biodiversity conservation, wetland ecology, water quality assessment, waste management, environmental pollution and geospatial intelligence. He has contributed to scholarly publications and academic engagements focused on environmental sustainability, ecosystem management and conservation. His professional interests also include research, knowledge development, mentorship and the promotion of innovative approaches to sustainable development.",
      "As Director of Environmental Sustainability and Climate Action at YEGT Africa, he provides strategic and technical direction towards advancing environmental sustainability initiatives, promoting environmental awareness and strengthening youth participation in climate action and environmental protection. He contributes to developing research-informed programmes, supporting environmental advocacy and promoting practical approaches to biodiversity conservation, sustainable resource management and community environmental resilience.",
      "Through his role, Jafaru is committed to promoting environmental responsibility, encouraging youth-led environmental initiatives and advancing innovative solutions that contribute to a healthier, more sustainable and resilient African continent.",
    ],
  },
  {
    name: "Boluwatife Majoyeogbe",
    role: "Director of Governance, Policy and Research",
    initials: "BM",
    photo: "/images/team/boluwatife-majoyeogbe.jpg",
    bio: [
      "Boluwatife is a legal practitioner and technology policy advocate with professional interests spanning legal practice, artificial intelligence governance, digital policy and technological innovation. His interests focus on the role of legal and regulatory frameworks in shaping the responsible development, deployment and governance of emerging technologies, particularly within the African context.",
      "He has developed his understanding of artificial intelligence (AI) governance and technology policy through the AI Policy Program at the Center for AI and Digital Policy (CAIDP) and the AI Policy Research Fellowship at the Africa Strategic Policy and AI Resource Centre (Afri-Sparc). Through these engagements, he has contributed to policy discussions on responsible artificial intelligence, AI accountability, post-deployment monitoring and the challenges associated with emerging technologies.",
      "His professional experience also includes providing legal and regulatory advisory support to startups and emerging businesses, with a focus on business structuring, regulatory compliance, risk management and data governance. He has equally been featured in public conversations on legal practice and issues affecting young legal professionals, with media features and interviews in media outlets like The Nation and News Central.",
      "As Director of Governance, Policy and Research at YEGT Africa, Boluwatife provides strategic direction for the organisation's governance, policy and research initiatives. He contributes to advancing evidence-informed advocacy, strengthening institutional accountability, promoting civic participation and supporting constructive engagement with public policy issues. His interests in technology governance also bring an important dimension to YEGT Africa's work on innovation, digital inclusion and the responsible application of emerging technologies.",
      "He is committed to promoting accountable governance, strengthening youth participation in policy processes and advancing research-driven solutions to Africa's evolving governance and development challenges.",
    ],
  },
  {
    name: "Vine Chukwuma",
    role: "Director of Administration and Human Resources",
    initials: "VC",
    photo: "/images/team/vine-chukwuma.jpg",
    bio: [
      "Vine Chukwuma provides leadership and coordination for the administrative and human resource functions of YEGT Africa, supporting the development of effective organisational systems, internal coordination and a productive working environment. Her role focuses on strengthening the administrative structures and people-management practices required for the organisation's effective operation and institutional growth.",
      "Her portfolio encompasses organisational administration, human resource coordination, personnel and volunteer engagement, internal communication, records management and operational support. She contributes to the development of administrative procedures, promotes effective coordination across departments and supports the establishment of systems that encourage professionalism, accountability and organisational efficiency.",
      "As Director of Administration and Human Resources, Vine is responsible for supporting the organisation's internal operations, coordinating administrative processes and strengthening its approach to team development and human resource management. She also works with other members of the Senior Management Team to promote effective collaboration, organisational discipline and a positive working culture.",
      "Vine is committed to fostering a well-coordinated, people-centred and accountable institution where individuals are empowered and supported to contribute meaningfully to YEGT Africa's mission of empowering youth, transforming governance and advancing sustainable development across Africa.",
    ],
  },
];

export const board = [
  { name: "Dr. Ngozi Eze", role: "Board Chair", initials: "NE" },
  { name: "Prof. Samuel Adeyemi", role: "Trustee — Governance", initials: "SA" },
  { name: "Hauwa Ibrahim", role: "Trustee — Legal & Compliance", initials: "HI" },
  { name: "Joseph Mwangi", role: "Trustee — Finance", initials: "JM" },
];

export const faqs = [
  {
    q: "Who can become a member of YEGT Africa?",
    a: "Any young African aged 18–35 who is passionate about leadership, good governance and community impact is welcome to join. Membership is open and non-partisan.",
  },
  {
    q: "Is membership free?",
    a: "Core membership is free. Some specialised programs and fellowships may have a selective application process, but there is no cost to join the movement.",
  },
  {
    q: "How can my organization partner with YEGT?",
    a: "We welcome partnerships with NGOs, governments, donors and corporates. Visit our Partner With Us page or send an inquiry through the contact form and our partnerships team will reach out.",
  },
  {
    q: "How are donations used?",
    a: "Donations directly fund our programs — leadership fellowships, capacity-building trainings and community initiatives. We publish an annual impact report for full transparency.",
  },
  {
    q: "Which countries does YEGT operate in?",
    a: "We are a Pan-African movement. Our programs and members span multiple countries across the continent, with a vision of reaching every African nation.",
  },
];
