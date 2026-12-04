import { useMemo, useState, type FormEvent } from 'react';
import styles from './SponsorForm.module.css';

type Props = { price: number; email: string };

export default function SponsorForm({ price, email }: Props) {
  const [logo, setLogo] = useState<string>('');
  const [shot, setShot] = useState<string>('');
  const [pitch, setPitch] = useState('');
  const [months, setMonths] = useState(1);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');
  const [field, setField] = useState('');
  const total = useMemo(() => price * months, [price, months]);

  function preview(file: File | undefined, kind: 'logo' | 'shot') {
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (kind === 'logo') setLogo(url);
    else setShot(url);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('uploading');
    setMessage('');
    setField('');
    const response = await fetch('/api/sponsor', { method: 'POST', body: data });
    const body = (await response.json()) as { ok?: boolean; error?: string; field?: string };
    if (!response.ok || !body.ok) {
      setStatus('error');
      setMessage(body.error ?? 'Check the form and try again.');
      setField(body.field ?? '');
      return;
    }
    setStatus('success');
    setMessage('Request received. Payment is not connected yet.');
    form.reset();
    setLogo('');
    setShot('');
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.preview} aria-hidden="true">
        <span className={styles.you}>{logo ? <img src={logo} alt="" /> : 'You'}</span>
        <p>{pitch || 'Your one-line pitch'}</p>
      </div>
      <label>
        Brand name
        <input name="brand" required autoComplete="organization" />
      </label>
      <label>
        Website
        <input name="website" type="url" required placeholder="https://" />
      </label>
      <label>
        One-line pitch
        <input name="pitch" maxLength={80} required value={pitch} onChange={(event) => setPitch(event.target.value)} aria-describedby="pitch-count" />
        <small id="pitch-count">{pitch.length}/80</small>
      </label>
      <label>
        Contact email
        <input name="email" type="email" required defaultValue="" placeholder={email} />
      </label>
      <label className={field === 'logo' ? styles.bad : undefined}>
        Logo
        <input name="logo" type="file" accept="image/png,image/svg+xml,image/webp" required onChange={(event) => preview(event.target.files?.[0], 'logo')} aria-describedby="logo-help" />
        <small id="logo-help">Square png, svg, or webp. Up to 1 MB.</small>
      </label>
      <label className={field === 'screenshot' ? styles.bad : undefined}>
        Screenshot
        <input name="screenshot" type="file" accept="image/png,image/jpeg,image/webp" required onChange={(event) => preview(event.target.files?.[0], 'shot')} />
        {shot && <img className={styles.shot} src={shot} alt="" />}
      </label>
      <label>
        Start month
        <input name="start" type="month" required />
      </label>
      <label>
        Months
        <input name="months" type="number" min={1} max={24} value={months} onChange={(event) => setMonths(Number(event.target.value) || 1)} required />
      </label>
      <p className={styles.total}>Total ${total}</p>
      <button type="submit" disabled={status === 'uploading'}>{status === 'uploading' ? 'Sending…' : 'Become a sponsor'}</button>
      <p id="form-status" role="status" aria-live="polite">{message}</p>
    </form>
  );
}
