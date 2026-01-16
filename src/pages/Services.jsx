
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/customSupabaseClient';
import ServiceCard from '@/components/ServiceCard';
import SEO from '@/components/SEO';
import { Loader2 } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase.from('site_services').select('*').order('created_at');
        if (data) setServices(data);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <>
      <SEO 
        defaultTitle="Our Services - S.A. Tech & Supply" 
        defaultDescription="Professional CNC machine services including repair, overhaul, retrofit, installation, and relocation." 
      />

      <div className="min-h-screen py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Expert Services</h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light">
              We provide comprehensive solutions for your industrial machinery needs, ensuring minimal downtime and maximum efficiency.
            </p>
          </motion.div>

          {loading ? (
             <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-red-700" />
             </div>
          ) : (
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
              
              {services.length === 0 && (
                <div className="col-span-full text-center py-20 bg-gray-50 rounded-xl">
                  <p className="text-gray-500">No services currently listed. Please check back later.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Services;
