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
    id: 'amahri-parfums', enabled: true,
    title: { FR: 'Amahri Parfums — Site e-commerce', EN: 'Amahri Parfums — E-commerce website' },
    description: {
      FR: 'Conception et développement d’un site e-commerce de parfums avec React et Vite : catalogue, recherche de fragrances, favoris, panier et commande via WhatsApp. Site déployé sur Netlify.',
      EN: 'Design and development of a perfume e-commerce website with React and Vite: product catalogue, fragrance search, favourites, shopping cart and ordering via WhatsApp. Deployed on Netlify.'
    },
    stack: ['React', 'Vite', 'JavaScript', 'HTML5', 'CSS3', 'Netlify'],
    image: 'amahri-parfums.webp',
    github: 'https://github.com/Ayoub-Amahri/amahri-parfums',
    demo: 'https://amahri-parfums.netlify.app/'
  }
]
