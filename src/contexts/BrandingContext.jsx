
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/lib/customSupabaseClient';

const BrandingContext = createContext({
  logoUrl: '',
  headerTitle: 'S.A. Tech & Supply',
  companyName: 'S.A. Tech & Supply',
  loading: true,
  refreshBranding: () => {}
});

export const useBranding = () => useContext(BrandingContext);

export const BrandingProvider = ({ children }) => {
  const [logoUrl, setLogoUrl] = useState('');
  const [headerTitle, setHeaderTitle] = useState('S.A. Tech & Supply');
  const [companyName, setCompanyName] = useState('S.A. Tech & Supply');
  const [loading, setLoading] = useState(true);

  const fetchBranding = async () => {
    try {
      const { data, error } = await supabase
        .from('branding_settings')
        .select('*')
        .limit(1)
        .maybeSingle();
      
      if (data) {
        setLogoUrl(data.logo_url || '');
        setHeaderTitle(data.header_title || 'S.A. Tech & Supply');
        setCompanyName(data.company_name || 'S.A. Tech & Supply');
      }
    } catch (error) {
      console.error('Error fetching branding:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBranding();
  }, []);

  return (
    <BrandingContext.Provider value={{
      logoUrl,
      headerTitle,
      companyName,
      loading,
      refreshBranding: fetchBranding
    }}>
      {children}
    </BrandingContext.Provider>
  );
};
