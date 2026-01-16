
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '@/components/ServiceCard';
import { supabase } from '@/lib/customSupabaseClient';
import SEO from '@/components/SEO';

const Machines = () => {
  const [services, setServices] = useState([]);
  const [products, setProducts] = useState([]);
  const [parts, setParts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      // Fetch Services
      const { data: servicesData } = await supabase.from('site_services').select('*').order('created_at');
      if (servicesData) setServices(servicesData);

      // Fetch Products & Parts
      const { data: productsData } = await supabase.from('site_products').select('*').order('created_at');
      if (productsData) {
        setProducts(productsData.filter(item => item.category === 'product'));
        setParts(productsData.filter(item => item.category === 'part'));
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <SEO 
        defaultTitle="Our Services - S.A. Tech & Supply" 
        defaultDescription="Explore our comprehensive CNC machine services including repair, overhaul & retrofit, installation & transportation. We also offer quality products and spare parts." 
      />

      <div className="min-h-screen py-12">
        {/* Service Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-red-700 mb-4">Service</h1>
            <p className="text-gray-600 text-lg">Giving service as partner</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                title={service.title}
                subtitle={service.subtitle}
                image={service.image_url}
                description={service.description}
                index={index} 
              />
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-red-700 mb-4">Our Products</h2>
            <p className="text-gray-600 text-lg">Our Supplies</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="h-64 bg-gray-200 flex items-center justify-center">
                  <img className="w-full h-full object-cover" alt={product.title} src={product.image_url || "https://images.unsplash.com/photo-1612758456015-3d41b5d04c8b"} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-red-700 mb-2">{product.title}</h3>
                  <p className="text-gray-700 font-medium mb-3">{product.subtitle}</p>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Parts Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-red-700 mb-4">Parts</h2>
            <p className="text-gray-600 text-lg">Available In Many Brands</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {parts.map((part, index) => (
              <motion.div
                key={part.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="h-64 bg-gray-200 flex items-center justify-center p-8">
                  <img className="w-full h-full object-contain" alt={part.title} src={part.image_url || "https://images.unsplash.com/photo-1699149747838-9598e6d6b4fd"} />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-red-700 mb-2">{part.title}</h3>
                  <p className="text-gray-700 font-medium mb-3">{part.subtitle}</p>
                  {part.brands && part.brands.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3">
                      {part.brands.map((brand, i) => (
                        <span key={i} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">
                          {brand}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-gray-600">{part.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Machines;
