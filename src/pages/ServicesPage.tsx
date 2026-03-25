import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Car, Compass, Briefcase, Shield, Users, FileCheck, Phone, CheckCircle } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import PageHero from '@/components/PageHero';

const ServicesPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const benefits = t('page_services.corporate_benefits', { returnObjects: true }) as string[];

  return (
    <PageLayout>
      <PageHero title={t('page_services.hero_title')} subtitle={t('page_services.hero_subtitle')} />

      <section className="px-11 py-16 bg-background">
        <div className="grid grid-cols-3 gap-px bg-border/50">
          {/* Transport */}
          <div className="bg-card p-10 flex flex-col gap-4">
            <div className="w-11 h-11 border border-border/28 rounded-sm flex items-center justify-center bg-gold-pale">
              <Car size={20} className="text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-2xl font-normal text-foreground">{t('page_services.transport_title')}</h2>
            <p className="text-[11px] font-light text-muted-foreground leading-[1.8]">{t('page_services.transport_desc')}</p>
            <button onClick={() => navigate('/transfers')} className="mt-auto self-start text-[9px] font-bold tracking-[2px] uppercase text-primary bg-transparent border-none cursor-pointer p-0">
              {t('services.more')}
            </button>
          </div>

          {/* Tourism */}
          <div className="bg-card p-10 flex flex-col gap-4">
            <div className="w-11 h-11 border border-border/28 rounded-sm flex items-center justify-center bg-gold-pale">
              <Compass size={20} className="text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-2xl font-normal text-foreground">{t('page_services.tourism_title')}</h2>
            <p className="text-[11px] font-light text-muted-foreground leading-[1.8]">{t('page_services.tourism_desc')}</p>
            <button onClick={() => navigate('/tourism')} className="mt-auto self-start text-[9px] font-bold tracking-[2px] uppercase text-primary bg-transparent border-none cursor-pointer p-0">
              {t('services.more')}
            </button>
          </div>

          {/* Corporate */}
          <div className="bg-card p-10 flex flex-col gap-4">
            <div className="w-11 h-11 border border-border/28 rounded-sm flex items-center justify-center bg-gold-pale">
              <Briefcase size={20} className="text-primary" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-2xl font-normal text-foreground">{t('page_services.corporate_title')}</h2>
            <p className="text-[11px] font-light text-muted-foreground leading-[1.8]">{t('page_services.corporate_desc')}</p>
          </div>
        </div>
      </section>

      {/* Corporate Benefits */}
      <section className="px-11 py-16 bg-card border-t border-border/28">
        <div className="grid grid-cols-[1fr_1.2fr] gap-16 max-w-5xl">
          <div>
            <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-3.5">{t('page_services.corporate_title')}</p>
            <h2 className="font-serif text-[32px] font-light text-foreground mb-4 leading-[1.15]">{t('page_services.corporate_title')}</h2>
            <p className="text-[11px] font-light text-muted-foreground leading-[1.8] mb-4">{t('page_services.corporate_desc')}</p>
            <p className="text-[11px] font-light text-foreground/80 leading-[1.8]">{t('page_services.corporate_ideal')}</p>
          </div>
          <div>
            <div className="flex flex-col gap-3 mb-8">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 text-[11px] text-foreground/80">
                  <CheckCircle size={14} className="text-primary flex-shrink-0" />
                  {b}
                </div>
              ))}
            </div>
            <p className="text-[10px] font-light text-muted-foreground leading-[1.7] border-t border-border/28 pt-4">
              {t('page_services.accredited_note')}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-11 py-14 bg-cream-dark border-t border-border/28 flex justify-center">
        <button
          onClick={() => navigate('/booking')}
          className="px-10 py-[14px] bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm"
        >
          {t('page_services.cta')}
        </button>
      </section>
    </PageLayout>
  );
};

export default ServicesPage;