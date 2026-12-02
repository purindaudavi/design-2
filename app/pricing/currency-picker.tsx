"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Globe2, LoaderCircle, X } from "lucide-react";
import { DISPLAY_CURRENCIES, type DisplayCurrency } from "./currency";
import styles from "./currency-picker.module.css";

const names: Record<DisplayCurrency, string> = {
  LKR: "Sri Lankan rupee", USD: "US dollar", EUR: "Euro", GBP: "British pound",
  JPY: "Japanese yen", AUD: "Australian dollar", CAD: "Canadian dollar", NZD: "New Zealand dollar"
};

export function CurrencyPicker({ currency, loading, error, onChoose }: {
  currency: DisplayCurrency;
  loading: boolean;
  error: string;
  onChoose: (currency: DisplayCurrency) => Promise<boolean>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<DisplayCurrency | null>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  async function choose(code: DisplayCurrency) {
    if (loading) return;
    if (code === currency) { dialog.current?.close(); return; }
    setPending(code);
    try {
      if (await onChoose(code)) dialog.current?.close();
    } finally { setPending(null); }
  }

  return <>
    <button ref={trigger} type="button" className={styles.trigger}
      aria-label={`Choose display currency, currently ${currency}`} aria-haspopup="dialog" aria-expanded={open}
      onClick={() => {
        dialog.current?.showModal();
        setOpen(true);
        dialog.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
      }}>
      <span>{currency}</span><Globe2 aria-hidden="true" />
    </button>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="currency-title" aria-describedby="currency-description"
      onClose={() => { setOpen(false); trigger.current?.focus(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close();
      }}>
      <div className={styles.heading}>
        <span className={styles.icon}><Globe2 aria-hidden="true" /></span>
        <button type="button" className={styles.close} aria-label="Close currency selection" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
      </div>
      <h2 id="currency-title">Choose your currency</h2>
      <p id="currency-description" className={styles.description}>View plan prices in a currency you know.</p>
      <div className={styles.grid} aria-label="Display currencies" aria-busy={loading}>
        {DISPLAY_CURRENCIES.map((code) => <button key={code} type="button" className={styles.option}
          aria-pressed={currency === code} disabled={loading} onClick={() => void choose(code)}>
          <span className={styles.code}>{code}</span>
          <span className={styles.name}>{names[code]}</span>
          {pending === code && loading ? <LoaderCircle className={styles.spinner} aria-hidden="true" />
            : currency === code && <span className={styles.selected}><Check aria-hidden="true" /></span>}
        </button>)}
      </div>
      {loading && <p className={styles.status} role="status">Updating prices…</p>}
      {error && <p className={styles.error} role="alert">{error}</p>}
      <p className={styles.note}>Plans are priced in USD. Other currencies are shown as estimates.</p>
    </dialog>
  </>;
}
