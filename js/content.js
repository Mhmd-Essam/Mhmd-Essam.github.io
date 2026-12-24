// All the text on the page lives here. Edit this file, save, and refresh.
// Keep the quotes and commas as they are.
const content = {
  name: 'Mohamed Essam',
  role: 'Odoo Developer',
  intro: 'I’m an Odoo developer based in Cairo. I develop and customize Odoo modules with Python, and I have a background in backend development with Node.js.',
  email: 'mohamedessam3320@gmail.com',
  links: {
    github: 'https://github.com/Mhmd-Essam',
    linkedin: 'https://www.linkedin.com/in/mohamed-esam-2b2a172a4',
  },

  about: 'I’m a Computer Science graduate who enjoys turning business requirements into working software. I currently work on a pharmaceutical content management system built with Odoo, and I’ve also built REST APIs with Node.js, Express and MongoDB.',
  facts: [
    ['Location', 'Cairo, Egypt'],
    ['Education', 'B.Sc. Computer Science'],
    ['Languages', 'Arabic, English (B2)'],
  ],

  // To add a project, copy one block from { to }, and paste it below the last one.
  // visual is optional: 'map', 'terminal', or remove the line.
  projects: [
    {
      title: 'Real estate platform',
      description: 'A backend for a real estate platform with property listings, map integration and real-time chat. Users can sign in with Google, verify their email and reset their password.',
      tools: 'Node.js, Express, MongoDB, WebSocket, Google Maps API',
      link: 'https://github.com/Mhmd-Essam/real-estate-platform',
      visual: 'map',
    },
    {
      title: 'E-commerce API',
      description: 'A REST API for an online store, covering user authentication, the product catalog, the shopping cart and order processing, secured with JWT and bcrypt.',
      tools: 'Node.js, Express, MongoDB, Mongoose',
      link: 'https://github.com/Mhmd-Essam/E-Shop',
      visual: 'terminal',
    },
  ],

  // Newest first
  timeline: [
    {
      date: 'Feb 2026 – Present',
      title: 'Odoo Developer',
      text: 'PharMed Solutions & Consultancy, part-time. I develop and customize Odoo 17 modules in Python as part of a development team.',
    },
    {
      date: 'Oct 2025 – May 2026',
      title: 'IT Specialist',
      text: 'Misr for Central Clearing, Depository and Registry (MCDR). I provided technical support for digital signature systems, resolved incidents and monitored systems.',
    },
    {
      date: '2020 – 2024',
      title: 'B.Sc. in Computer Science',
      text: 'October 6 University. My graduation project received an A+.',
    },
  ],

  skills: [
    ['Odoo', 'Python, Odoo ORM, XML views, QWeb, OWL, access rights and record rules'],
    ['Frontend', 'HTML, CSS, JavaScript'],
    ['Backend', 'Node.js, Express.js, REST APIs, JWT, OOP, data structures and algorithms'],
    ['Databases', 'PostgreSQL, MySQL, MongoDB'],
    ['Tools', 'Git, GitHub, Docker, Postman, Linux, VMware, SSH'],
  ],

  contact: 'I’m open to Odoo development opportunities. Feel free to email me or connect on LinkedIn.',
};
