import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Check } from 'lucide-react';

type TabKey = 'transfer' | 'safari' | 'offroad' | 'resort' | 'corporate';

interface BookingState {
  category?: TabKey;
  service?: string;
  date?: string;
  passengers?: string;
}

const BookingPage = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const initialState = (location.state as BookingState) || {};

  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<TabKey>(initialState.category || 'transfer');
  const [service, setService] = useState(initialState.service || '');
  const [date, setDate] = useState(initialState.date || new Date().toISOString().split('T')[0]);
  const [passengers, setPassengers] = useState(initialState.passengers || '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const options = t(`booking.options.${category}`, { returnObjects: true }) as string[];
  const passengerOpts = t('booking.passenger_options', { returnObjects: true }) as string[];
  const tabs: { key: TabKey; label: string }[] = [
    { key: 'transfer', label: t('booking.tabs.transfer') },
    { key: 'safari', label: t('booking.tabs.safari') },
    { key: 'offroad', label: t('booking.tabs.offroad') },
    { key: 'resort', label: t('booking.tabs.resort') },
    { key: 'corporate', label: t('booking.tabs.corporate') },
  ];

  const steps = [t('booking_flow.step1'), t('booking_flow.step2'), t('booking_flow.step3')];

  const handleSubmit = () => {
    setSubmitted(true);
    setStep(3);
  };

  const inputClass = "w-full bg-cream-warm border border-border/28 text-foreground px-3.5 py-[11px] text-xs rounded-sm outline-none focus:border-primary/50 transition-colors";
  const labelClass = "text-[8px] font-bold tracking-[2px] uppercase text-muted-foreground";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-background px-5 md:px-11 py-8 md:py-12">
        {/* Stepper */}
        <div className="flex items-center gap-2 md:gap-4 mb-8 md:mb-10 max-w-2xl mx-auto">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2 md:gap-3 flex-1">
              <div
                className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] md:text-xs font-bold border transition-colors flex-shrink-0 ${
                  step > i + 1
                    ? 'bg-primary text-primary-foreground border-primary'
                    : step === i + 1
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-transparent text-muted-foreground border-border/28'
                }`}
              >
                {step > i + 1 ? <Check size={12} /> : i + 1}
              </div>
              <span className={`text-[8px] md:text-[9px] font-bold tracking-[1px] md:tracking-[2px] uppercase hidden sm:inline ${step >= i + 1 ? 'text-primary' : 'text-muted-foreground'}`}>
                {s}
              </span>
              {i < 2 && <div className="flex-1 h-px bg-border/40" />}
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Step 1 */}
          {step === 1 && (
            <div className="bg-card border border-border/28 p-5 md:p-10 animate-fade-in">
              <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-5 md:mb-6">{t('booking_flow.step1')}</h2>
              <div className="flex flex-wrap border-b border-border/28 mb-5 md:mb-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => { setCategory(tab.key); setService(''); }}
                    className={`px-3 md:px-[22px] py-2 md:py-2.5 text-[8px] md:text-[9px] font-bold tracking-[1px] md:tracking-[2px] uppercase cursor-pointer border-b-2 -mb-px transition-all bg-transparent border-t-0 border-l-0 border-r-0 ${
                      category === tab.key ? 'text-primary border-b-primary' : 'text-muted-foreground border-b-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3 mb-6 md:mb-8">
                {options.map((opt) => (
                  <div
                    key={opt}
                    onClick={() => setService(opt)}
                    className={`p-3.5 md:p-4 border rounded-sm cursor-pointer transition-all ${
                      service === opt
                        ? 'border-primary bg-gold-pale/50'
                        : 'border-border/28 hover:border-primary/30 bg-cream-warm'
                    }`}
                  >
                    <span className="text-xs md:text-sm text-foreground">{opt}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => service && setStep(2)}
                  disabled={!service}
                  className="px-6 md:px-8 py-3 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm disabled:opacity-40"
                >
                  {t('booking_flow.next')}
                </button>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="bg-card border border-border/28 p-5 md:p-10 animate-fade-in">
              <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-5 md:mb-6">{t('booking_flow.step2')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 mb-5 md:mb-6">
                <div className="flex flex-col gap-[5px]">
                  <label className={labelClass}>{t('booking_flow.name')}</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className={labelClass}>{t('booking_flow.email')}</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className={labelClass}>{t('booking_flow.phone')}</label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} />
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className={labelClass}>{t('booking.date')}</label>
                  <input type="date" value={date} min={new Date().toISOString().split('T')[0]} onChange={(e) => setDate(e.target.value)} className={inputClass} />
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className={labelClass}>{t('booking.passengers')}</label>
                  <select value={passengers} onChange={(e) => setPassengers(e.target.value)} className={inputClass}>
                    <option value="">—</option>
                    {passengerOpts.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-[5px]">
                  <label className={labelClass}>{t('booking_flow.pickup')}</label>
                  <input value={pickup} onChange={(e) => setPickup(e.target.value)} className={inputClass} />
                </div>
                <div className="flex flex-col gap-[5px] sm:col-span-2">
                  <label className={labelClass}>{t('booking_flow.dropoff')}</label>
                  <input value={dropoff} onChange={(e) => setDropoff(e.target.value)} className={inputClass} />
                </div>
              </div>
              <div className="flex flex-col gap-[5px] mb-6 md:mb-8">
                <label className={labelClass}>{t('booking_flow.notes')}</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className={`${inputClass} resize-none`} />
              </div>
              <div className="flex flex-col sm:flex-row justify-between gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 md:px-8 py-3 bg-transparent text-gold-light border border-border/28 text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm"
                >
                  {t('booking_flow.back')}
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!name || !email || !phone}
                  className="px-6 md:px-8 py-3 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm disabled:opacity-40"
                >
                  {t('booking_flow.confirm')}
                </button>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && submitted && (
            <div className="bg-card border border-border/28 p-5 md:p-10 text-center animate-fade-in">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 md:mb-6">
                <Check size={24} className="text-primary" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-3">
                {t('booking_flow.success')}
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground mb-6 md:mb-8 max-w-md mx-auto">
                {t('booking_flow.success_desc')}
              </p>
              <div className="bg-cream-warm border border-border/28 rounded-sm p-5 md:p-6 max-w-sm mx-auto mb-6 md:mb-8 text-left">
                <div className="text-[8px] font-bold tracking-[2px] uppercase text-muted-foreground mb-1">{t('booking_flow.ref')}</div>
                <div className="font-serif text-lg md:text-xl text-primary font-semibold tracking-[2px]">
                  TTC-{Date.now().toString(36).toUpperCase().slice(-6)}
                </div>
                <div className="mt-4 text-[11px] text-foreground/70 space-y-1">
                  <div><strong>{t('booking.service')}:</strong> {service}</div>
                  <div><strong>{t('booking.date')}:</strong> {date}</div>
                  <div><strong>{t('booking_flow.name')}:</strong> {name}</div>
                </div>
              </div>
              <button
                onClick={() => navigate('/')}
                className="px-6 md:px-8 py-3 bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm"
              >
                ← Homepage
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BookingPage;