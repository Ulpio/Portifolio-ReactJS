import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cvData } from '../../data/cvData';
import { useCVDownload } from '../../hooks/useCVDownload';
import './Footer.css';

function CopyEmail({ email }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Clipboard API needs a secure context; without it, fall back to mailto.
  if (!navigator.clipboard) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" className="footer__copy link" onClick={copy}>
      <span aria-live="polite">{copied ? t('footer.copied') : t('footer.copy')}</span>
    </button>
  );
}

function Footer() {
  const { t } = useTranslation();
  const cv = useCVDownload();
  const { email, github, linkedin, phone } = cvData.contact;
  const whatsapp = `https://wa.me/${phone.replace(/\D/g, '')}`;
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="footer accent-block" aria-labelledby="contact-heading">
      <div className="container">
        <h2 id="contact-heading" className="footer__cta">{t('footer.cta')}</h2>
        <p className="footer__lede muted">{t('footer.lede')}</p>

        <div className="footer__email-row">
          <a className="footer__email" href={`mailto:${email}`}>{email}</a>
          <CopyEmail email={email} />
        </div>

        <ul className="footer__links">
          <li><a className="link" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></li>
          <li><a className="link" href={github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
          <li><a className="link" href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li>
            <button type="button" className="link" onClick={cv.download} disabled={cv.loading} aria-busy={cv.loading}>
              {cv.loading ? t('hero.generatingCV') : t('hero.downloadCV')}
            </button>
          </li>
        </ul>

        <div className="footer__bottom muted">
          <span>© {year} Ulpio Netto</span>
          <a className="link" href="#top">{t('footer.backToTop')}</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
