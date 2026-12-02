import React, { useId } from 'react';

import ImageSlider from '../ImageSlider';
import ProjectImage from '../interface/ProjectImage';
import Skill from '../interface/Skill';

import ProjectDialog from './ProjectDialog';

interface Props {
  onClose: () => void;
  project: {
    title: string;
    description: string;
    images: ProjectImage[];
    skills: Skill[];
  };
}

const ModalProject: React.FC<Props> = ({ onClose, project }) => {
  const titleId = useId();

  return (
    <ProjectDialog labelledBy={titleId} onClose={onClose}>
      <div className="project-dialog__content">
        <h2 id={titleId}>{project.title}</h2>
        {project.description.split('\n\n').map(paragraph => paragraph.trim()).filter(Boolean).map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <ImageSlider slides={project.images} />
        {/* Safari needs an explicit list role when CSS removes the markers. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul className="project-dialog__skills" role="list">
          {project.skills.map(({ icon: Icon, name }) => (
            <li key={name}>
              <Icon aria-hidden="true" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </ProjectDialog>
  );
};

export default ModalProject;
