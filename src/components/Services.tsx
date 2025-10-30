import { GraduationCap, Briefcase, CheckCircle } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t.services.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-8 text-white">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold">{t.services.studyAbroad.title}</h3>
              </div>
              <p className="text-blue-50 leading-relaxed">
                {t.services.studyAbroad.description}
              </p>
            </div>

            <div className="p-8">
              <ul className="space-y-4">
                {t.services.studyAbroad.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3 group/item">
                    <CheckCircle className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                    <span className="text-gray-700 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-cyan-200">
            <div className="bg-gradient-to-br from-cyan-500 to-blue-500 p-8 text-white">
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Briefcase className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold">{t.services.career.title}</h3>
              </div>
              <p className="text-blue-50 leading-relaxed">
                {t.services.career.description}
              </p>
            </div>

            <div className="p-8">
              <ul className="space-y-4">
                {t.services.career.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3 group/item">
                    <CheckCircle className="w-6 h-6 text-cyan-500 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                    <span className="text-gray-700 leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
