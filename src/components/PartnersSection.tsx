import { useTranslation } from 'react-i18next';

const partners = [
  'Chevron', 'TechnipFMC', 'Schlumberger', 'Siemens Energy',
  'Banco Mundial', 'Unicef', 'União Europeia', 'InterContinental',
  'Dietsmann', 'KT Kinetics', 'Omatapalo', 'Médicos Sem Fronteiras',
];

const PartnersSection = () => {
  const { t } = useTranslation();

  return (
    <section className="px-5 md:px-11 py-10 md:py-14 bg-card border-t border-border/28">
      <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-3.5">
        {t('partners.title')}
      </p>
      <div className="flex flex-wrap gap-2 md:gap-3 mt-5">
        {partners.map((name) => (
          <span
            key={name}
            className="px-3 md:px-4 py-[6px] md:py-[7px] border border-border/28 rounded-sm text-[9px] md:text-[10px] font-bold text-muted-foreground tracking-[1px] bg-cream-warm"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
};

export default PartnersSection;