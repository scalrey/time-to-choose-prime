import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const stats = [
    { num: '15+', label: t('highlights.years_market') },
    { num: '30+', label: t('highlights.professionals') },
    { num: '100%', label: t('highlights.accredited') },
    { num: '24h', label: t('highlights.support') },
  ];

  return (
    <section className="min-h-[60vh] lg:min-h-[86vh] bg-cream-dark flex flex-col lg:flex-row items-stretch">
      <div className="flex-1 px-5 md:px-11 py-12 lg:py-20 flex flex-col justify-center">
        <div className="text-[9px] md:text-[10px] font-bold tracking-luxury uppercase text-primary border border-border/28 px-3 py-[5px] rounded-sm inline-block mb-5 self-start">
          {t('hero.badge')}
        </div>
        <h1 className="font-serif text-[36px] md:text-[50px] lg:text-[64px] font-light leading-[1.05] text-foreground mb-3.5">
          {t('hero.title1')}<br />
          {t('hero.title2')} <em className="text-primary not-italic">{t('hero.title3')}</em><br />
          {t('hero.title4')}
        </h1>
        <p className="text-xs md:text-sm font-light text-foreground mb-8 lg:mb-[38px] max-w-[400px] leading-[1.9] tracking-[0.3px]">
          {t('hero.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 md:px-[30px] py-3 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm"
          >
            {t('hero.cta_explore')}
          </button>
          <button
            onClick={() => navigate('/booking')}
            className="px-5 md:px-[26px] py-3 bg-transparent text-gold-light border border-border/28 text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm hover:bg-primary/5 transition-colors"
          >
            {t('hero.cta_transfers')}
          </button>
        </div>
      </div>
      {/* Stats sidebar */}
      <div className="w-full lg:w-[32%] bg-card border-t lg:border-t-0 lg:border-l border-border/28 px-5 md:px-9 py-8 lg:py-[60px] grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-[22px] lg:flex lg:flex-col lg:justify-center">
        <p className="text-[8px] tracking-wide-luxury uppercase text-muted-foreground font-bold col-span-2 lg:col-span-1">
          {t('highlights.title')}
        </p>
        {stats.map((stat, i) => (
          <div key={i} className="border-t border-border/28 pt-3 lg:pt-[18px]">
            <div className="font-serif text-[28px] lg:text-[40px] font-semibold text-primary leading-none">
              {stat.num}
            </div>
            <div className="text-[8px] lg:text-[9px] font-bold tracking-[2px] uppercase text-muted-foreground mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;