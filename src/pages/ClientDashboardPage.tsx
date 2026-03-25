import { useTranslation } from 'react-i18next';
import PageLayout from '@/components/PageLayout';
import PageHero from '@/components/PageHero';

const ClientDashboardPage = () => {
  const { t } = useTranslation();

  return (
    <PageLayout>
      <PageHero title={t('dash.client_title')} subtitle={t('dash.subtitle')} />
      <section className="px-5 md:px-11 py-12 md:py-16 bg-background">
        <div className="max-w-2xl mx-auto bg-card border border-border/28 p-6 md:p-10">
          <p className="text-sm text-foreground/80 leading-[1.8]">
            {t('dash.coming_soon')}
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            {t('dash.client_hint')}
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default ClientDashboardPage;

