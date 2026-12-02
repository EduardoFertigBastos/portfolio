import React, { useEffect, useRef, useState } from 'react';

import brazil from 'assets/lang/brasil.webp';
import usa from 'assets/lang/usa.webp';
import { AiOutlineMenu } from 'react-icons/ai';
import { BiMoon, BiSun } from 'react-icons/bi';
import { MdOutlineGTranslate } from 'react-icons/md';

import { useLanguage } from 'hooks/language';

import dataset from './dataset';
import { Flag } from './style';

const Header: React.FC = () => {
  const { getLanguage, setLanguage } = useLanguage();
  const language = getLanguage();
  const isPortuguese = language === 'pt';
  const languageName = isPortuguese ? 'Português' : 'English';
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('selected-theme') === 'dark');
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle('dark-theme', dark);
    localStorage.setItem('selected-theme', dark ? 'dark' : 'light');
    return () => { document.body.classList.remove('dark-theme'); };
  }, [dark]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48em)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  function handleEscape(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && menuOpen) {
      event.preventDefault();
      setMenuOpen(false);
      menuToggle.current?.focus();
    }
  }

  function followSection(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    document.getElementById(href.slice(1))?.focus({ preventScroll: true });
    setMenuOpen(false);
  }

  return (
    <header className="header" id="header">
      <nav className="nav container" aria-label={isPortuguese ? 'Principal' : 'Main'} onKeyDown={handleEscape}>
        <a href="#home" className="nav__logo" onClick={event => followSection(event, '#home')}>
          Eduardo Fertig Bastos
        </a>
        <div className="nav__btns">
          <button
            type="button"
            className="nav__control"
            aria-label={isPortuguese ? 'Tema escuro' : 'Dark theme'}
            aria-pressed={dark}
            onClick={() => setDark(current => !current)}
          >
            {dark ? <BiSun aria-hidden="true" /> : <BiMoon aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="nav__control"
            aria-label={`${languageName}. ${isPortuguese ? 'Mudar para inglês' : 'Switch to Portuguese'}`}
            onClick={() => setLanguage(isPortuguese ? 'en' : 'pt')}
          >
            <MdOutlineGTranslate aria-hidden="true" />
            <span>{languageName}</span>
            <Flag src={isPortuguese ? brazil : usa} alt="" />
          </button>
          <button
            ref={menuToggle}
            type="button"
            className="nav__control nav__toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen(open => !open)}
          >
            <AiOutlineMenu aria-hidden="true" />
          </button>
        </div>
        <ul className={`nav__list${menuOpen ? ' nav__list--open' : ''}`} id="nav-menu">
          {dataset[language].map(({ href, text }) => (
            <li key={href}>
              <a href={href} className="nav__link" onClick={event => followSection(event, href)}>{text}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
