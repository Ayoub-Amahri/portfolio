// Contact information and portfolio content.
export const contact = {
  email: 'ayoubamahri2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ayoub-amahri-6163a035a/',
  github: 'https://github.com/Ayoub-Amahri' // GitHub profile
}

export const skills = [
  { fr: 'Front-end', en: 'Front-end', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { fr: 'Back-end & données', en: 'Back-end & data', items: ['PHP', 'Laravel', 'SQL', 'MySQL'] },
  { fr: 'Outils & méthodes', en: 'Tools & methods', items: ['Git', 'GitHub', 'Agile'] }
]

export const projects = [
  {
    id: 'amahri-parfums',
    enabled: true,
    title: {
      FR: 'Amahri Parfums V4 — E-commerce Full Stack',
      EN: 'Amahri Parfums V4 — Full Stack E-commerce'
    },
    description: {
      FR: 'Application e-commerce de parfums développée avec React et Laravel 12, intégrant un catalogue dynamique, un panier, un système de commandes, la gestion des stocks et un tableau de bord administrateur sécurisé. API REST et base de données MySQL. Déployée sur Netlify et Railway.',
      EN: 'Full Stack perfume e-commerce application built with React and Laravel 12, featuring a dynamic catalogue, shopping cart, order management, inventory management and a secure admin dashboard. REST API and MySQL database. Deployed on Netlify and Railway.'
    },
    stack: [
      'React',
      'Vite',
      'PHP',
      'Laravel 12',
      'MySQL',
      'REST API',
      'Netlify',
      'Railway'
    ],
    image: 'amahri-parfums.webp',
    github: 'https://github.com/Ayoub-Amahri/amahri-parfums-v4',
    demo: 'https://amahri-parfums.netlify.app/'
  }
]
