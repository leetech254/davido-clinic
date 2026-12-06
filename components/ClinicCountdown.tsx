'use client';

import { useEffect, useMemo, useState } from 'react';

type CountdownProps = { target?: string; compact?: boolean };
type Remaining = { days: number; hours: number; minutes: number; seconds: number; complete: boolean };

function getRemaining(target: number): Remaining {
  const distance = Math.max(0, target - Date.now());
  return { days: Math.floor(distance / 86400000), hours: Math.floor((distance / 3600000) % 24), minutes: Math.floor((distance / 60000) % 60), seconds: Math.floor((distance / 1000) % 60), complete: distance === 0 };
}

export function ClinicCountdown({ target = process.env.NEXT_PUBLIC_CLINIC_COUNTDOWN_DATE || '2027-01-05T08:00:00+03:00', compact = false }: CountdownProps) {
  const targetTime = useMemo(() => { const parsed = Date.parse(target); return Number.isNaN(parsed) ? Date.parse('2027-01-05T08:00:00+03:00') : parsed; }, [target]);
  const [remaining, setRemaining] = useState<Remaining | null>(null);
  const targetLabel = new Intl.DateTimeFormat('en-KE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Nairobi' }).format(targetTime);

  useEffect(() => {
    const update = () => setRemaining(getRemaining(targetTime));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetTime]);

  const active = remaining || { days: 0, hours: 0, minutes: 0, seconds: 0, complete: false };
  const units = [['Days', active.days], ['Hours', active.hours], ['Minutes', active.minutes], ['Seconds', active.seconds]] as const;
  return <div className={compact ? 'clinic-countdown clinic-countdown-compact' : 'clinic-countdown'} aria-live="polite"><div className="countdown-heading"><span className="eyebrow">Next learning intake</span><strong>{active.complete ? 'Learning starts today' : 'Make your next step count.'}</strong><small>Starts {targetLabel} · East Africa Time</small></div><div className="countdown-units">{units.map(([label, value]) => <div className="countdown-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}</div></div>;
}
