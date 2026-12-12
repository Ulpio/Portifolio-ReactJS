import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useActiveSection } from '../../hooks/useActiveSection';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import ThemeToggle from '../theme/ThemeToggle';
import './Header.css';

const NAV_LINKS = [
  { key: 'nav.experience', id: 'experience' },
  { key: 'nav.about', id: 'about' },
  { key: 'nav.contact', id: 'contact' },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

function NavLinks({ active, onNavigate, className }) {
  const { t } = useTranslation();
  return NAV_LINKS.map(({ key, id }) => (
    <a
      key={id}
      href={`#${id}`}
      className={`${className}${active === id ? ` ${className}--active` : ''}`}
      aria-current={active === id ? 'location' : undefined}
      onClick={onNavigate}
    >
      {t(key)}
    </a>
  ));
}

function Header() {
  const { t } = useTranslation();
  // While the green hero band is under it, the header wears the band's colors.
  const [onBand, setOnBand] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top');
      setOnBand(hero ? hero.getBoundingClientRect().bottom > 100 : window.scrollY < 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`header${onBand && !menuOpen ? ' header--band' : ' header--paper'}`}>
      <div className="header__inner container">
        <a href="#top" className="header__name" aria-label={t('nav.backToTop')} onClick={close}>
          Ulpio Netto
        </a>

        <nav aria-label={t('a11y.mainNav')} className="header__nav">
          <NavLinks active={active} className="header__link" />
        </nav>

        <div className="header__actions">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="header__menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" aria-label={t('a11y.mainNav')} className="header__mobile container">
          <NavLinks active={active} onNavigate={close} className="header__mobile-link" />
        </nav>
      )}
    </header>
  );
}

export default Header;
