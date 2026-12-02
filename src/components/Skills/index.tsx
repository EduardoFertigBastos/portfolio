import React from 'react';

import { FaAngleDown } from 'react-icons/fa';

import { useLanguage } from 'hooks/language';

import dataset from './dataset';

const Skills: React.FC = () => {
  const { getLanguage } = useLanguage();
  const data = dataset[getLanguage()];

  return (
    <section className="skills section" id="skills" tabIndex={-1}>
      <h2 className="section__title">{data.title}</h2>
      <span className="section__subtitle">{data.subtitle}</span>

      <div className="skills__container container grid">
        {data.skills.map(({ id, icon: Icon, title, subtitle, list }) => (
          <details key={id} className="skills__content">
            <summary className="skills__header">
              <Icon className="skills__icon" aria-hidden="true" />
              <span>
                <span className="skills__title">{title}</span>
                <span className="skills__subtitle">{subtitle}</span>
              </span>
              <FaAngleDown className="skills__arrow" aria-hidden="true" />
            </summary>

            <ul className="skills__list">
              {list.map((skill: string | { name: string; level: string }) => (
                typeof skill === 'string'
                  ? <li key={skill}>{skill}</li>
                  : <li key={skill.name}>{skill.name} ({skill.level}%)</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Skills;
