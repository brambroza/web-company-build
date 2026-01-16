
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Save, Eye } from 'lucide-react';
import Footer from '@/components/Footer';

const FooterManager = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    company_name: '',
    description: '',
    address: '',
    phone: '',
    email: '',
    facebook_url: '',
    twitter_url: '',
    linkedin_url: '',
    instagram_url: ''
  });

  useEffect(() => {
    fetchFooterSettings();
  }, []);

  const fetchFooterSettings = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('footer_settings')
        .select('*')
        .single();
      
      if (error && error.code !== 'PGRST116') throw error; // PGRST116 is "Row not found"

      if (data) {
        setFormData(data);
      }
    } catch (error) {
      console.error('Error fetching footer settings:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not load footer settings."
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
      
      // Remove ID from payload if it's null (for new insert)
      const payload = { ...formData, updated_at: new Date() };
      if (!payload.id) delete payload.id;

      const { data, error } = await supabase
        .from('footer_settings')
        .upsert(payload)
        .select()
        .single();

      if (error) throw error;

      setFormData(data);
      toast({
        title: "Success",
        description: "Footer settings updated successfully."
      });
    } catch (error) {
      console.error('Error saving footer settings:', error);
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
    <div className="space-y-8 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Footer Management</h1>
          <p className="text-gray-500 mt-1">Customize the site footer content and contact information.</p>
        </div>
        <Button onClick={handleSave} disabled={saving} className="bg-red-700 hover:bg-red-800">
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Changes
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Editor Form */}
        <div className="space-y-6">
          <Tabs defaultValue="company" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="company">Company</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="social">Social Media</TabsTrigger>
            </TabsList>

            <TabsContent value="company" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Company Details</CardTitle>
                  <CardDescription>Main identity information displayed in the footer.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company_name">Company Name</Label>
                    <Input 
                      id="company_name" 
                      name="company_name" 
                      value={formData.company_name} 
                      onChange={handleInputChange} 
                      placeholder="S.A. Tech & Supply"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">About / Description</Label>
                    <Textarea 
                      id="description" 
                      name="description" 
                      value={formData.description} 
                      onChange={handleInputChange} 
                      rows={4}
                      placeholder="Short description of the company..."
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="contact" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>How customers can reach you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="address">Physical Address</Label>
                    <Textarea 
                      id="address" 
                      name="address" 
                      value={formData.address} 
                      onChange={handleInputChange} 
                      placeholder="123 Street, City, Country"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleInputChange} 
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleInputChange} 
                        placeholder="contact@example.com"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="social" className="mt-4 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Social Media Links</CardTitle>
                  <CardDescription>Links to your social profiles (leave empty to hide).</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="facebook_url" className="flex items-center gap-2"><span className="text-blue-600">Facebook</span> URL</Label>
                    <Input 
                      id="facebook_url" 
                      name="facebook_url" 
                      value={formData.facebook_url} 
                      onChange={handleInputChange} 
                      placeholder="https://facebook.com/..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitter_url" className="flex items-center gap-2"><span className="text-sky-500">Twitter/X</span> URL</Label>
                    <Input 
                      id="twitter_url" 
                      name="twitter_url" 
                      value={formData.twitter_url} 
                      onChange={handleInputChange} 
                      placeholder="https://twitter.com/..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="linkedin_url" className="flex items-center gap-2"><span className="text-blue-700">LinkedIn</span> URL</Label>
                    <Input 
                      id="linkedin_url" 
                      name="linkedin_url" 
                      value={formData.linkedin_url} 
                      onChange={handleInputChange} 
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagram_url" className="flex items-center gap-2"><span className="text-pink-600">Instagram</span> URL</Label>
                    <Input 
                      id="instagram_url" 
                      name="instagram_url" 
                      value={formData.instagram_url} 
                      onChange={handleInputChange} 
                      placeholder="https://instagram.com/..."
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Live Preview */}
        <div className="space-y-4">
           <div className="flex items-center gap-2 text-gray-500 mb-2">
             <Eye size={18} />
             <span className="font-medium">Live Footer Preview</span>
           </div>
           <div className="border-4 border-dashed border-gray-200 rounded-xl overflow-hidden bg-gray-50">
             <div className="bg-white p-2 text-xs text-center border-b text-gray-400">
               Preview Mode - Links are disabled
             </div>
             {/* Pass form data to footer to force render it with current inputs */}
             <div className="pointer-events-none select-none">
                <Footer previewData={formData} />
             </div>
           </div>
           <p className="text-xs text-gray-500 text-center">
              Note: "Top Services" and "Featured Products" lists are pulled from your database automatically and cannot be edited here.
           </p>
        </div>
      </div>
    </div>
  );
};

export default FooterManager;
