import heroPortrait from '../assets/images/hero_portrait.jpg'
import bannerTechPrototype from '../assets/images/banner_tech_prototype.jpg'
import workSinarmandiri from '../assets/images/work_sinarmandiri.jpg'
import workBrighter from '../assets/images/work_brighter.jpg'
import workMasjidmu from '../assets/images/work_masjidmu.jpg'
import workAidigital from '../assets/images/work_aidigital.jpg'
import workExcelsa from '../assets/images/work_excelsa.jpg'
import workKlikgeni from '../assets/images/work_klikgeni.jpg'
import blogArchitecture from '../assets/images/blog_architecture.jpg'
import blogMobileSync from '../assets/images/blog_mobile_sync.jpg'
import blogWebPlatform from '../assets/images/blog_web_platform.jpg'

export const portfolioData = {
  meta: {
    name: 'Yusuf Ardianto',
    role: 'Software Engineer',
    email: 'muhammadyusufardianto@gmail.com',
    location: 'Surabaya - Indonesia',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Works', href: '#works' },
    { label: 'Insights', href: '#blog' },
  ],

  hero: {
    stats: [
      { value: '6+', label: 'Shipped Production Apps' },
      { value: '99.9%', label: 'System Reliability' },
    ],
    greeting: 'Hello_',
    tagline: "— I'm Yusuf Ardianto, a Software Engineer",
    subtext:
      'Building scalable web platforms, production Android mobile apps, and reliable enterprise & community systems from Surabaya, Indonesia.',
    image: heroPortrait,
    scrollText: 'Scroll Down',
  },

  about: {
    heading: 'About Me',
    bio: 'I am a Software Engineer focused on full-stack web engineering, production Android mobile applications, and resilient backend integrations. From industrial corporate websites to multi-tenant community finance and HR attendance apps on Google Play, I turn complex operational workflows into fast, dependable software.',
    metric: {
      value: '120%',
      label: 'Faster operational workflows across delivered web and mobile platforms.',
    },
    portrait: heroPortrait,
    highlights: [
      'Full-Stack Web Engineering — Modern React interfaces, responsive corporate portals, and CMS integrations',
      'Mobile Application Delivery — Production Android apps published and maintained on Google Play Store',
      'System & API Architecture — Multi-tenant community platforms, attendance sync, and digital payment flows',
    ],
    miniWorks: [
      {
        id: 'mini-1',
        title: 'Sinar Mandiri — Industrial Web Platform',
        category: 'Corporate Web & Engineering',
        year: '2024',
        image: workSinarmandiri,
        link: 'https://sinarmandirisentosafajar.com/',
      },
      {
        id: 'mini-2',
        title: 'Brighter — Digital Platform & Systems',
        category: 'Full-Stack Web & Product UI',
        year: '2024',
        image: workBrighter,
        link: '#works',
      },
      {
        id: 'mini-3',
        title: 'Excelsa — HR & Attendance Mobile App',
        category: 'Android App • KoffieSoft',
        year: '2025',
        image: workExcelsa,
        link: 'https://play.google.com/store/apps/details?id=com.koffiesoft.excelsa',
      },
    ],
  },

  experience: {
    tag: 'ENGINEERING JOURNEY',
    heading: 'My Experience',
    intro:
      'Hands-on software engineering across enterprise HR mobility, multi-tenant Islamic community ecosystems, and B2B industrial web platforms.',
    resumeText: 'Request Resume / CV',
    resumeUrl: 'mailto:muhammadyusufardianto@gmail.com?subject=Resume%20Request%20-%20Yusuf%20Ardianto',
    items: [
      {
        id: 'exp-1',
        company: 'KoffieSoft (PT Dapur Perangkat Lunak Indonesia)',
        role: 'Mobile & Software Engineer — Excelsa',
        period: 'Enterprise HR',
        description:
          'Engineered and refined the Excelsa personal managerial & employee attendance mobile application on Google Play, streamlining daily check-ins, leave approvals, overtime tracking, and real-time HR dashboard synchronization.',
        expandedByDefault: true,
        thumbnails: [workExcelsa, workBrighter, blogMobileSync],
      },
      {
        id: 'exp-2',
        company: 'Community Platform Ecosystem',
        role: 'Software Engineer — MasjidMU, AI Digital & KlikGENI',
        period: 'Community FinTech',
        description:
          'Built and maintained white-label community super-apps on Google Play (MasjidMU, AI Digital / Ittihadiyah, and KlikGENI) featuring member wallets, transfers, PPOB billing, ZISWAF, local marketplaces, and prayer schedule services.',
        thumbnails: [workMasjidmu, workAidigital, workKlikgeni],
      },
      {
        id: 'exp-3',
        company: 'PT. Sinar Mandiri Sentosa Fajar',
        role: 'Full-Stack Web Engineer — Corporate Platform',
        period: 'Industrial Web',
        description:
          'Architected and launched the official corporate web platform for an East Java engineering, tank manufacturing, piping, and electrical contracting firm with multilingual support and service showcases.',
        thumbnails: [workSinarmandiri, blogWebPlatform, bannerTechPrototype],
      },
      {
        id: 'exp-4',
        company: 'Brighter Digital Initiative',
        role: 'Product & Full-Stack Software Engineer',
        period: 'Web Systems',
        description:
          'Developed modular web dashboards, workflow automation views, and service telemetry interfaces for Brighter, emphasizing clean component architecture, fast load performance, and intuitive user experience.',
        thumbnails: [workBrighter, blogArchitecture, blogWebPlatform],
      },
    ],
  },

  promo: {
    tag: 'OPEN FOR COLLABORATION',
    title: 'Ready to Build a Scalable Web or Mobile Product Together?',
    subtitle:
      'From corporate websites and enterprise dashboards to production Android apps on Google Play — let’s architect and ship reliable software.',
    buttonText: 'Book Consultation',
    image: bannerTechPrototype,
  },

  latestWorks: {
    tag: 'SHIPPED PORTFOLIO',
    heading: 'Latest Works & Apps',
    projects: [
      {
        id: 'work-1',
        title: 'PT. Sinar Mandiri Sentosa Fajar',
        category: 'Corporate Engineering Web Platform',
        year: '2024',
        image: workSinarmandiri,
        link: 'https://sinarmandirisentosafajar.com/',
      },
      {
        id: 'work-2',
        title: 'Brighter',
        category: 'Full-Stack Web App & System Dashboard',
        year: '2024',
        image: workBrighter,
        link: '#contact',
      },
      {
        id: 'work-3',
        title: 'MasjidMU — Google Play',
        category: 'Mosque Digital & FinTech Mobile App',
        year: '2024',
        image: workMasjidmu,
        link: 'https://play.google.com/store/apps/details?id=masjidmu.com.masjidmu',
      },
      {
        id: 'work-4',
        title: 'AI Digital (Ittihadiyah) — Google Play',
        category: 'Community IT & Financial Ecosystem App',
        year: '2024',
        image: workAidigital,
        link: 'https://play.google.com/store/apps/details?id=ittihadiyah.com.ittihadiyah',
      },
      {
        id: 'work-5',
        title: 'Excelsa (KoffieSoft) — Google Play',
        category: 'Enterprise Attendance & HR Productivity App',
        year: '2025',
        image: workExcelsa,
        link: 'https://play.google.com/store/apps/details?id=com.koffiesoft.excelsa',
      },
      {
        id: 'work-6',
        title: 'KlikGENI — Google Play',
        category: 'Community Economy & Payment Mobile App',
        year: '2024',
        image: workKlikgeni,
        link: 'https://play.google.com/store/apps/details?id=geni.com.geni',
      },
    ],
  },

  blog: {
    tag: 'ENGINEERING NOTES',
    heading: 'Technical Insights & Architecture',
    articles: [
      {
        id: 'article-1',
        category: 'Architecture',
        readTime: '6 min read',
        title: 'Architecting Multi-Tenant Community Super-Apps for Scale on Android',
        image: blogArchitecture,
      },
      {
        id: 'article-2',
        category: 'Mobile & API',
        readTime: '5 min read',
        title: 'Designing Resilient Attendance & Leave Approval Workflows in Excelsa',
        image: blogMobileSync,
      },
      {
        id: 'article-3',
        category: 'Web Engineering',
        readTime: '4 min read',
        title: 'Building Fast, High-Trust B2B Industrial Web Platforms with Modern Frontend',
        image: blogWebPlatform,
      },
    ],
  },

  cta: {
    heading: "Got a System to Build? Let's Engineer It!",
    subtext:
      'Available for full-stack web development, Android mobile app engineering, and scalable software architecture consulting.',
    buttonText: 'Contact Me',
  },

  footer: {
    email: 'muhammadyusufardianto@gmail.com',
    copyright: '© 2026 Yusuf Ardianto. Built with React & Vite.',
    socials: [
      { name: 'Google Play Portfolio', url: 'https://play.google.com/store/apps/details?id=com.koffiesoft.excelsa' },
      { name: 'Sinar Mandiri Web', url: 'https://sinarmandirisentosafajar.com/' },
      { name: 'LinkedIn', url: 'https://linkedin.com' },
      { name: 'GitHub', url: 'https://github.com' },
    ],
  },
}
