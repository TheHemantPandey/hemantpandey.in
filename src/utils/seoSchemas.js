export const SITE_URL = 'https://hemantpandey.in';

export const personSchema = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Hemant Pandey',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/project/portfolio-hemantpandey.png`,
  jobTitle: 'Full Stack Developer',
  description:
    'Hemant Pandey is a Full Stack Developer specializing in React, Next.js, Node.js, and the MERN stack. He builds modern web applications, mobile apps, and production-ready digital products.',
  knowsAbout: [
    'Full Stack Development',
    'React.js',
    'Next.js',
    'Node.js',
    'JavaScript',
    'TypeScript',
    'PostgreSQL',
    'MongoDB',
    'Web Development',
    'Software Development',
    'Mobile Application Development',
    'MERN Stack',
  ],
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'J.C. Bose University of Science and Technology, YMCA',
  },
  sameAs: [
    'https://github.com/TheHemantPandey',
    'https://www.linkedin.com/in/hemant-pandey-ase/',
    'https://x.com/TheHemantPandey',
  ],
};
