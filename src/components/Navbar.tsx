import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '@/stores/useAppStore';
import { Menu, X } from 'lucide-react';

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
  const [mobileOpen, setMobileOpen] = useState(false);

  const switchLang = (lang: 'pt' | 'en') => {
    setLocale(lang);
    i18n.changeLanguage(lang);
  };

  const handleNav = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="flex justify-between items-center px-5 md:px-11 py-3.5 md:py-[18px] bg-card border-b border-border/28 relative">
        {/* Logo */}
        <div className="cursor-pointer" onClick={() => handleNav('/')}>
          <div className="font-serif text-base md:text-xl font-semibold text-primary tracking-[3px] uppercase">
            Time to Choose
          </div>
          <div className="text-[7px] md:text-[8px] font-bold tracking-[4px] md:tracking-[6px] uppercase text-gold-light">
            Prime &nbsp;·&nbsp; Lifestyle & Travel
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden lg:flex gap-7">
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

        {/* Desktop right */}
        <div className="hidden lg:flex gap-2.5 items-center">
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
            onClick={() => navigate('/login')}
            className="px-5 py-2 bg-transparent border border-border/28 text-[9px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm text-foreground/90 hover:text-primary transition-colors"
          >
            {t('nav.login')}
          </button>
          <button
            onClick={() => navigate('/booking')}
            className="px-5 py-2 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm"
          >
            {t('nav.book')}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden bg-transparent border-none cursor-pointer text-foreground p-1"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-b border-border/28 px-5 py-4 flex flex-col gap-3 animate-fade-in">
          {navItems.map(({ key, path }) => (
            <button
              key={key}
              onClick={() => handleNav(path)}
              className={`text-left text-xs font-bold tracking-[2px] uppercase bg-transparent border-none cursor-pointer py-2 border-b border-border/10 ${
                location.pathname === path ? 'text-primary' : 'text-foreground/80'
              }`}
            >
              {t(`nav.${key}`)}
            </button>
          ))}
          <div className="flex items-center gap-3 pt-2">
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
              onClick={() => handleNav('/login')}
              className="px-5 py-2 bg-transparent border border-border/28 text-[9px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm text-foreground/90 hover:text-primary transition-colors"
            >
              {t('nav.login')}
            </button>
            <button
              onClick={() => handleNav('/booking')}
              className="px-5 py-2 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm"
            >
              {t('nav.book')}
            </button>
          </div>
        </div>
      )}

      <div className="gold-line" />
    </>
  );
};

export default Navbar;