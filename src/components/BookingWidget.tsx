import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

type TabKey = 'transfer' | 'safari' | 'offroad' | 'resort' | 'corporate';

const BookingWidget = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>('transfer');
  const [selectedService, setSelectedService] = useState(0);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [passengers, setPassengers] = useState(0);

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'transfer', label: t('booking.tabs.transfer') },
    { key: 'safari', label: t('booking.tabs.safari') },
    { key: 'offroad', label: t('booking.tabs.offroad') },
    { key: 'resort', label: t('booking.tabs.resort') },
    { key: 'corporate', label: t('booking.tabs.corporate') },
  ];

  const options = t(`booking.options.${activeTab}`, { returnObjects: true }) as string[];
  const passengerOpts = t('booking.passenger_options', { returnObjects: true }) as string[];

  const handleCheck = () => {
    navigate('/booking', {
      state: {
        category: activeTab,
        service: options[selectedService],
        date,
        passengers: passengerOpts[passengers],
      },
    });
  };

  return (
    <section className="px-5 md:px-11 py-8 md:py-[52px] bg-card border-t border-b border-border/28">
      <p className="text-[9px] font-bold tracking-label uppercase text-primary mb-3.5">
        {t('booking.title')}
      </p>
      <div className="flex flex-wrap border-b border-border/28 mb-5 md:mb-[26px] gap-0">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); setSelectedService(0); }}
            className={`px-3 md:px-[22px] py-2 md:py-2.5 text-[8px] md:text-[9px] font-bold tracking-[2px] uppercase cursor-pointer border-b-2 -mb-[0.5px] transition-all bg-transparent border-t-0 border-l-0 border-r-0 ${
              activeTab === tab.key
                ? 'text-primary border-b-primary'
                : 'text-muted-foreground border-b-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] gap-3 items-end">
        <div className="flex flex-col gap-[5px]">
          <label className="text-[8px] font-bold tracking-[2px] uppercase text-muted-foreground">
            {t('booking.service')}
          </label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(Number(e.target.value))}
            className="bg-cream-warm border border-border/28 text-foreground px-3.5 py-[11px] text-xs rounded-sm outline-none"
          >
            {options.map((opt, i) => (
              <option key={i} value={i}>{opt}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-[5px]">
          <label className="text-[8px] font-bold tracking-[2px] uppercase text-muted-foreground">
            {t('booking.date')}
          </label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            className="bg-cream-warm border border-border/28 text-foreground px-3.5 py-[11px] text-xs rounded-sm outline-none"
          />
        </div>
        <div className="flex flex-col gap-[5px]">
          <label className="text-[8px] font-bold tracking-[2px] uppercase text-muted-foreground">
            {t('booking.passengers')}
          </label>
          <select
            value={passengers}
            onChange={(e) => setPassengers(Number(e.target.value))}
            className="bg-cream-warm border border-border/28 text-foreground px-3.5 py-[11px] text-xs rounded-sm outline-none"
          >
            {passengerOpts.map((opt, i) => (
              <option key={i} value={i}>{opt}</option>
            ))}
          </select>
        </div>
        <button
          onClick={handleCheck}
          className="h-[42px] px-[22px] whitespace-nowrap bg-primary text-primary-foreground border-none text-[9px] font-bold tracking-wide-luxury uppercase cursor-pointer rounded-sm sm:col-span-2 lg:col-span-1"
        >
          {t('booking.check')}
        </button>
      </div>
    </section>
  );
};

export default BookingWidget;