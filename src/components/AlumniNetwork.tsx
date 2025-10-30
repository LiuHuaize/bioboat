import { useLanguage } from '../LanguageContext';

export function AlumniNetwork() {
  const { t } = useLanguage();

  const allLogos = [
    { name: 'Harvard University', url: '/image copy copy copy copy copy copy.png', maxHeight: 'max-h-20' },
    { name: 'Stanford University', url: 'https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png', maxHeight: 'max-h-20' },
    { name: 'MIT', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/MIT_logo.svg/150px-MIT_logo.svg.png', maxHeight: 'max-h-12' },
    { name: 'UC Berkeley', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Seal_of_University_of_California%2C_Berkeley.svg/150px-Seal_of_University_of_California%2C_Berkeley.svg.png', maxHeight: 'max-h-20' },
    { name: 'Yale University', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Yale_University_Shield_1.svg/150px-Yale_University_Shield_1.svg.png', maxHeight: 'max-h-20' },
    { name: 'University of Pennsylvania', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/UPenn_shield_with_banner.svg/150px-UPenn_shield_with_banner.svg.png', maxHeight: 'max-h-20' },
    { name: 'Cornell University', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Cornell_University_seal.svg/150px-Cornell_University_seal.svg.png', maxHeight: 'max-h-20' },
    { name: 'Oxford University', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/150px-Oxford-University-Circlet.svg.png', maxHeight: 'max-h-20' },
    { name: 'Caltech', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/a/a4/Seal_of_the_California_Institute_of_Technology.svg/150px-Seal_of_the_California_Institute_of_Technology.svg.png', maxHeight: 'max-h-20' },
    { name: 'National University of Singapore', url: 'https://upload.wikimedia.org/wikipedia/en/thumb/b/b9/NUS_coat_of_arms.svg/150px-NUS_coat_of_arms.svg.png', maxHeight: 'max-h-20' },
    { name: 'University of Cambridge', url: '/image copy copy copy copy copy copy copy copy.png', maxHeight: 'max-h-20' },
    { name: 'Imperial College London', url: '/image copy copy copy copy copy copy copy copy copy.png', maxHeight: 'max-h-20' },
    { name: 'University of Hong Kong', url: '/image copy copy copy copy copy copy copy copy copy copy.png', maxHeight: 'max-h-20' },
    { name: 'Medical Research Council', url: '/image copy copy copy copy copy copy copy copy copy copy copy.png', maxHeight: 'max-h-16' },
    { name: 'Broad Institute', url: '/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png', maxHeight: 'max-h-16' },
    { name: 'Lawrence Berkeley National Laboratory', url: '/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png', maxHeight: 'max-h-24' },
  ];

  return (
    <section id="alumni" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t.alumni.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.alumni.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center justify-items-center">
          {allLogos.map((logo, index) => (
            <div
              key={index}
              className="group flex items-center justify-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 w-full h-32"
            >
              <img
                src={logo.url}
                alt={logo.name}
                className={`${logo.maxHeight} max-w-full object-contain transition-all duration-300`}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    const text = document.createElement('span');
                    text.textContent = logo.name;
                    text.className = 'text-gray-600 font-medium text-center text-sm';
                    parent.appendChild(text);
                  }
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
