
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from '@/components/ui/label';
import { toast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Globe, AlertCircle, CheckCircle2, MoreHorizontal, Layout, BarChart3, Save } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import { cn } from '@/lib/utils';

const SeoManager = () => {
  const [selectedPagePath, setSelectedPagePath] = useState('/');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const baseUrl = window.location.origin;
  const [formData, setFormData] = useState({
    meta_title: '',
    meta_description: '',
    keywords: '',
    og_title: '',
    og_description: '',
    og_image: '',
    og_type: 'website',
    schema_type: 'WebSite',
    schema_data: '{}'
  });

  const availablePages = [
    { path: '/', name: 'Home' },
    { path: '/about', name: 'About Us' },
    { path: '/machines', name: 'Machines & Services' },
    { path: '/services', name: 'Services List' },
    { path: '/products', name: 'Products & Parts' },
    { path: '/contact', name: 'Contact' },
    { path: '/admin/login', name: 'Admin Login' }
  ];

  useEffect(() => {
    fetchSeoData(selectedPagePath);
  }, [selectedPagePath]);

  const fetchSeoData = async (path) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('seo_settings')
        .select('*')
        .eq('page_path', path)
        .single();

      if (data) {
        setFormData({
          meta_title: data.meta_title || '',
          meta_description: data.meta_description || '',
          keywords: data.keywords || '',
          og_title: data.og_title || '',
          og_description: data.og_description || '',
          og_image: data.og_image || '',
          og_type: data.og_type || 'website',
          schema_type: data.schema_type || 'WebSite',
          schema_data: typeof data.schema_data === 'string'
            ? data.schema_data
            : JSON.stringify(data.schema_data || {}, null, 2)
        });
      } else {
        // Reset defaults
        setFormData({
          meta_title: '',
          meta_description: '',
          keywords: '',
          og_title: '',
          og_description: '',
          og_image: '',
          og_type: 'website',
          schema_type: 'WebSite',
          schema_data: '{}'
        });
      }
    } catch (error) {
      console.error('Error fetching SEO data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      let parsedSchema = {};
      try {
        parsedSchema = JSON.parse(formData.schema_data);
      } catch (e) {
        toast({
          variant: "destructive",
          title: "Invalid JSON",
          description: "Schema data must be valid JSON."
        });
        setSaving(false);
        return;
      }

      const payload = {
        page_path: selectedPagePath,
        meta_title: formData.meta_title,
        meta_description: formData.meta_description,
        keywords: formData.keywords,
        og_title: formData.og_title,
        og_description: formData.og_description,
        og_image: formData.og_image,
        og_type: formData.og_type,
        schema_type: formData.schema_type,
        schema_data: parsedSchema,
        updated_at: new Date()
      };

      const { error } = await supabase
        .from('seo_settings')
        .upsert(payload, { onConflict: 'page_path' });

      if (error) throw error;

      toast({
        title: "SEO Settings Saved",
        description: `Settings for ${selectedPagePath} updated successfully.`
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: error.message
      });
    } finally {
      setSaving(false);
    }
  };

  const calculateScore = () => {
    let score = 0;
    let total = 6; // Total check points
    let recommendations = [];

    // 1. Meta Title Length (50-60 ideal)
    if (formData.meta_title?.length >= 50 && formData.meta_title?.length <= 60) {
      score += 1;
    } else if (formData.meta_title?.length > 0) {
      score += 0.5;
      recommendations.push("Meta title length should optimally be between 50-60 characters.");
    } else {
      recommendations.push("Meta title is missing.");
    }

    // 2. Meta Description Length (150-160 ideal)
    if (formData.meta_description?.length >= 150 && formData.meta_description?.length <= 160) {
      score += 1;
    } else if (formData.meta_description?.length > 0) {
      score += 0.5;
      recommendations.push("Meta description length should optimally be between 150-160 characters.");
    } else {
      recommendations.push("Meta description is missing.");
    }

    // 3. Keywords
    if (formData.keywords?.length > 0) {
      score += 1;
    } else {
      recommendations.push("Add at least one keyword for better discoverability.");
    }

    // 4. OG Image
    if (formData.og_image) {
      score += 1;
    } else {
      recommendations.push("Add an Open Graph (Social) image for link previews.");
    }

    // 5. Schema
    if (formData.schema_type && formData.schema_data && formData.schema_data !== '{}') {
      score += 1;
    } else {
      recommendations.push("Configure Structured Data (Schema) to help search engines understand content.");
    }

    // 6. Social Data Consistency
    if (formData.og_title && formData.og_description) {
      score += 1;
    } else {
      recommendations.push("Complete Open Graph title and description for social media.");
    }

    return {
      value: Math.round((score / total) * 100),
      recommendations
    };
  };

  const { value: score, recommendations } = calculateScore();

  const getLengthColor = (current, min, max) => {
    if (!current) return 'text-gray-400';
    if (current >= min && current <= max) return 'text-green-600 font-medium';
    return 'text-orange-500 font-medium';
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border shadow-sm">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-red-700" />
            SEO Management
          </h1>
          <p className="text-gray-500 text-sm mt-1">Optimize your site for search engines and social media.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-full md:w-64">
            <Label className="text-xs text-gray-400 mb-1 block">Editing Page:</Label>
            <Select value={selectedPagePath} onValueChange={setSelectedPagePath}>
              <SelectTrigger>
                <SelectValue placeholder="Select a page" />
              </SelectTrigger>
              <SelectContent>
                {availablePages.map(page => (
                  <SelectItem key={page.path} value={page.path}>
                    {page.name} <span className="text-gray-400 text-xs ml-1">({page.path})</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="pt-5">
            <Button onClick={handleSave} disabled={saving} className="bg-red-700 hover:bg-red-800 gap-2">
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Main Editor Column */}
        <div className="lg:col-span-8 space-y-6">
          <Tabs defaultValue="meta" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-100 p-1">
              <TabsTrigger value="meta" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Meta Tags</TabsTrigger>
              <TabsTrigger value="social" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Social Media</TabsTrigger>
              <TabsTrigger value="schema" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Structured Data</TabsTrigger>
            </TabsList>

            {/* Meta Tags Tab */}
            <TabsContent value="meta" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Search Engine Listing</CardTitle>
                  <CardDescription>Configure how your page appears in Google search results.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label>Meta Title</Label>
                      <span className={`text-xs ${getLengthColor(formData.meta_title?.length, 50, 60)}`}>
                        {formData.meta_title?.length || 0} / 60 (Target: 50-60)
                      </span>
                    </div>
                    <Input
                      value={formData.meta_title}
                      onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                      placeholder="Page Title | Brand Name"
                      className={cn(
                        formData.meta_title?.length > 60 && "border-orange-300 focus:ring-orange-200"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label>Meta Description</Label>
                      <span className={`text-xs ${getLengthColor(formData.meta_description?.length, 150, 160)}`}>
                        {formData.meta_description?.length || 0} / 160 (Target: 150-160)
                      </span>
                    </div>
                    <Textarea
                      value={formData.meta_description}
                      onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                      placeholder="Brief summary of the page content..."
                      rows={4}
                      className={cn(
                        formData.meta_description?.length > 160 && "border-orange-300 focus:ring-orange-200"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Keywords</Label>
                    <Input
                      value={formData.keywords}
                      onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                      placeholder="cnc, repair, machine tools (comma separated)"
                    />
                    <p className="text-xs text-gray-500">Separate keywords with commas.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Social Media Tab */}
            <TabsContent value="social" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Open Graph Settings</CardTitle>
                  <CardDescription>Control how your content appears when shared on Facebook, Twitter, LinkedIn.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label>OG Type</Label>
                    <select
                      className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                      value={formData.og_type}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          og_type: e.target.value,
                        }))
                      }
                    >
                      <option value="website">Website</option>
                      <option value="article">Article</option>
                      <option value="product">Product</option>
                      <option value="profile">Profile</option>
                    </select>
                  </div>





                  <div className="space-y-2">
                    <Label>Social Title</Label>
                    <div className="flex gap-2">
                      <Input
                        value={formData.og_title}
                        onChange={(e) => setFormData({ ...formData, og_title: e.target.value })}
                        placeholder="Engaging title for social media"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        title="Copy from Meta Title"
                        onClick={() => setFormData(prev => ({ ...prev, og_title: prev.meta_title }))}
                      >
                        <Layout className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Social Description</Label>
                    <div className="flex gap-2">
                      <Textarea
                        value={formData.og_description}
                        onChange={(e) => setFormData({ ...formData, og_description: e.target.value })}
                        placeholder="Compelling description to encourage clicks"
                        rows={3}
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-auto"
                        title="Copy from Meta Description"
                        onClick={() => setFormData(prev => ({ ...prev, og_description: prev.meta_description }))}
                      >
                        <Layout className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Social Share Image</Label>
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <ImageUpload
                        currentImage={formData.og_image}
                        onUploadComplete={(url) => setFormData({ ...formData, og_image: url })}
                      />
                    </div>
                    <p className="text-xs text-gray-500">Recommended size: 1200 x 630 pixels.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Structured Data Tab */}
            <TabsContent value="schema" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Structured Data (JSON-LD)</CardTitle>
                  <CardDescription>Help search engines understand your content context.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label>Schema Type</Label>
                    <Select
                      value={formData.schema_type}
                      onValueChange={(val) => setFormData({ ...formData, schema_type: val })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select schema type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="WebSite">WebSite</SelectItem>
                        <SelectItem value="Organization">Organization</SelectItem>
                        <SelectItem value="LocalBusiness">LocalBusiness</SelectItem>
                        <SelectItem value="Product">Product</SelectItem>
                        <SelectItem value="Service">Service</SelectItem>
                        <SelectItem value="Article">Article</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label>Schema Data (JSON)</Label>
                      <a href="https://validator.schema.org/" target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                        Test Schema <MoreHorizontal className="w-3 h-3" />
                      </a>
                    </div>
                    <Textarea
                      value={formData.schema_data}
                      onChange={(e) => setFormData({ ...formData, schema_data: e.target.value })}
                      className="font-mono text-xs bg-slate-900 text-slate-50 border-slate-700"
                      rows={12}
                      placeholder='{"name": "S.A. Tech", "url": "..."}'
                    />
                    <p className="text-xs text-gray-500">Do not include the outer &lt;script&gt; tags. Just the JSON object.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Preview Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* SEO Score Card */}
          <Card className="border-t-4 border-t-blue-500 shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="flex justify-between items-center text-lg">
                SEO Score
                <div className={`text-xl font-bold px-3 py-1 rounded-full ${score >= 80 ? 'bg-green-100 text-green-700' :
                  score >= 50 ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                  {score}/100
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {recommendations.length > 0 ? (
                <div className="space-y-3 mt-2">
                  {recommendations.map((rec, i) => (
                    <div key={i} className="flex gap-2 items-start text-xs text-gray-600 bg-gray-50 p-2 rounded">
                      <AlertCircle className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex gap-2 items-center text-sm text-green-600 font-medium bg-green-50 p-3 rounded">
                  <CheckCircle2 className="w-4 h-4" />
                  Excellent! All checks passed.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Google Preview */}
          <Card className="shadow-sm">
            <CardHeader className="pb-3 border-b bg-gray-50/50">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Search className="w-4 h-4" /> Google Search Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="font-arial max-w-full overflow-hidden">
                <div className="flex items-center gap-2 text-sm text-[#202124] mb-1">
                  <div className="bg-[#f1f3f4] rounded-full w-7 h-7 flex items-center justify-center text-[10px] text-[#4d5156] border">
                    <span className="font-serif">S</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="leading-tight font-medium text-xs">S.A. Tech & Supply</span>
                    <span className="text-[11px] text-[#4d5156] leading-tight truncate">{baseUrl}{selectedPagePath}</span>
                  </div>
                </div>
                <h3 className="text-[#1a0dab] text-xl font-normal hover:underline cursor-pointer truncate leading-snug">
                  {formData.meta_title || 'Page Title'}
                </h3>
                <div className="text-[#4d5156] text-sm mt-1 leading-normal line-clamp-2 break-words">
                  <span className="text-[#70757a] text-xs mr-1">{new Date().toLocaleDateString()} —</span>
                  {formData.meta_description || 'Page meta description will appear here. It should be concise and descriptive.'}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Preview */}
          <Card className="shadow-sm">
            <CardHeader className="pb-3 border-b bg-gray-50/50">
              <CardTitle className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                <Globe className="w-4 h-4" /> Facebook / Social Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="border border-[#dadde1] rounded-lg overflow-hidden bg-[#f0f2f5] max-w-[350px] mx-auto">
                <div className="aspect-[1.91/1] bg-gray-200 w-full flex items-center justify-center overflow-hidden relative group">
                  {formData.og_image ? (
                    <img src={formData.og_image} alt="OG" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center text-gray-400">
                      <Layout className="w-8 h-8 mb-2 opacity-50" />
                      <span className="text-xs">No Preview Image</span>
                    </div>
                  )}
                </div>
                <div className="p-3 bg-[#f0f2f5] border-t border-[#dadde1]">
                  <div className="text-[#65676b] text-[11px] uppercase mb-0.5 tracking-wide truncate">
                    {baseUrl}
                  </div>
                  <div className="text-[#050505] font-bold text-[15px] mb-1 leading-tight line-clamp-2 font-sans">
                    {formData.og_title || formData.meta_title || 'Page Title'}
                  </div>
                  <div className="text-[#65676b] text-[13px] line-clamp-1 leading-snug">
                    {formData.og_description || formData.meta_description || 'Description...'}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SeoManager;
