
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  ChevronRight,
  Loader2
} from 'lucide-react';

const Footer = ({ previewData }) => {
  const [settings, setSettings] = useState(null);
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    if (previewData) {
      setSettings(previewData);
      setLoading(false);
      fetchAuxData();
      return;
    }
    fetchData();
  }, [previewData]);

  const fetchAuxData = async () => {
    // Fetch Services (Limit 5)
    const { data: servicesData } = await supabase
      .from('site_services')
      .select('id, title')
      .limit(5)
      .order('created_at', { ascending: true });
    
    if (servicesData) setServices(servicesData);

    // Fetch Products (Limit 5)
    const { data: productsData } = await supabase
      .from('site_products')
      .select('id, title')
      .limit(5)
      .order('created_at', { ascending: true });
      
    if (productsData) setProducts(productsData);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data: footerData } = await supabase
        .from('footer_settings')
        .select('*')
        .single();
      
      if (footerData) setSettings(footerData);
      
      await fetchAuxData();

    } catch (error) {
      console.error('Error fetching footer data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !previewData) {
    return (
      <footer className="bg-gray-50 border-t border-gray-200 py-12">
        <div className="flex justify-center">
          <Loader2 className="animate-spin text-gray-400" />
        </div>
      </footer>
    );
  }

  const currentYear = new Date().getFullYear();
  const data = previewData || settings || {};

  return (
    <footer className="bg-neutral-900 text-gray-300 pt-16 pb-8 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Company Info */}
          <div className="space-y-6">
            <h3 className="text-white text-xl font-bold tracking-tight">
              {data.company_name || 'S.A. Tech & Supply'}
            </h3>
            <p className="text-gray-400 leading-relaxed">
              {data.description || 'Professional CNC Machine Services & Parts.'}
            </p>
            <div className="flex space-x-4">
              {data.facebook_url && (
                <a href={data.facebook_url} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
                  <Facebook size={20} />
                </a>
              )}
              {data.twitter_url && (
                <a href={data.twitter_url} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
                  <Twitter size={20} />
                </a>
              )}
              {data.linkedin_url && (
                <a href={data.linkedin_url} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
                  <Linkedin size={20} />
                </a>
              )}
              {data.instagram_url && (
                <a href={data.instagram_url} target="_blank" rel="noopener noreferrer" className="hover:text-red-500 transition-colors">
                  <Instagram size={20} />
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Sitemap & Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">{t('footer.quick_links', 'Quick Links')}</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-red-500 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {t('nav.home', 'Home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-red-500 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {t('nav.about', 'About Us')}
                </Link>
              </li>
              <li>
                <Link to="/machines" className="hover:text-red-500 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {t('nav.machines', 'Machines')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-red-500 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {t('nav.services', 'All Services')}
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-red-500 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {t('nav.products', 'Products & Parts')}
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-red-500 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {t('nav.admin_login', 'Staff Login')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services & Products */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">{t('footer.offerings', 'Our Offerings')}</h4>
            <div className="space-y-6">
              <div>
                <h5 className="text-gray-500 font-medium mb-3 uppercase text-xs tracking-wider">{t('nav.services', 'Top Services')}</h5>
                <ul className="space-y-2">
                  {services.length > 0 ? services.map(service => (
                    <li key={service.id}>
                      <Link to="/services" className="hover:text-white transition-colors block truncate">
                        {service.title}
                      </Link>
                    </li>
                  )) : (
                    <li className="text-gray-500 italic">No services listed</li>
                  )}
                </ul>
              </div>
              <div>
                <h5 className="text-gray-500 font-medium mb-3 uppercase text-xs tracking-wider">{t('nav.products', 'Featured Products')}</h5>
                <ul className="space-y-2">
                  {products.length > 0 ? products.map(product => (
                    <li key={product.id}>
                      <Link to="/products" className="hover:text-white transition-colors block truncate">
                        {product.title}
                      </Link>
                    </li>
                  )) : (
                    <li className="text-gray-500 italic">No products listed</li>
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6">{t('footer.contact', 'Contact Us')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-red-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{data.address || 'Address not set'}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-red-500 shrink-0" />
                <a href={`tel:${data.phone}`} className="hover:text-white transition-colors">
                  {data.phone || 'Phone not set'}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-red-500 shrink-0" />
                <a href={`mailto:${data.email}`} className="hover:text-white transition-colors break-all">
                  {data.email || 'Email not set'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {currentYear} {data.company_name}. {t('footer.rights', 'All rights reserved.')}
          </p>
          <div className="flex space-x-6 text-xs text-gray-500">
            <Link to="#" className="hover:text-white transition-colors">{t('footer.privacy', 'Privacy Policy')}</Link>
            <Link to="#" className="hover:text-white transition-colors">{t('footer.terms', 'Terms of Service')}</Link>
            <Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
