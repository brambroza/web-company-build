
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/customSupabaseClient';
import SEO from '@/components/SEO';
import { Loader2, Package, Settings } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Products = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase.from('site_products').select('*').order('created_at');
        if (data) setItems(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const products = items.filter(item => item.category === 'product');
  const parts = items.filter(item => item.category === 'part');

  const ProductCard = ({ item, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <div className="h-64 bg-gray-50 flex items-center justify-center p-8 group-hover:bg-gray-100/50 transition-colors">
         {item.image_url ? (
            <img className="w-full h-full object-contain mix-blend-multiply" alt={item.title} src={item.image_url} />
         ) : (
            <Package className="h-16 w-16 text-gray-300" />
         )}
      </div>
      <div className="p-6">
        <div className="mb-4">
             {item.brands && item.brands.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {item.brands.map((brand, i) => (
                    <span key={i} className="bg-red-50 text-red-700 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {brand}
                    </span>
                  ))}
                </div>
              )}
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-red-700 transition-colors mb-1">{item.title}</h3>
            <p className="text-sm font-medium text-gray-500">{item.subtitle}</p>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{item.description}</p>
      </div>
    </motion.div>
  );

  return (
    <>
      <SEO 
        defaultTitle="Products & Parts - S.A. Tech & Supply" 
        defaultDescription="Browse our catalog of high-quality industrial products and spare parts for CNC machines." 
      />

      <div className="min-h-screen py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Catalog</h1>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light">
              High-quality equipment and authentic spare parts to keep your operations running smoothly.
            </p>
          </motion.div>

          {loading ? (
             <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-red-700" />
             </div>
          ) : (
            <Tabs defaultValue="all" className="w-full">
              <div className="flex justify-center mb-10">
                <TabsList className="grid w-full max-w-md grid-cols-3">
                    <TabsTrigger value="all">All Items</TabsTrigger>
                    <TabsTrigger value="products">Equipment</TabsTrigger>
                    <TabsTrigger value="parts">Spare Parts</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="all" className="mt-0">
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <ProductCard key={item.id} item={item} index={index} />
                    ))}
                 </div>
              </TabsContent>
              
              <TabsContent value="products" className="mt-0">
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((item, index) => (
                        <ProductCard key={item.id} item={item} index={index} />
                    ))}
                    {products.length === 0 && <div className="col-span-full text-center py-10 text-gray-500">No equipment found.</div>}
                 </div>
              </TabsContent>

              <TabsContent value="parts" className="mt-0">
                 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {parts.map((item, index) => (
                        <ProductCard key={item.id} item={item} index={index} />
                    ))}
                     {parts.length === 0 && <div className="col-span-full text-center py-10 text-gray-500">No parts found.</div>}
                 </div>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </div>
    </>
  );
};

export default Products;
