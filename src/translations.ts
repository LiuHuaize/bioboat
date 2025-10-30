export const translations = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      alumni: 'Alumni Network',
      contact: 'Contact',
    },
    hero: {
      title: 'BioBoat',
      subtitle: 'Navigating Your Future in Life Sciences',
      description: 'Headquartered at Harvard Medical School, we are one of the most influential Chinese student communities dedicated to the life sciences. Our network brings together students and scholars from leading universities worldwide and collaborates with over 300 organizations, including biotech companies, global pharmaceutical firms, private equity and venture capital institutions, investment banks, and consulting firms. We connect academia, capital, and industry to advance life science education and career development.',
      cta: 'Get Started',
      learnMore: 'Learn More',
    },
    services: {
      title: 'Our Services',
      subtitle: 'Professional coaching for your academic and career success',
      studyAbroad: {
        title: 'Study Abroad Application Coaching',
        description: 'Comprehensive guidance for graduate school applications in life sciences',
        features: [
          'Personalized application strategy development',
          'PhD, Master\'s, and MD program guidance',
          'Research experience optimization',
          'Statement of Purpose and essay refinement',
          'Interview preparation and mock sessions',
          'Program selection and fit analysis',
          'Application timeline management',
          'Recommendation letter strategy',
        ],
      },
      career: {
        title: 'Career Development Coaching',
        description: 'Strategic career planning and job search support for life science professionals',
        features: [
          'Industry transition guidance (Academia to Industry)',
          'Resume and CV optimization for biotech/pharma',
          'LinkedIn profile development',
          'Job search strategy and networking',
          'Interview coaching for biotech positions',
          'Salary negotiation support',
          'Career path planning in life sciences',
          'Connections to 300+ industry partners',
        ],
      },
    },
    alumni: {
      title: 'Alumni Network',
      subtitle: 'Our students have been accepted to world-leading institutions',
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Ready to start your journey? Contact us today',
      name: 'Your Name',
      email: 'Your Email',
      message: 'Your Message',
      send: 'Send Message',
    },
    footer: {
      about: 'About BioBoat',
      aboutText: 'BioBoat is devoted to study abroad application coaching and career development coaching in the life sciences field, connecting students with top institutions and industry opportunities worldwide.',
      quickLinks: 'Quick Links',
      contact: 'Contact',
      rights: 'All rights reserved.',
    },
  },
};

export type Language = 'en';
export type TranslationKey = typeof translations.en;
