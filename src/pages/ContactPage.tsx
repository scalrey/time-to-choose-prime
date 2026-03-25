import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, MessageCircle, Mail, Globe, CheckCircle } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import PageHero from '@/components/PageHero';

const ContactPage = () => {
  const { t } = useTranslation();
  const subjects = t('page_contact.subjects', { returnObjects: true }) as string[];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputClass = "w-full bg-cream-warm border border-border/28 text-foreground px-3.5 py-[11px] text-xs rounded-sm outline-none focus:border-primary/50 transition-colors";
  const labelClass = "text-[8px] font-bold tracking-[2px] uppercase text-muted-foreground";

  const contactInfo = [
    { icon: MapPin, label: t('page_contact.address_label'), value: t('page_contact.address') },
    { icon: Phone, label: t('page_contact.phone_label'), value: t('page_contact.phones') },
    { icon: MessageCircle, label: t('page_contact.whatsapp_label'), value: t('page_contact.whatsapp') },
    { icon: Mail, label: t('page_contact.email_label'), value: t('page_contact.emails') },
    { icon: Globe, label: t('page_contact.website_label'), value: t('page_contact.website') },
  ];

  return (
    <PageLayout>
      <PageHero title={t('page_contact.hero_title')} subtitle={t('page_contact.hero_subtitle')} />

      <section className="px-5 md:px-11 py-12 md:py-16 bg-background">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-px bg-border/50">
          {/* Contact Info */}
          <div className="bg-card p-6 md:p-10">
            <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-6">
              {t('page_contact.info_title')}
            </p>
            <div className="flex flex-col gap-5 md:gap-6">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 border border-border/28 rounded-sm flex items-center justify-center bg-gold-pale flex-shrink-0 mt-0.5">
                    <Icon size={14} className="text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className={labelClass}>{label}</div>
                    <div className="text-[11px] text-foreground/80 mt-1 leading-[1.6] break-all sm:break-normal">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-card p-6 md:p-10">
            <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-6">
              {t('page_contact.form_title')}
            </p>

            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 md:py-16 text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle size={24} className="text-primary" />
                </div>
                <p className="text-sm text-foreground">{t('page_contact.form_success')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-[5px]">
                    <label className={labelClass}>{t('page_contact.form_name')}</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} required />
                  </div>
                  <div className="flex flex-col gap-[5px]">
                    <label className={labelClass}>{t('page_contact.form_email')}</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required />
                  </div>
                  <div className="flex flex-col gap-[5px]">
                    <label className={labelClass}>{t('page_contact.form_phone')}</label>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-[5px]">
                    <label className={labelClass}>{t('page_contact.form_subject')}</label>
                    <select value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass} required>
                      <option value="">—</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className={labelClass}>{t('page_contact.form_message')}</label>
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className={`${inputClass} resize-none`} required />
                </div>
                <button
                  type="submit"
                  className="self-start px-10 py-[14px] bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm mt-2"
                >
                  {t('page_contact.form_submit')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ContactPage;