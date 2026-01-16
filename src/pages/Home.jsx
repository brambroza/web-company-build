
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Settings, Truck, HelpCircle, Package, Layers } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import EditableText from '@/components/editor/EditableText';
import EditableContainer from '@/components/editor/EditableContainer';
import SEO from '@/components/SEO';
import Carousel from '@/components/Carousel';
import { useLanguage } from '@/contexts/LanguageContext';

const Home = () => {
  const [features, setFeatures] = useState([]);
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [parts, setParts] = useState([]);
  const { t } = useLanguage();
  
  // Map string icon names to components
  const iconMap = {
    'Wrench': Wrench,
    'Settings': Settings,
    'Truck': Truck
  };

  useEffect(() => {
    const fetchData = async () => {
      // Fetch Services
      const { data: servicesData } = await supabase
        .from('site_services')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (servicesData) {
        setServices(servicesData);
        // Also use services for features section temporarily if needed, 
        // but typically features are hardcoded or separate. 
        // Keeping original features logic for now.
        setFeatures(servicesData.slice(0, 3)); 
      }

      // Fetch Products & Parts
      const { data: productsData } = await supabase
        .from('site_products')
        .select('*')
        .order('created_at', { ascending: false });

      if (productsData) {
        setProducts(productsData.filter(p => p.category === 'product'));
        setParts(productsData.filter(p => p.category === 'part'));
      }
    };

    fetchData();
  }, []);

  const getIcon = (iconName) => {
    const IconComponent = iconMap[iconName] || HelpCircle;
    return <IconComponent className="text-red-700" size={32} />;
  };

  return (
    <>
      <SEO 
        defaultTitle="S.A. Tech & Supply - Home" 
        defaultDescription="Your trusted partner for CNC machine services, parts, and supplies." 
      />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <EditableContainer 
          id="home_hero_section" 
          className="relative overflow-hidden"
          defaultStyle={{ paddingTop: '160px', paddingBottom: '140px', backgroundColor: '#f9fafb' }}
        >
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] opacity-30 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center max-w-4xl mx-auto"
            >
              <EditableText 
                id="home_hero_label"
                as="span"
                defaultText={t('home.hero.label', "Industrial Excellence")}
                className="inline-block text-sm font-semibold tracking-wider text-red-700 uppercase mb-4"
              />
              <EditableText 
                id="home_hero_title"
                as="h1"
                defaultText={t('home.hero.title', "S.A. Tech & Supply")}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 tracking-tight leading-tight"
              />
              <EditableText 
                id="home_hero_desc"
                as="p"
                defaultText={t('home.hero.desc', "Your trusted partner for CNC machine services, parts, and supplies. We deliver excellence in repair, retrofit, and installation with precision.")}
                className="text-xl md:text-2xl text-gray-500 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
              />
              
              <div className="flex justify-center gap-4">
                <Link to="/services">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group bg-red-700 text-white px-8 py-4 rounded-lg font-medium text-lg inline-flex items-center gap-2 hover:bg-red-800 transition-all shadow-lg shadow-red-700/20"
                  >
                    <EditableText 
                       id="home_cta_button"
                       as="span"
                       defaultText={t('home.cta.explore', "Explore Services")}
                    />
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
                
                 <Link to="/about">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-lg font-medium text-lg inline-flex items-center gap-2 hover:bg-gray-50 transition-all hover:border-gray-300"
                  >
                    <span>{t('home.cta.about', 'About Us')}</span>
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </EditableContainer>

        {/* Dynamic Carousel Sections */}
        
        {/* Services Carousel */}
        {services.length > 0 && (
          <EditableContainer id="home_services_carousel" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8">
                <Wrench className="w-8 h-8 text-red-700" />
                <h2 className="text-3xl font-bold text-gray-900">{t('home.cta.featured_service', "Featured Services")}</h2>
              </div>
              <Carousel 
                items={services} 
                aspectRatio="aspect-[21/9] md:aspect-[2.4/1]" 
                linkPrefix="/services"
              />
            </div>
          </EditableContainer>
        )}

        {/* Products Carousel */}
        {products.length > 0 && (
          <EditableContainer id="home_products_carousel" className="py-20 bg-neutral-50">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8">
                <Package className="w-8 h-8 text-blue-600" />
                <h2 className="text-3xl font-bold text-gray-900">{t('home.cta.premium_equipment', "Premium Equipment")}</h2>
              </div>
              <Carousel 
                items={products} 
                aspectRatio="aspect-[16/9] md:aspect-[2.4/1]"
                linkPrefix="/products" 
              />
            </div>
          </EditableContainer>
        )}

        {/* Parts Carousel */}
        {parts.length > 0 && (
          <EditableContainer id="home_parts_carousel" className="py-20 bg-white">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3 mb-8">
                <Layers className="w-8 h-8 text-orange-500" />
                <h2 className="text-3xl font-bold text-gray-900">{t('home.cta.spareparts_accs', "Spare Parts & Accessories")} </h2>
              </div>
              <Carousel 
                items={parts} 
                aspectRatio="aspect-[16/9] md:aspect-[2.4/1]"
                linkPrefix="/products"
              />
            </div>
          </EditableContainer>
        )}


        {/* Features Grid Section (Original) */}
        <EditableContainer id="home_features_section" className="py-32 bg-gray-50" defaultStyle={{ paddingTop: '100px', paddingBottom: '120px' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <EditableText 
                id="home_features_title"
                as="h2"
                defaultText={t('home.features.title', "Why Choose Us")}
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight"
              />
              <EditableText 
                id="home_features_subtitle"
                as="p"
                defaultText={t('home.features.subtitle', "Comprehensive solutions tailored for your industrial success")}
                className="text-xl text-gray-500 max-w-2xl mx-auto font-light"
              />
            </motion.div>

            <div className="grid md:grid-cols-3 gap-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group p-8 rounded-2xl border border-gray-200 bg-white hover:border-red-100 hover:shadow-[0_8px_30px_rgb(185,28,28,0.06)] transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center mb-6 group-hover:bg-red-700 transition-colors duration-300">
                     {/* Dynamic icon logic or default */}
                     <div className="text-red-700 group-hover:text-white transition-colors">
                       {getIcon(feature.icon_name || 'Settings')}
                     </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </EditableContainer>

        {/* CTA Section */}
        <EditableContainer 
          id="home_bottom_cta_section"
          className="relative py-24"
          defaultStyle={{ paddingTop: '120px', paddingBottom: '120px', backgroundColor: '#18181b' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <EditableText 
                id="home_bottom_cta_title"
                as="h2"
                defaultText={t('home.bottom_cta.title', "Ready to Partner With Us?")}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight"
              />
              <EditableText 
                id="home_bottom_cta_desc"
                as="p"
                defaultText={t('home.bottom_cta.desc', "Contact us today to discuss your CNC machine service needs.")}
                className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto font-light"
              />
              <a href="mailto:satechandsupply@gmail.com">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-red-700 text-white px-10 py-5 rounded-lg font-semibold text-lg hover:bg-red-600 transition-all shadow-xl shadow-red-900/20 border border-transparent"
                >
                   {t('home.bottom_cta.button', "Get In Touch")}
                </motion.button>
              </a>
            </motion.div>
          </div>
        </EditableContainer>
      </div>
    </>
  );
};

export default Home;
