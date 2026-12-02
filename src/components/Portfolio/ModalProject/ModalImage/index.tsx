import React, { useId } from 'react';

import ProjectImage from '../../interface/ProjectImage';
import ProjectDialog from '../ProjectDialog';

interface Props {
  onClose: () => void;
  image: ProjectImage;
}

const ModalImage: React.FC<Props> = ({ onClose, image }) => {
  const titleId = useId();

  return (
    <ProjectDialog labelledBy={titleId} onClose={onClose} image>
      <figure className="project-dialog__figure">
        <img src={image.src} alt={image.alt} />
        <figcaption id={titleId} className="visually-hidden">{image.alt}</figcaption>
      </figure>
    </ProjectDialog>
  );
};

export default ModalImage;
