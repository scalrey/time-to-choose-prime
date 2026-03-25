import { useTranslation } from 'react-i18next';

const FeaturedSection = () => {
  const { t } = useTranslation();
  const features = t('featured.safari_features', { returnObjects: true }) as string[];

  return (
    <section className="px-5 md:px-11 pb-12 md:pb-20 bg-background">
      <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-3.5">
        {t('featured.label')}
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-px bg-border/50">
        {/* Main featured */}
        <div className="bg-card p-6 md:p-11">
          <div className="text-[8px] font-bold tracking-wide-luxury uppercase text-primary-foreground bg-primary px-2.5 py-1 rounded-sm inline-block mb-5 md:mb-[22px]">
            {t('featured.tag')}
          </div>
          <h3 className="font-serif text-[24px] md:text-[30px] font-normal text-foreground mb-2.5 leading-[1.2]">
            {t('featured.safari_title')}
          </h3>
          <p className="text-[11px] font-light text-muted-foreground leading-[1.8] mb-5 md:mb-6 max-w-[380px]">
            {t('featured.safari_desc')}
          </p>
          <div className="flex flex-col gap-[7px] mb-6 md:mb-7">
            {features.map((feat, i) => (
              <div key={i} className="flex items-center gap-[9px] text-[11px] text-foreground/80">
                <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                {feat}
              </div>
            ))}
          </div>
          <button className="px-6 md:px-[30px] py-3 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm">
            {t('featured.book_experience')}
          </button>
        </div>

        {/* Side cards */}
        <div className="flex flex-col gap-px">
          <div className="bg-cream-dark p-5 md:p-7 flex-1 flex flex-col justify-between">
            <div>
              <div className="text-[8px] font-bold tracking-wide-luxury uppercase text-primary mb-2.5">
                Transfer Premium
              </div>
              <div className="font-serif text-lg md:text-xl font-normal text-foreground leading-[1.2] mb-[7px]">
                {t('featured.transfer_title')}
              </div>
              <div className="text-[10px] font-light text-muted-foreground leading-[1.7] mb-3.5">
                {t('featured.transfer_desc')}
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div className="font-serif text-lg md:text-[22px] text-gold-light font-light">
                {t('featured.on_request')} <span className="text-[9px] font-sans text-muted-foreground">{t('featured.per_trip')}</span>
              </div>
              <button className="px-3.5 py-[7px] bg-transparent text-gold-light border border-border/28 text-[8px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm">
                {t('nav.book')}
              </button>
            </div>
          </div>
          <div className="bg-cream-dark p-5 md:p-7 flex-1 flex flex-col justify-between">
            <div>
              <div className="text-[8px] font-bold tracking-wide-luxury uppercase text-primary mb-2.5">
                Resort Exclusivo
              </div>
              <div className="font-serif text-lg md:text-xl font-normal text-foreground leading-[1.2] mb-[7px]">
                {t('featured.resort_title')}
              </div>
              <div className="text-[10px] font-light text-muted-foreground leading-[1.7] mb-3.5">
                {t('featured.resort_desc')}
              </div>
            </div>
            <div className="flex justify-between items-end">
              <div className="font-serif text-lg md:text-[22px] text-gold-light font-light">
                {t('featured.on_request')} <span className="text-[9px] font-sans text-muted-foreground">{t('featured.per_night')}</span>
              </div>
              <button className="px-3.5 py-[7px] bg-transparent text-gold-light border border-border/28 text-[8px] font-bold tracking-[2px] uppercase cursor-pointer rounded-sm">
                {t('nav.book')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;