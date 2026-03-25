import { useTranslation } from 'react-i18next';
import { Car, Compass, Mountain, Heart, Briefcase } from 'lucide-react';

const icons = [Car, Compass, Mountain, Heart, Briefcase];
const keys = ['transfer', 'safari', 'offroad', 'resort', 'corporate'] as const;

const ServicesSection = () => {
  const { t } = useTranslation();

  return (
    <section id="services" className="px-5 md:px-11 py-12 md:py-20 bg-background">
      <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-3.5">
        {t('services.label')}
      </p>
      <h2 className="font-serif text-[30px] md:text-[44px] font-light text-foreground mb-8 md:mb-11 leading-[1.15]">
        {t('services.title')}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-border/50">
        {keys.map((key, i) => {
          const Icon = icons[i];
          return (
            <div
              key={key}
              className="bg-card px-5 py-6 md:py-[30px] flex flex-col gap-2.5 cursor-pointer hover:bg-cream-dark transition-colors"
            >
              <div className="w-[38px] h-[38px] border border-border/28 rounded-sm flex items-center justify-center mb-1.5 bg-gold-pale">
                <Icon size={16} className="text-primary" strokeWidth={1.5} />
              </div>
              <div className="text-[10px] font-bold tracking-[2px] uppercase text-gold-light">
                {t(`services.${key}.name`)}
              </div>
              <div className="text-[11px] font-light text-muted-foreground leading-[1.7]">
                {t(`services.${key}.desc`)}
              </div>
              <div className="text-[9px] font-bold tracking-[2px] uppercase text-primary mt-auto">
                {t('services.more')}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;