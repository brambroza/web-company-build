
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { Loader2, Save, Image as ImageIcon, LayoutTemplate } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import { useBranding } from '@/contexts/BrandingContext';

const BrandingManager = () => {
  const { refreshBranding } = useBranding();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    logo_url: '',
    header_title: 'S.A. Tech & Supply',
    company_name: 'S.A. Tech & Supply'
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('branding_settings')
        .select('*')
        .limit(1)
        .maybeSingle();
      
      if (error) throw error;

      if (data) {
        setFormData(data);
      }
    } catch (error) {
      console.error('Error fetching branding settings:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not load branding settings."
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      const payload = { ...formData, updated_at: new Date() };
      // If we don't have an ID yet, remove it so Postgres generates it
      if (!payload.id) delete payload.id;

      const { data, error } = await supabase
        .from('branding_settings')
        .upsert(payload)
        .select()
        .single();

      if (error) throw error;

      setFormData(data);
      refreshBranding(); // Update global context immediately
      
      toast({
        title: "Success",
        description: "Branding settings updated successfully."
      });
    } catch (error) {
      console.error('Error saving branding settings:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 justify-center items-center">
        <Loader2 className="animate-spin h-8 w-8 text-red-700" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <LayoutTemplate className="w-8 h-8 text-red-700" />
          Branding Manager
        </h1>
        <p className="text-gray-500 mt-1">Manage your website's logo, header title, and brand identity.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Settings Form */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Logo Settings</CardTitle>
              <CardDescription>Upload your company logo. Transparent PNG is recommended.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Current Logo</Label>
                <div className="p-6 border-2 border-dashed border-gray-200 rounded-lg bg-gray-50 flex items-center justify-center min-h-[160px]">
                  {formData.logo_url ? (
                    <img 
                      src={formData.logo_url} 
                      alt="Current Logo" 
                      className="max-h-24 w-auto object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-gray-400">
                      <ImageIcon className="w-10 h-10 mb-2 opacity-50" />
                      <span className="text-sm">No logo uploaded</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Upload New Logo</Label>
                <div className="border rounded-lg p-4 bg-white">
                  <ImageUpload 
                    currentImage={formData.logo_url}
                    onUploadComplete={(url) => setFormData(prev => ({ ...prev, logo_url: url }))}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Supported formats: PNG, JPG, WEBP. Max size: 2MB. Recommended height: 60-80px.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Header & Text Settings</CardTitle>
              <CardDescription>Customize the text displayed in the navigation bar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="header_title">Header Title</Label>
                <Input 
                  id="header_title" 
                  name="header_title" 
                  value={formData.header_title} 
                  onChange={handleInputChange} 
                  placeholder="e.g. S.A. Tech & Supply"
                />
                <p className="text-xs text-gray-500">
                  This text is displayed if no logo is uploaded, or next to the logo on larger screens.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="company_name">Official Company Name</Label>
                <Input 
                  id="company_name" 
                  name="company_name" 
                  value={formData.company_name} 
                  onChange={handleInputChange} 
                  placeholder="e.g. S.A. Tech and Supply Co., Ltd."
                />
                <p className="text-xs text-gray-500">Used in footers and legal sections.</p>
              </div>
            </CardContent>
            <CardFooter className="bg-gray-50 border-t p-4 flex justify-end">
              <Button onClick={handleSave} disabled={saving} className="bg-red-700 hover:bg-red-800">
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Save Branding Settings
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Live Preview */}
        <div className="space-y-6">
          <Card className="bg-white overflow-hidden shadow-lg border-gray-200">
            <CardHeader className="bg-gray-50 border-b pb-4">
              <CardTitle className="text-base font-semibold text-gray-700">Navbar Preview</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
               {/* Simulation of Navbar */}
               <div className="w-full bg-white/95 border-b border-gray-200 p-4">
                  <div className="flex justify-between items-center h-12">
                     <div className="flex items-center gap-3">
                        {formData.logo_url && (
                           <img 
                              src={formData.logo_url} 
                              alt="Logo Preview" 
                              className="h-8 w-auto object-contain" 
                            />
                        )}
                        <span className="font-bold text-gray-900 text-lg">
                           {formData.header_title || 'Header Title'}
                        </span>
                     </div>
                     <div className="flex gap-4">
                        <div className="h-2 w-16 bg-gray-200 rounded"></div>
                        <div className="h-2 w-16 bg-gray-200 rounded"></div>
                        <div className="h-2 w-16 bg-gray-200 rounded"></div>
                     </div>
                  </div>
               </div>
               <div className="p-6 bg-gray-100 min-h-[120px] flex items-center justify-center text-gray-400 text-sm">
                  Content Area
               </div>
            </CardContent>
          </Card>

          <Card className="bg-neutral-900 overflow-hidden shadow-lg">
            <CardHeader className="border-b border-gray-800 pb-4">
              <CardTitle className="text-base font-semibold text-gray-300">Footer Preview</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
               <div className="text-white space-y-4">
                  <h3 className="text-lg font-bold">{formData.company_name || 'Company Name'}</h3>
                  <div className="h-2 w-3/4 bg-gray-700 rounded opacity-50"></div>
                  <div className="h-2 w-1/2 bg-gray-700 rounded opacity-50"></div>
                  <div className="pt-4 border-t border-gray-800 mt-4 text-xs text-gray-500">
                     © {new Date().getFullYear()} {formData.company_name}. All rights reserved.
                  </div>
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BrandingManager;
