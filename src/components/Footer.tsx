import { Anchor } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Anchor className="w-8 h-8 text-cyan-400" />
              <span className="text-2xl font-bold">BioBoat</span>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-cyan-400">{t.footer.about}</h3>
            <p className="text-gray-400 leading-relaxed">
              {t.footer.aboutText}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-cyan-400">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('alumni')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {t.nav.alumni}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-cyan-400">{t.footer.contact}</h3>
            <div className="space-y-3 text-gray-400">
              <p>Email: alan@bioboatglobal.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} BioBoat. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
