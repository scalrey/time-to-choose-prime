import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="px-11 py-[22px] bg-cream-dark border-t-[1.5px] border-primary/35 flex justify-between items-center">
      <div>
        <div className="font-serif text-sm font-semibold text-primary tracking-[3px] uppercase">
          Time to Choose
        </div>
        <div className="text-[8px] font-bold tracking-[6px] uppercase text-gold-light">
          Prime · Luanda, Angola
        </div>
      </div>
      <p className="text-[9px] text-muted-foreground tracking-[1px]">
        {t('footer.address')}
      </p>
      <div className="flex gap-[22px]">
        <a href="tel:+244931174092" className="text-[9px] text-primary no-underline tracking-[1px] font-bold">
          +244 931 174 092
        </a>
        <a href="mailto:comercial@timetochoose.co.ao" className="text-[9px] text-primary no-underline tracking-[1px] font-bold">
          comercial@timetochoose.co.ao
        </a>
        <a href="https://www.timetochoose.co.ao" target="_blank" rel="noreferrer" className="text-[9px] text-primary no-underline tracking-[1px] font-bold">
          www.timetochoose.co.ao
        </a>
      </div>
    </footer>
  );
};

export default Footer;
