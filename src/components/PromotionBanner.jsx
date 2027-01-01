import { useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, CalendarDays, Check, CheckCircle2, Clock3, LoaderCircle, Sparkles, X } from 'lucide-react';
import { apiRequest } from '../lib/api';
import { HOME_PROMOTION } from '../lib/homePromotion.mjs';
import './promotion-banner.css';

export default function PromotionBanner({ userId, onSignIn, onOpenTest }) {
  const queryClient = useQueryClient();
  const queryKey = ['home-promotion', userId];
  const { data, error: loadError, refetch } = useQuery({ queryKey,
    queryFn: () => apiRequest('/api/promotions/current'), refetchOnWindowFocus: true, retry: 1 });
  const [clock, setClock] = useState(Date.now);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');
  useEffect(() => {
    const tick = () => { if (!document.hidden) setClock(Date.now()); };
    const timer = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  const promotion = data ? data.promotion : HOME_PROMOTION;
  if (!promotion?.enabled) return null;
  const registered = data?.registered;
  const remaining = Math.max(0, Date.parse(promotion.startsAt) - clock);
  const open = (data?.registrationOpen ?? true) && remaining > 0;
  const canEnter = Boolean(promotion.testId && onOpenTest && clock >= Date.parse(promotion.waitingRoomOpensAt));
  const live = canEnter && remaining === 0 && clock < Date.parse(promotion.latestStartAt);
  const enter = () => userId ? onOpenTest() : onSignIn();
  const date = new Date(promotion.startsAt);
  const eventDate = date.toLocaleDateString('en-GB', { timeZone: promotion.timeZone, day: 'numeric', month: 'long', year: 'numeric' });
  const eventTime = date.toLocaleTimeString('en-IN', { timeZone: promotion.timeZone, hour: 'numeric', minute: '2-digit', hour12: true });
  const countdown = [
    [Math.floor(remaining / 86400000), 'Days'],
    [Math.floor(remaining / 3600000) % 24, 'Hrs'],
    [Math.floor(remaining / 60000) % 60, 'Min'],
    [Math.floor(remaining / 1000) % 60, 'Sec'],
  ];

  async function register() {
    if (!userId) { onSignIn(); return; }
    if (!data || pending.current || registered || !open) return;
    pending.current = true;
    setBusy(true);
    setError('');
    try {
      const result = await apiRequest(`/api/promotions/${encodeURIComponent(promotion.id)}/register`, { method: 'POST', body: '{}' });
      queryClient.setQueryData(queryKey, result);
      setConfirmation(result.message);
    } catch (failure) {
      setError(failure.message || 'Registration could not be saved. Please try again.');
      refetch();
    } finally { pending.current = false; setBusy(false); }
  }

  return <>
    <section className="promotion-banner" aria-labelledby="promotion-title">
      <div className="promotion-orbit promotion-orbit-one" aria-hidden="true" />
      <div className="promotion-orbit promotion-orbit-two" aria-hidden="true" />
      <div className="promotion-copy">
        <div className="promotion-topline"><span className="promotion-tag"><Sparkles size={13} aria-hidden="true" /> IN THE SPOTLIGHT</span><span className="promotion-status"><i aria-hidden="true" />{live ? 'Test is live' : open ? 'Registration open' : 'Registration closed'}</span></div>
        <p className="promotion-eyebrow">{promotion.eyebrow}</p>
        <h2 id="promotion-title">{promotion.title}<span>Your preparation. Your next milestone.</span></h2>
        <p className="promotion-description">{promotion.description}</p>
        <div className="promotion-meta"><span><CalendarDays size={16} aria-hidden="true" /><time dateTime={promotion.startsAt}>{eventDate}</time></span><span><Clock3 size={16} aria-hidden="true" />{eventTime} IST</span></div>
      </div>
      <div className="promotion-action-panel">
        <span className="promotion-countdown-label">{remaining ? 'THE COUNTDOWN IS ON' : 'THE WAIT IS OVER'}</span>
        <div className="promotion-countdown" role="timer" aria-label="Time until the grand test" aria-live="off">
          {countdown.map(([value, label]) => <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}
        </div>
        {(open || !canEnter) && <button className="promotion-register" type="button" onClick={register} disabled={busy || registered || !open || Boolean(userId && !data)}>
          {busy ? <><LoaderCircle size={18} className="promotion-spinner" aria-hidden="true" /> Registering…</> : registered ? <><Check size={18} aria-hidden="true" /> You're registered</> : open ? <>Register for the grand test <ArrowUpRight size={19} aria-hidden="true" /></> : 'Registration closed'}
        </button>}
        {canEnter && <button className="promotion-register" type="button" onClick={enter}>
          {remaining ? 'Enter waiting room' : live ? 'Open Grand Test' : 'View Grand Test'} <ArrowUpRight size={19} aria-hidden="true" />
        </button>}
        <p className="promotion-action-note">{live ? 'New attempts can start until 2:30 pm IST.' : registered ? 'Your registration is confirmed.' : !userId ? 'Sign in with your Medulla account to take the test.' : 'One official attempt per learner.'}</p>
        {loadError && <p className="promotion-error" role="alert">Registration status could not be loaded. <button className="promotion-retry" type="button" onClick={() => refetch()}>Try again</button></p>}
        {error && <p className="promotion-error" role="alert">{error}</p>}
      </div>
    </section>
    <Dialog.Root open={Boolean(confirmation)} onOpenChange={open => { if (!open) setConfirmation(''); }}>
      <Dialog.Portal><Dialog.Overlay className="promotion-dialog-overlay" /><Dialog.Content className="promotion-dialog">
        <span className="promotion-success-icon"><CheckCircle2 size={30} aria-hidden="true" /></span>
        <Dialog.Title>{confirmation}</Dialog.Title>
        <Dialog.Description>Your registration for {promotion.title} is confirmed.<br />{eventDate} · {eventTime} IST</Dialog.Description>
        <Dialog.Close className="promotion-dialog-dismiss" aria-label="Close confirmation"><X size={19} /></Dialog.Close>
        <Dialog.Close className="promotion-register">Got it <Check size={17} aria-hidden="true" /></Dialog.Close>
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  </>;
}
