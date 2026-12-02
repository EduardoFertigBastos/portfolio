import React, { useRef, useState } from 'react';

import { BiMap } from 'react-icons/bi';
import { FiSend } from 'react-icons/fi';

import { useLanguage } from 'hooks/language';

import dataset from './dataset';

const Contact: React.FC = () => {
  const { getLanguage } = useLanguage();
  const language = getLanguage();
  const data = dataset[language];
  const isPortuguese = language === 'pt';
  const [invalidEmail, setInvalidEmail] = useState(false);
  const emailInput = useRef<HTMLInputElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = emailInput.current;
    if (!email || email.validity.typeMismatch) {
      setInvalidEmail(true);
      email?.focus();
      return;
    }

    const form = new FormData(event.currentTarget);
    const recipient = data.socialmedia.find(social => social.href.startsWith('mailto:'));
    if (!recipient) return;

    const name = String(form.get('name')).trim();
    const message = String(form.get('message'));
    const body = name ? `${message}\r\n\r\n${name}` : message;
    const subject = encodeURIComponent(String(form.get('project')));
    const cc = email.value ? `&cc=${encodeURIComponent(email.value)}` : '';
    window.location.href = `${recipient.href}?subject=${subject}&body=${encodeURIComponent(body)}${cc}`;
  }

  return (
    <section className="contact section" id="contact" tabIndex={-1}>
      <h2 className="section__title">{data.title}</h2>
      <p className="section__subtitle">{data.subtitle}</p>

      <div className="contact__container container grid">
        <div>
          {data.socialmedia.map(({ icon: Icon, ...social }) => (
            <div key={social.label} className="contact__information">
              <Icon className="contact__icon" aria-hidden="true" />
              <div>
                <h3 className="contact__title">{social.label}</h3>
                <a className="contact__subtitle" href={social.href}>{social.subtitle}</a>
              </div>
            </div>
          ))}
          <div className="contact__information">
            <BiMap className="contact__icon" aria-hidden="true" />
            <div>
              <h3 className="contact__title">{data.address.label}</h3>
              <p className="contact__subtitle">{data.address.location}</p>
            </div>
          </div>
        </div>

        <form
          className="contact__form grid"
          aria-labelledby="contact-form-title"
          aria-describedby="contact-form-help"
          onSubmit={handleSubmit}
          noValidate
        >
          <div>
            <h3 id="contact-form-title">{data.form.label}</h3>
            <p id="contact-form-help">
              {isPortuguese
                ? 'O formulário abre um rascunho no seu aplicativo de e-mail. Todos os campos são opcionais.'
                : 'This form opens a draft in your email app. All fields are optional.'}
            </p>
          </div>
          <div className="contact__inputs grid">
            <div className="contact__content">
              <label htmlFor="name" className="contact__label">{data.form.name}</label>
              <input type="text" className="contact__input" name="name" id="name" autoComplete="name" />
            </div>
            <div className="contact__content">
              <label htmlFor="email" className="contact__label">{data.form.email}</label>
              <input
                ref={emailInput}
                type="email"
                className="contact__input"
                name="email"
                id="email"
                autoComplete="email"
                aria-invalid={invalidEmail || undefined}
                aria-describedby={invalidEmail ? 'contact-email-error' : undefined}
                onChange={event => {
                  if (!event.target.validity.typeMismatch) setInvalidEmail(false);
                }}
              />
              <div id="contact-email-error" className="contact__error" role="alert">
                {invalidEmail && (isPortuguese
                  ? 'Informe um e-mail válido, como nome@exemplo.com.'
                  : 'Enter a valid email address, such as name@example.com.')}
              </div>
            </div>
          </div>

          <div className="contact__content">
            <label htmlFor="project" className="contact__label">{data.form.project}</label>
            <input type="text" className="contact__input" name="project" id="project" />
          </div>

          <div className="contact__content">
            <label htmlFor="message" className="contact__label">{data.form.message}</label>
            <textarea name="message" id="message" rows={7} className="contact__input" />
          </div>

          <div>
            <button type="submit" className="button button--flex">
              {isPortuguese ? 'Abrir rascunho de e-mail' : 'Open email draft'}
              <FiSend className="button__icon" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
