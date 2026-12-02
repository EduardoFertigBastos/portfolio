const galleryLabels = {
  en: {
    gallery: 'Project screenshots',
    enlarge: 'Enlarge screenshot',
    close: 'Close',
    previous: 'Previous screenshot',
    next: 'Next screenshot',
    choose: 'Choose a screenshot',
    position: (index: number, total: number) => `Screenshot ${index + 1} of ${total}`,
  },
  pt: {
    gallery: 'Capturas de tela do projeto',
    enlarge: 'Ampliar captura de tela',
    close: 'Fechar',
    previous: 'Captura anterior',
    next: 'Próxima captura',
    choose: 'Escolher captura de tela',
    position: (index: number, total: number) => `Captura ${index + 1} de ${total}`,
  },
};

export default galleryLabels;
