export const projects = [
  {
    id: 1,
    title: 'Cloud Cash',
    image: '/img/portfolio/CloudCash.png',
    tags: ['POS System', '.NET', 'Azure'],
    description: [
      'Cloud Cash is a full-featured <strong>Point of Sale system</strong> originally built for Para Bellum Lounge and evolved into a complete management suite for any gastronomic establishment.',
      'Built on <strong>Windows App SDK</strong> and <strong>Blazor</strong>, backed by a <strong>.NET REST API</strong> and <strong>Azure SQL</strong>. Covers inventory, order processing, analytics, and multi-device support.',
      "This project also served as Jan's <strong>Master's Thesis</strong> at Brno University of Technology.",
    ],
    links: [
      { label: 'Website',          href: 'https://cloudcash.cz',  iconClass: 'fas fa-external-link-alt', variant: 'primary' },
      { label: "Master's Thesis",  href: '/docs/MT-JR.pdf',       iconClass: 'fas fa-file-pdf',          variant: 'outline-light' },
    ],
  },
  {
    id: 2,
    title: 'Para Bellum Lounge',
    image: '/img/portfolio/ParaBellum.png',
    tags: ['Website', 'HTML/CSS/JS'],
    description: [
      'Website for <strong>Para Bellum Lounge</strong>, a shisha bar in Brno co-founded by Jan Rajnoha in 2021.',
      "Built with pure <strong>HTML, CSS and JavaScript</strong> — clean, responsive, showcasing the bar's menu, gallery, and contact details.",
    ],
    links: [
      { label: 'Website', href: 'https://parabellumlounge.cz/', iconClass: 'fas fa-external-link-alt', variant: 'primary' },
    ],
  },
  {
    id: 3,
    title: 'Čarokavárna',
    image: '/img/portfolio/Carokavarna.png',
    tags: ['Website', 'HTML/CSS/JS'],
    description: [
      '<strong>Čarokavárna</strong> is a magical café in Brno, and its atmosphere is what brings guests in. The café needed a web presence that carries that atmosphere online, so visitors get a taste of the magic before they ever walk through the door.',
      'Built with pure <strong>HTML, CSS and JavaScript</strong>. Photo galleries move on by themselves or with a tap, each photo burning away to reveal the next. Many parts of the page respond to a click with a small animation, and content rises out of drifting mist as you scroll, so browsing the site feels a little like magic. Available in <strong>Czech and English</strong>.',
    ],
    links: [
      { label: 'Website', href: 'https://carokavarna.com/', iconClass: 'fas fa-external-link-alt', variant: 'primary' },
    ],
  },
  {
    // Work in progress: kept here but not shown until the new site goes live (remove `hidden` to publish)
    id: 4,
    hidden: true,
    title: 'Chata Zlatěnka',
    image: '/img/portfolio/Zlatenka.png',
    tags: ['Website', 'HTML/CSS/JS'],
    description: [
      '<strong>Chata Zlatěnka</strong> is a holiday cottage near Dolní Morava in the Jeseníky Mountains. Its owners needed a modern website that shows the cottage and its surroundings at their best and makes it easy for guests to book a stay directly.',
      'Built with pure <strong>HTML, CSS and JavaScript</strong>. Guests can look around the cottage in a photo gallery, check availability and send a booking request straight from the page; the form is delivered to the owners via <strong>Web3Forms</strong>, with no backend to run. Available in <strong>Czech, Polish, English and Slovak</strong>.',
      'Availability is connected to <strong>e-chalupy.cz</strong>, but shown in custom-styled components that match the design of the site. The website stays fully compatible with the portal, and the owners manage all reservations in one place.',
    ],
    links: [
      { label: 'Website', href: 'https://janrajnoha.cz/zlatenka-v1/', iconClass: 'fas fa-external-link-alt', variant: 'primary' },
    ],
  },
  {
    id: 5,
    title: 'ISUF',
    image: '/img/portfolio/ISUF.png',
    tags: ['Framework', 'UWP', 'Bachelor Thesis'],
    description: [
      "<strong>Information System Unification Framework</strong> — a UWP framework for building information system applications on Windows, developed as Jan's <strong>Bachelor's Thesis</strong>.",
      'The framework unifies common UI patterns for information systems: data management, navigation, and local storage. It grew from the architecture of The Daily Notes and generalises it into a reusable foundation.',
    ],
    links: [
      { label: 'GitHub',             href: 'https://github.com/JanRajnoha/ISUF', iconClass: 'fab fa-github',   variant: 'outline-light' },
      { label: "Bachelor's Thesis",  href: '/docs/BT-JR.pdf',                    iconClass: 'fas fa-file-pdf', variant: 'outline-light' },
    ],
  },
  {
    id: 6,
    title: 'The Daily Notes',
    image: '/img/portfolio/TDN_Logo.png',
    tags: ['Organizer App', 'UWP', 'Windows'],
    description: [
      'A modern <strong>Windows 10 / Mobile organizer app</strong> for activities, to-dos, notes, and personal productivity.',
      'Built on <strong>UWP</strong> with XML local storage, a beta distribution pipeline, and a modular plugin architecture. Originally targeting Windows Mobile, it evolved to leverage the Fluent Design System on desktop.',
      'The architectural patterns from TDN were later abstracted into the ISUF framework.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/JanRajnoha/TheDailyNotes', iconClass: 'fab fa-github', variant: 'outline-light' },
    ],
  },
  {
    id: 7,
    title: 'Chatter',
    image: '/img/portfolio/Chatter.png',
    thumbnail: '/img/portfolio/Chatter_Logo.png',
    tags: ['Chat App', 'WPF', 'Azure SQL'],
    description: [
      '<strong>School project.</strong> A team communication app with organisation / group support, admin and user roles, and a clean interface inspired by Microsoft Teams.',
      'Built on <strong>WPF</strong> for Windows, with <strong>Azure SQL Server</strong> as the database backend.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/JanRajnoha/Chatter', iconClass: 'fab fa-github', variant: 'outline-light' },
    ],
  },
  {
    id: 8,
    title: 'IVS Calculator',
    image: '/img/portfolio/IVSCalc.png',
    tags: ['Calculator', 'UWP', 'CI/CD'],
    description: [
      '<strong>School project</strong> focused on teamwork — version control, build pipelines, continuous integration, MS Teams notifications, and Kanban-style project management.',
      'The <strong>UWP</strong> calculator is split into app + library modules, with an update system and built-in help.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/JanRajnoha/IVSCalc', iconClass: 'fab fa-github', variant: 'outline-light' },
    ],
  },
];
