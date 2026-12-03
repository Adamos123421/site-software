import { useState } from 'react';
import { EMAIL } from '../data/content.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* no clipboard: the mailto link still works */ }
  };
  return (
    <section id="contact" className="contact">
      <h2>Un poste ou un projet logiciel à me proposer ?</h2>
      <p>Je cherche un stage de fin d'études à partir de janvier 2027, en IA, en LLM ou en développement logiciel.</p>
      <div className="contact-actions">
        <a className="btn big" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button className="btn big ghost copy" type="button" onClick={copy} aria-live="polite">
          {copied ? 'Adresse copiée' : "Copier l'adresse"}
        </button>
      </div>
    </section>
  );
}
