import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/stores/useAppStore';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { locale, setLocale } = useAppStore();

  const switchLang = (lang: 'pt' | 'en') => {
    setLocale(lang);
    i18n.changeLanguage(lang);
  };

  return (
    <>
      <nav className="flex justify-between items-center px-11 py-[18px] bg-card border-b border-border/28">
        <div>
          <div className="font-serif text-xl font-semibold text-primary tracking-[3px] uppercase">
            Time to Choose
          </div>
          <div className="text-[8px] font-bold tracking-[6px] uppercase text-gold-light">
            Prime &nbsp;·&nbsp; Lifestyle & Travel
          </div>
        </div>
        <div className="flex gap-7">
          {['services', 'transfers', 'tourism', 'safaris', 'resorts', 'contact'].map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-[10pt] font-bold tracking-[2px] uppercase text-foreground/80 hover:text-primary transition-colors no-underline"
            >
              {t(`nav.${key}`)}
            </a>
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
          <a
            href="/booking"
            className="px-5 py-2 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm no-underline"
          >
            {t('nav.book')}
          </a>
        </div>
      </nav>
      <div className="gold-line" />
    </>
  );
};

export default Navbar;
