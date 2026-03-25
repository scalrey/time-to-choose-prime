import { useTranslation } from 'react-i18next';

const TrustBar = () => {
  const { t } = useTranslation();
  const items = [
    { num: '30+', label: t('trust.exp_intl') },
    { num: '15+', label: t('trust.exp_angola') },
    { num: '100%', label: t('trust.accredited') },
    { num: '24h', label: t('trust.support') },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border/50 border-t border-border/28">
      {items.map((item, i) => (
        <div key={i} className="bg-cream-warm px-5 md:px-8 py-5 md:py-7 flex flex-col gap-[5px]">
          <div className="font-serif text-[28px] md:text-[38px] font-semibold text-primary leading-none">
            {item.num}
          </div>
          <div className="text-[8px] md:text-[9px] font-bold tracking-[2px] uppercase text-muted-foreground">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrustBar;