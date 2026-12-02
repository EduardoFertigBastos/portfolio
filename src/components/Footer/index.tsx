import React from 'react';

import { useLanguage } from 'hooks/language';

import dataset from './dataset';

const Footer: React.FC = () => {

  const { getLanguage } = useLanguage();
  const data = dataset[getLanguage()];
  const isPortuguese = getLanguage() === 'pt';

  return (
    <footer className="footer">
      <div className="footer__bg">
        <div className="footer__container container grid">
          <div>
            <span className="footer__title">{data.name}</span>
            <br />
            <span className="footer__subtitle">{data.subtitle}</span>
          </div>

          <nav aria-label={isPortuguese ? 'Rodapé' : 'Footer'}>
            <ul className="footer__links">
              {data.menu.map(item => (
                <li key={item.href}>
                  <a href={item.href} className="footer__link">{item.text}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__socials">
            {
              data.socialmedia.map(({ icon: Icon, ...item}, index) => (
                <a key={index} 
                  aria-label={item.label}
                  href={item.href} 
                  target="_blank" 
                  className="footer__social" 
                  rel="noreferrer"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))
            }
          </div>

        </div>
        <p className="footer__copy">
          {isPortuguese ? 'Baseado em' : 'Based on'} <a lang="en" href="https://github.com/bedimcode/responsive-portfolio-website-Alexa"
            target="_blank" rel="noreferrer"
          > Responsive Personal Website Alexa </a> 
          {isPortuguese ? 'por' : 'by'} <a href="https://github.com/bedimcode" target="_blank" rel="noreferrer" className="bedimcode"> Bedimcode </a>
          <br />
          © Eduardo Fertig Bastos. {isPortuguese ? 'Todos os direitos reservados.' : 'All rights reserved.'}
            </p>
        </div>
    </footer>
  )
};

export default Footer;
