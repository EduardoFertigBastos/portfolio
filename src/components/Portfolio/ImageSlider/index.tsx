import React, { useState } from 'react';

import { BiZoomIn } from 'react-icons/bi';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

import { useLanguage } from 'hooks/language';

import galleryLabels from '../galleryLabels';
import ProjectImage from '../interface/ProjectImage';
import ModalImage from '../ModalProject/ModalImage';

interface Props {
  slides: ProjectImage[];
}

const ImageSlider: React.FC<Props> = ({ slides }) => {
  const { getLanguage } = useLanguage();
  const labels = galleryLabels[getLanguage()];
  const [current, setCurrent] = useState(0);
  const [isImageOpen, setIsImageOpen] = useState(false);
  const image = slides[current];

  function move(direction: number) {
    setCurrent(index => (index + direction + slides.length) % slides.length);
  }

  if (!image) return null;

  return (
    <div className="project-gallery" role="group" aria-label={labels.gallery}>
      <button
        type="button"
        className="image-trigger"
        aria-label={`${labels.enlarge}: ${image.alt}`}
        aria-haspopup="dialog"
        onClick={() => setIsImageOpen(true)}
      >
        <img src={image.src} alt={image.alt} />
        <span className="image-trigger__zoom" aria-hidden="true"><BiZoomIn /></span>
      </button>
      <p className="project-gallery__caption" role="status" aria-atomic="true">
        {labels.position(current, slides.length)}. {image.alt}
      </p>
      {slides.length > 1 && (
        <>
          <div className="project-gallery__arrows">
            <button type="button" className="icon-button" aria-label={labels.previous} onClick={() => move(-1)}>
              <IoIosArrowBack aria-hidden="true" />
            </button>
            <button type="button" className="icon-button" aria-label={labels.next} onClick={() => move(1)}>
              <IoIosArrowForward aria-hidden="true" />
            </button>
          </div>
          <div className="project-gallery__steps" role="group" aria-label={labels.choose}>
            {slides.map(({ src }, index) => (
              <button
                key={src}
                type="button"
                className="project-gallery__step"
                aria-label={labels.position(index, slides.length)}
                aria-current={index === current ? 'true' : undefined}
                onClick={() => setCurrent(index)}
              >
                <span aria-hidden="true">{index + 1}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {isImageOpen && <ModalImage image={image} onClose={() => setIsImageOpen(false)} />}
    </div>
  );
};

export default ImageSlider;
