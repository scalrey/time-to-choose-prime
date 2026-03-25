import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '@/stores/useAppStore';

const navItems = [
  { key: 'services', path: '/services' },
  { key: 'transfers', path: '/transfers' },
  { key: 'tourism', path: '/tourism' },
  { key: 'safaris', path: '/safaris' },
  { key: 'resorts', path: '/resorts' },
  { key: 'contact', path: '/contact' },
];

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { locale, setLocale } = useAppStore();
  const navigate = useNavigate();
  const location = useLocation();

  const switchLang = (lang: 'pt' | 'en') => {
    setLocale(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <>
      <nav className="flex justify-between items-center px-11 py-[18px] bg-card border-b border-border/28">
        <div className="cursor-pointer" onClick={() => navigate('/')}>
          <div className="font-serif text-xl font-semibold text-primary tracking-[3px] uppercase">
            Time to Choose
          </div>
          <div className="text-[8px] font-bold tracking-[6px] uppercase text-gold-light">
            Prime &nbsp;·&nbsp; Lifestyle & Travel
          </div>
        </div>
        <div className="flex gap-7">
          {navItems.map(({ key, path }) => (
            <button
              key={key}
              onClick={() => navigate(path)}
              className={`text-[10pt] font-bold tracking-[2px] uppercase transition-colors bg-transparent border-none cursor-pointer p-0 ${
                location.pathname === path ? 'text-primary' : 'text-foreground/80 hover:text-primary'
              }`}
            >
              {t(`nav.${key}`)}
            </button>
          ))}
        </div>
        <div className="flex gap-2.5 items-center">
          <div className="flex border border-border/28 rounded-sm overflow-hidden">
            <span
              onClick={() => switchLang('pt')}
              className={`px-2.5 py-[5px] text-[9px] font-bold tracking-[1.5px] cursor-pointer transition-colors ${
                locale === 'pt' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              PT
            </span>
            <span
              onClick={() => switchLang('en')}
              className={`px-2.5 py-[5px] text-[9px] font-bold tracking-[1.5px] cursor-pointer transition-colors ${
                locale === 'en' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              EN
            </span>
          </div>
          <button
            onClick={() => navigate('/booking')}
            className="px-5 py-2 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm"
          >
            {t('nav.book')}
          </button>
        </div>
      </nav>
      <div className="gold-line" />
    </>
  );
};

export default Navbar;