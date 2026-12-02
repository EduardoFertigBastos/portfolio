import React, { PropsWithChildren, createContext, useContext, useState } from 'react';


type Language = 'en' | 'pt';

interface LangContextData {
  language: Language;
  getLanguage(): Language;
  setLanguage(lang: Language): void;
}

const LangContext = createContext<LangContextData>({} as LangContextData);

export const LangProvider: React.FC<PropsWithChildren<{}>> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <LangContext.Provider
      value={{ language, getLanguage: () => language, setLanguage }}
    >
      {children}
    </LangContext.Provider>
  );
};

export function useLanguage(): LangContextData {
  const context = useContext(LangContext);

  if (!context) throw new Error('useLanguage must be used within an LangProvider');

  return context;
}
