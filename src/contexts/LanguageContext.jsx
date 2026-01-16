
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { supabase } from '@/lib/customSupabaseClient';

// Initialize with default values to prevent null reference errors
const LanguageContext = createContext({
  language: 'en',
  changeLanguage: () => {},
  t: (key) => key,
  loading: false,
  translations: {}
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Lazy initialization for localStorage
    return localStorage.getItem('app_language') || 'en';
  });
  const [translations, setTranslations] = useState({});
  const [loading, setLoading] = useState(true);

  // Load translations from Supabase
  useEffect(() => {
    const fetchTranslations = async () => {
      try {
        const { data, error } = await supabase.from('translations').select('*');
        
        if (error) {
           console.error('Error fetching translations:', error);
           return; 
        }
        
        const transMap = {};
        if (data) {
          data.forEach(item => {
            transMap[item.key] = {
              en: item.english_text || item.key,
              th: item.thai_text || item.english_text || item.key,
              jp: item.japanese_text || item.english_text || item.key
            };
          });
        }
        setTranslations(transMap);
      } catch (error) {
        console.error('Unexpected error fetching translations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTranslations();
  }, []);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('app_language', lang);
  };

  const t = (key, defaultText = '') => {
    if (!translations || !translations[key]) return defaultText || key;
    return translations[key][language] || translations[key]['en'] || defaultText || key;
  };

  const value = useMemo(() => ({
    language,
    changeLanguage,
    t,
    loading,
    translations
  }), [language, translations, loading]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
