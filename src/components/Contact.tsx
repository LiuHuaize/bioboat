import { Mail } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {t.contact.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
            <div className="flex items-center justify-center space-x-4 p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
              <Mail className="w-8 h-8 text-blue-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Email</p>
                <a href="mailto:alan@bioboatglobal.com" className="text-xl font-medium text-blue-600 hover:text-blue-700 transition-colors">
                  alan@bioboatglobal.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
