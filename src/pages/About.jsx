
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Award, Zap } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import SEO from '@/components/SEO';
import { useLanguage } from '@/contexts/LanguageContext';


const About = () => { 
  const [content, setContent] = useState({ intro: '', history: '' });
  const { t } = useLanguage();

  // Static values for now as per design
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To provide exceptional CNC machine services and parts, building lasting partnerships with our clients through reliability and expertise.'
    },
    {
      icon: Users,
      title: 'Partnership Approach',
      description: 'We believe in giving service as partners, working collaboratively with our clients to understand and meet their unique needs.'
    },
    {
      icon: Award,
      title: 'Quality Commitment',
      description: 'We maintain the highest standards in every service we provide, from repairs to installations, ensuring guaranteed satisfaction.'
    },
    {
      icon: Zap,
      title: 'Technical Excellence',
      description: 'Our team of experienced technicians brings deep expertise across all major CNC brands and technologies.'
    }
  ];

  useEffect(() => {
    const fetchContent = async () => {
      const { data: introData } = await supabase.from('site_content').select('content').eq('key', 'about_intro').single();
      const { data: historyData } = await supabase.from('site_content').select('content').eq('key', 'about_history').single();
      
      setContent({
        intro: introData?.content?.text || '',
        history: historyData?.content?.text || ''
      });
    };
    fetchContent();
  }, []);

  return (
    <>
      <SEO 
        defaultTitle="About Us - S.A. Tech & Supply" 
        defaultDescription="Learn about our mission, history, and commitment to excellence in CNC machine services." 
      />

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-red-700 to-red-800 py-20 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                About S.A. Tech & Supply
              </h1>
              <p className="text-xl md:text-2xl text-red-100 max-w-3xl mx-auto">
                Your trusted partner in CNC machine services and solutions
              </p>
            </motion.div>
          </div>
        </section>

        {/* Company Introduction */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-6">
                {t('home.cta.companyanme', 'Who We Are')}
                </h2>
                {content.intro ? (
                  content.intro.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-gray-700 text-lg mb-4">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-gray-700 text-lg mb-4">Loading content...</p>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="rounded-xl overflow-hidden shadow-2xl">
                  <img className="w-full h-96 object-cover" alt="S.A. Tech & Supply facility" src="https://images.unsplash.com/photo-1685302822454-6a5f3c329678" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-4">
                Our Values & Approach
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                The principles that guide our work and relationships with clients
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="bg-red-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                    <value.icon className="text-red-700" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-red-700 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-700">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* History & Background */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-red-700 mb-6">
                Our Background
              </h2>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 md:p-12 rounded-xl shadow-lg"
              >
                {content.history ? (
                  content.history.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-gray-700 text-lg mb-6 last:mb-0">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-gray-700 text-lg mb-6">Loading history...</p>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-red-700 to-red-800 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Let's Work Together
              </h2>
              <p className="text-red-100 text-lg mb-8 max-w-2xl mx-auto">
                Experience the difference of working with a true partner in CNC services
              </p>
              <a href="mailto:satechandsupply@gmail.com">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-red-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg"
                >
                  Contact Us Today
                </motion.button>
              </a>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
