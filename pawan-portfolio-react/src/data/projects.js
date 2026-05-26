export const PROJECTS = [
  {
    id: 0,
    title:    'SalesPulse',
    category: 'Analytics Platform',
    num:      '01',
    desc:     'A sales analytics dashboard built for clarity under data pressure. Real-time charts, a clean information hierarchy, and a UI that makes decisions faster — not harder.',
    longDesc: 'A sales analytics dashboard built for clarity under data pressure. Focused on real-time visualization, clean information hierarchy, and a UI system that makes decision-making faster — not harder.',
    features: ['Real-time Data Visualization', 'Interactive Chart System', 'Role-based Auth Flow', 'Responsive Dashboard Layout'],
    stack:    ['React', 'Node.js', 'MongoDB', 'Chart.js', 'Tailwind', 'Express', 'JWT'],
    tags:     ['React', 'Node.js', 'MongoDB', 'Chart.js', 'Tailwind'],
  },
  {
    id: 1,
    title:    'Smart Parking',
    category: 'System Design',
    num:      '02',
    desc:     'Parking management with live slot tracking and real-time WebSocket updates. Built for reliability — the kind of system that has to work the first time, every time.',
    longDesc: 'A parking management system with live slot tracking, real-time WebSocket updates, and a booking flow built for reliability at scale. Designed to make the mundane feel seamless.',
    features: ['Live Slot Availability', 'WebSocket Real-time Sync', 'Booking & Reservation Flow', 'Admin Control Dashboard'],
    stack:    ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Maps API', 'Express'],
    tags:     ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Maps API'],
  },
  {
    id: 2,
    title:    'Habit Tracker',
    category: 'Productivity App',
    num:      '03',
    desc:     'A daily habit app focused on what matters — consistency. No bloat, no gimmicks. Clean UI, streak tracking, and micro-interactions that make showing up feel worthwhile.',
    longDesc: 'A daily habit tracking app built around behavioral consistency — not feature bloat. Clean UI, streak tracking, and micro-interactions that make showing up feel worthwhile.',
    features: ['Daily Habit Logging', 'Streak & Progress View', 'Smooth UI Transitions', 'Persistent Local State'],
    stack:    ['React', 'Tailwind', 'GSAP', 'LocalStorage', 'Framer Motion'],
    tags:     ['React', 'Tailwind', 'GSAP', 'LocalStorage'],
  },
  {
    id: 3,
    title:    'E-Commerce',
    category: 'Commerce Platform',
    num:      '04',
    desc:     'A full e-commerce platform — product catalog, cart, checkout, and Stripe payments. Built with performance and UX quality as non-negotiables throughout the stack.',
    longDesc: 'A full e-commerce platform with a complete checkout pipeline, cart state management, and Stripe integration. Built with performance and UX quality as first-class priorities.',
    features: ['Product Catalog & Filtering', 'Cart & Checkout Pipeline', 'Stripe Payment Gateway', 'Order Tracking System'],
    stack:    ['React', 'Express', 'MongoDB', 'Stripe', 'Redux', 'Tailwind', 'JWT'],
    tags:     ['React', 'Express', 'MongoDB', 'Stripe', 'Redux'],
  },
];

export const SKILLS = [
  { id:1, label:'Frontend', title:'Frontend', num:'01', desc:'Component-driven UIs with React, responsive layouts with Tailwind, and motion systems that add feel — not noise.', pills:['React','Tailwind','GSAP','Framer Motion','Next.js'] },
  { id:2, label:'Backend',  title:'Backend',  num:'02', desc:'REST APIs with Node.js and Express, JWT authentication, middleware architecture, and server-side logic that scales.', pills:['Node.js','Express','REST APIs','JWT'] },
  { id:3, label:'Database', title:'Database', num:'03', desc:'Data modeling with MongoDB and Mongoose, schema design, and efficient querying for production applications.', pills:['MongoDB','Mongoose','MySQL'] },
  { id:4, label:'Design & Motion', title:'Design', num:'04', desc:'UI design in Figma, motion work with GSAP and Three.js, and a genuine interest in what makes interfaces feel good.', pills:['Figma','Motion Design','GSAP','Three.js'] },
  { id:5, label:'Tooling',  title:'Tooling',  num:'05', desc:'Git-based workflow, Postman for API testing, Vite for fast builds, and a reliable local development setup.', pills:['Git & GitHub','VS Code','Postman','Vite'] },
  { id:6, label:'Approach', title:'Approach', num:'06', desc:'I learn by building. I care about code quality, design taste, and shipping things that hold up — technically and visually.', pills:['Problem-solving','Consistency','Ownership'] },
];

export const TIMELINE = [
  { year:'2024 – Present', role:'Full Stack Developer',   org:'Self-directed & Freelance — India', desc:'Building production-quality web products — dashboards, management systems, and portfolio work. Deep focus on UI quality, frontend architecture, and shipping things end to end.' },
  { year:'2023',           role:'Frontend Focus',         org:'React, GSAP, Tailwind CSS',        desc:'Went deep on the React ecosystem — component architecture, state management, animation systems, and building interfaces that feel genuinely polished.' },
  { year:'2022',           role:'Backend & Full Stack',   org:'Node.js · Express · MongoDB',      desc:'Built the backend foundation — REST APIs, JWT auth, MongoDB schemas, and the full request lifecycle from client to database and back.' },
  { year:'2021',           role:'Getting Started',        org:'HTML · CSS · JavaScript',          desc:'First line of code. First project. The moment I realized building for the web was exactly what I wanted to keep doing.' },
];
