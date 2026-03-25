import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Trees, Eye, Users, CheckCircle } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import PageHero from '@/components/PageHero';

const SafarisPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const features = t('page_safaris.features', { returnObjects: true }) as string[];

  const cards = [
    { icon: Trees, titleKey: 'quicama_title', descKey: 'quicama_desc' },
    { icon: Eye, titleKey: 'private_title', descKey: 'private_desc' },
    { icon: Users, titleKey: 'group_title', descKey: 'group_desc' },
  ];

  return (
    <PageLayout>
      <PageHero title={t('page_safaris.hero_title')} subtitle={t('page_safaris.hero_subtitle')} />

      <section className="px-11 py-16 bg-background">
        <div className="grid grid-cols-3 gap-px bg-border/50">
          {cards.map(({ icon: Icon, titleKey, descKey }) => (
            <div key={titleKey} className="bg-card p-10 flex flex-col gap-4">
              <div className="w-11 h-11 border border-border/28 rounded-sm flex items-center justify-center bg-gold-pale">
                <Icon size={20} className="text-primary" strokeWidth={1.5} />
              </div>
              <h2 className="font-serif text-2xl font-normal text-foreground">
                {t(`page_safaris.${titleKey}`)}
              </h2>
              <p className="text-[11px] font-light text-muted-foreground leading-[1.8]">
                {t(`page_safaris.${descKey}`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-11 py-14 bg-card border-t border-border/28">
        <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-6">Incluído na Experiência</p>
        <div className="grid grid-cols-3 gap-4">
          {features.map((feat, i) => (
            <div key={i} className="flex items-center gap-3 text-[11px] text-foreground/80">
              <CheckCircle size={14} className="text-primary flex-shrink-0" />
              {feat}
            </div>
          ))}
        </div>
      </section>

      <section className="px-11 py-14 bg-cream-dark border-t border-border/28 flex justify-center">
        <button
          onClick={() => navigate('/booking', { state: { category: 'safari' } })}
          className="px-10 py-[14px] bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm"
        >
          {t('page_safaris.cta')}
        </button>
      </section>
    </PageLayout>
  );
};

export default SafarisPage;