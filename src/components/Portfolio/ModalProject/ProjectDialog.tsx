import React, { PropsWithChildren, useLayoutEffect, useRef } from 'react';

import { AiOutlineClose } from 'react-icons/ai';

import { useLanguage } from 'hooks/language';

import galleryLabels from '../galleryLabels';

interface Props {
  labelledBy: string;
  onClose: () => void;
  image?: boolean;
}

const ProjectDialog: React.FC<PropsWithChildren<Props>> = ({ labelledBy, onClose, image, children }) => {
  const { getLanguage } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startedOnBackdrop = useRef(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    dialog.showModal();
    return () => { dialog.close(); };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`project-dialog${image ? ' project-dialog--image' : ''}`}
      aria-labelledby={labelledBy}
      onCancel={event => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
      onPointerDown={event => {
        startedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onPointerUp={event => {
        if (startedOnBackdrop.current && event.target === event.currentTarget) onClose();
        startedOnBackdrop.current = false;
      }}
    >
      <div className="project-dialog__body">
        <div className="project-dialog__close">
          <button
            type="button"
            className="icon-button"
            aria-label={galleryLabels[getLanguage()].close}
            onClick={onClose}
          >
            <AiOutlineClose aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
};

export default ProjectDialog;
