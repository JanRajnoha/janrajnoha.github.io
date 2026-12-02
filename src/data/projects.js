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
    id: 12,
    title: 'ADO PR Enhancer',
    image: '/img/portfolio/AdoPrEnhancer.jpg',
    tags: ['Browser Extension', 'Azure DevOps', 'JavaScript'],
    description: [
      '<strong>ADO PR Enhancer</strong> is a browser extension that makes pull request reviews and sprint planning in <strong>Azure DevOps</strong> easier. It gives developers a clearer view of code changes and review progress, gathers their pull requests into one dashboard and helps teams carry unfinished work into the next sprint.',
      'Built with <strong>JavaScript, HTML and CSS</strong> for <strong>Microsoft Edge</strong> and <strong>Chrome</strong>. It adds change statistics, personal review tracking, notifications and configurable settings directly to Azure DevOps, supports multiple languages and keeps its settings and review data in local browser storage.',
      'It talks to the <strong>Azure DevOps REST APIs</strong> using the existing browser session, so there is no backend to run and no personal access token to set up. Sprint changes are only made when the user explicitly runs them.',
    ],
    links: [
      { label: 'Edge Add-ons', href: 'https://microsoftedge.microsoft.com/addons/detail/ado-pr-enhancer/ojhmfhhkbddfdiajnjcpecbpbinaghip', iconClass: 'fab fa-edge', variant: 'primary' },
    ],
  },
  {
    id: 9,
    // Work in progress: hidden until the app is ready (remove `hidden` to publish)
    hidden: true,
    title: 'Whinote',
    image: '/img/portfolio/Whinote.jpg',
    tags: ['Notes & Whiteboard', 'WinUI 3', 'Android'],
    description: [
      '<strong>Whinote</strong> is an offline-first digital notebook and whiteboard for people who switch between handwriting, typing and sketching. Meeting notes, diagrams and reference images live together on one canvas, and the editor works fully offline.',
      'Built in <strong>C# and .NET</strong> with a <strong>WinUI 3</strong> app for Windows and a native <strong>Android</strong> client. Both share one document and editing engine for pressure-sensitive ink, rich text, editable diagrams and PDF export. The project also includes a <strong>React</strong> website and an <strong>ASP.NET Core API</strong>.',
      'Notebooks can be synced and backed up to <strong>Google Drive, OneDrive, S3-compatible storage or Azure Blob Storage</strong>. A Premium plan adds cross-device sync and real-time collaboration through a managed cloud service using <strong>Microsoft Entra External ID</strong>, <strong>Azure SQL</strong> and private Azure Blob Storage.',
    ],
    links: [],
  },
  {
    id: 10,
    // Work in progress: hidden until the app is ready (remove `hidden` to publish)
    hidden: true,
    title: 'Glimlane',
    image: '/img/portfolio/Glimlane.jpg',
    tags: ['Dashboard', 'WinUI 3', '.NET'],
    description: [
      '<strong>Glimlane</strong> is a personal information dashboard that brings what you need during the day into one place. A customizable dashboard and independent desktop widgets keep weather, schedule, tasks, notes and more in view without interrupting work.',
      'Built with <strong>C#, .NET and the Windows App SDK</strong> as a native <strong>WinUI 3</strong> app, with a modular architecture for adding new tiles and services. The dashboard and widgets share a local workspace, and the app is packaged for the <strong>Microsoft Store</strong>.',
      'It connects to <strong>Open-Meteo</strong> for weather, <strong>Microsoft Graph</strong> for Outlook calendar and mail, <strong>Spotify</strong> for media, and <strong>Tiingo</strong> or <strong>Financial Modeling Prep</strong> for stock data. A commute view uses <strong>Azure Maps</strong> through a separate <strong>ASP.NET Core API</strong>.',
    ],
    links: [],
  },
  {
    id: 11,
    // Work in progress: hidden until the app is ready (remove `hidden` to publish)
    hidden: true,
    title: 'Control',
    image: '/img/portfolio/Control.jpg',
    tags: ['Admin Tool', 'WinUI 3', 'ASP.NET Core'],
    description: [
      '<strong>Control</strong> is a central management app for a growing family of software products, currently Whinote and Glimlane. Customers, subscriptions, prices, promotional access and service status are managed in one place, while each product stays responsible for its own data.',
      'Built with <strong>C# and .NET</strong>: a <strong>WinUI 3</strong> desktop app on the Windows App SDK, a standalone <strong>ASP.NET Core REST API</strong> and a <strong>SQL Server</strong> database via <strong>Entity Framework Core</strong>. Its modular architecture gives each product its own permissions and secure API access.',
      "Administrators sign in with <strong>Microsoft Entra</strong>, and <strong>Azure DevOps</strong> integration shows each product's repositories, work items and pipelines. Shared customer identity, billing and payments across products are next on the roadmap.",
    ],
    links: [],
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
