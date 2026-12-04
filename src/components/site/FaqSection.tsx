import { useId, useState } from 'react';
import { faq } from '../../content/faq';
import { site } from '../../content/site';
import styles from './FaqSection.module.css';

export default function FaqSection() {
  const [open, setOpen] = useState(0);
  const base = useId();

  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>FAQ</p>
        <h2 id="faq-title">
          Questions, <span className="text-gradient">answered.</span>
        </h2>
        <p>Everything you need to know before you start shipping. Still stuck? We reply fast.</p>
        <a className={styles.talk} href={`mailto:${site.supportEmail}`}>
          Talk to us →
        </a>
      </div>
      <div className={styles.list}>
        {faq.map((item, index) => {
          const expanded = open === index;
          const panelId = `${base}-panel-${index}`;
          return (
            <article key={item.question} className={styles.item}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  {item.question}
                  <span aria-hidden="true">{expanded ? '×' : '+'}</span>
                </button>
              </h3>
              <div id={panelId} className={expanded ? styles.open : styles.closed} role="region">
                <p>{item.answer}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
