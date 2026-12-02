import React, { useState } from 'react';

import { BiRightArrowAlt, BiZoomIn } from 'react-icons/bi';

import { useLanguage } from 'hooks/language';

import dataset from './dataset';
import galleryLabels from './galleryLabels';
import ProjectImage from './interface/ProjectImage';
import ModalProject from './ModalProject';
import ModalImage from './ModalProject/ModalImage';

const DESCRIPTION_LIMIT = 220;

function getDescriptionText(description: string) {
  if (description.length <= DESCRIPTION_LIMIT) return description;

  const cutoff = description.lastIndexOf(' ', DESCRIPTION_LIMIT);
  return `${description.slice(0, cutoff > 0 ? cutoff : DESCRIPTION_LIMIT)}…`;
}

const Portfolio: React.FC = () => {
  const { getLanguage } = useLanguage();
  const language = getLanguage();
  const data = dataset[language];
  const [projectId, setProjectId] = useState<string>();
  const [image, setImage] = useState<ProjectImage>();
  const project = data.projects.find(item => item.id === projectId);

  return (
    <section className="portfolio section" id="portfolio" tabIndex={-1}>
      <h2 className="section__title">{data.title}</h2>
      <p className="section__subtitle">
        <a href="https://github.com/EduardoFertigBastos?tab=repositories">
          {language === 'pt' ? 'Ver repositórios no GitHub' : 'View repositories on GitHub'}
        </a>
      </p>

      <div className="portfolio__container container">
        {data.projects.map(item => (
          <article key={item.id} className="portfolio__content grid">
            <button
              type="button"
              className="image-trigger portfolio__figure"
              aria-label={`${galleryLabels[language].enlarge}: ${item.title}. ${item.images[0].alt}`}
              aria-haspopup="dialog"
              onClick={() => setImage(item.images[0])}
            >
              <img src={item.images[0].src} alt={item.images[0].alt} className="portfolio__img" />
              <span className="image-trigger__zoom" aria-hidden="true"><BiZoomIn /></span>
            </button>
            <div className="portfolio__data">
              <h3 className="portfolio__title">{item.title}</h3>
              <p className="portfolio__description">{getDescriptionText(item.description)}</p>
              <button
                type="button"
                className="button button--flex button--small portfolio__button"
                aria-label={`${data.seemore}: ${item.title}`}
                aria-haspopup="dialog"
                onClick={() => setProjectId(item.id)}
              >
                {data.seemore}
                <BiRightArrowAlt className="button__icon" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
        {image && <ModalImage image={image} onClose={() => setImage(undefined)} />}
        {project && <ModalProject project={project} onClose={() => setProjectId(undefined)} />}
      </div>
    </section>
  );
};

export default Portfolio;
