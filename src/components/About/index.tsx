import React from 'react';

import ptcv from 'assets/resume/curriculo-eduardofertigbastos.pdf';
import encv from 'assets/resume/resume-eduardofertigbastos.pdf';
import { BsDownload } from 'react-icons/bs';
import { useLocation } from 'react-router-dom';

import { useLanguage } from 'hooks/language';

import dataset from './dataset';

const About: React.FC = () => {

  const { getLanguage } = useLanguage();
  const { pathname } = useLocation();
  const data = dataset[getLanguage()];
  const paragraphs = ([] as string[]).concat(data.description)
    .flatMap(text => text.split(/(?:\\n){2,}|\n\s*\n/))
    .map(paragraph => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="about section" id="about" tabIndex={-1}>
      <h2 className="section__title">{data.title}</h2>
      <span className="section__subtitle">{data.subtitle}</span>

      <div className="about__container container">
        <img src={data.photo} alt="Eduardo Fertig Bastos" className="about__img" />

          <div className="about__data">
            <div className="about__description">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{data.description2}</p>
            </div>
            
            <div className="about__info">
              {
                data.info.map((info, index) => (
                  <div key={index}>
                    <span className="about__info-title">{info.title}</span>
                    <span className="about__info-name">{info.name1} <br /> {info.name2}</span>
                  </div>
                ))
              }
            </div>
                

            <div className="about__buttons">
              <a href={`${pathname.replace(/\/$/, '')}/resume.html`} className="button button--flex">
                {getLanguage() === 'pt' ? 'Ler currículo em inglês (HTML)' : 'Read résumé (HTML)'}
              </a>
              <a href={getLanguage() === 'pt' ? ptcv : encv} 
                download={getLanguage() === 'pt' ? 'pt_cv.pdf' : 'en_cv.pdf'}
                className="button button--flex"
              >
                  {getLanguage() === 'pt' ? 'Baixar currículo em inglês (PDF)' : 'Download CV (PDF)'}
                  <BsDownload className="button__icon" aria-hidden="true" />
              </a>
            </div>
          </div>
      </div>
    </section>
  )
};

export default About;
