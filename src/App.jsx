import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Machines from '@/pages/Machines';
import ServicesPage from '@/pages/Services';
import ProductsPage from '@/pages/Products';
import About from '@/pages/About';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/SupabaseAuthContext';
import { VisualEditorProvider } from '@/contexts/VisualEditorContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { BrandingProvider } from '@/contexts/BrandingContext';
import EditorToolbar from '@/components/editor/EditorToolbar';
import Signup from '@/pages/Signup';

// Admin Imports
import AdminLayout from '@/layouts/AdminLayout';
import Login from '@/pages/admin/Login';
import Dashboard from '@/pages/admin/Dashboard';
import Services from '@/pages/admin/Services';
import Products from '@/pages/admin/Products';
import AboutContent from '@/pages/admin/AboutContent';
import VisualEditorPage from '@/pages/admin/VisualEditorPage';
import SeoManager from '@/pages/admin/SeoManager';
import FooterManager from '@/pages/admin/FooterManager';
import Translations from '@/pages/admin/Translations';
import BrandingManager from '@/pages/admin/BrandingManager';
import ProtectedAdminRoute from '@/components/ProtectedAdminRoute';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <VisualEditorProvider>
          <BrandingProvider>
            <Router>
              <div className="min-h-screen bg-neutral-50 font-sans text-gray-900 flex flex-col">
                <EditorToolbar />
                <div className="flex-grow">
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
                    <Route path="/services" element={<><Navbar /><ServicesPage /><Footer /></>} />
                    <Route path="/products" element={<><Navbar /><ProductsPage /><Footer /></>} />
                    <Route path="/machines" element={<><Navbar /><Machines /><Footer /></>} />
                    <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
                    <Route path="/signup" element={<Signup />} />

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<Login />} />
                    <Route path="/admin" element={
                      <ProtectedAdminRoute>
                        <AdminLayout />
                      </ProtectedAdminRoute>
                    }>
                      <Route index element={<Dashboard />} />
                      <Route path="services" element={<Services />} />
                      <Route path="products" element={<Products />} />
                      <Route path="about" element={<AboutContent />} />
                      <Route path="editor" element={<VisualEditorPage />} />
                      <Route path="seo" element={<SeoManager />} />
                      <Route path="footer" element={<FooterManager />} />
                      <Route path="translations" element={<Translations />} />
                      <Route path="branding" element={<BrandingManager />} />
                    </Route>
                  </Routes>
                </div>
                <Toaster />
              </div>
            </Router>
          </BrandingProvider>
        </VisualEditorProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;