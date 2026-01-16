
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Pencil, Trash2, Plus, X } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import { toast } from '@/components/ui/use-toast';

const Services = () => {
  const [services, setServices] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState(null);
  const [formData, setFormData] = useState({ title: '', subtitle: '', description: '', image_url: '', icon_name: '' });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const { data, error } = await supabase.from('site_services').select('*').order('created_at');
    if (error) console.error('Error fetching services:', error);
    else setServices(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (currentService) {
        const { error } = await supabase.from('site_services').update(formData).eq('id', currentService.id);
        if (error) throw error;
        toast({ title: 'Service updated successfully' });
      } else {
        const { error } = await supabase.from('site_services').insert([formData]);
        if (error) throw error;
        toast({ title: 'Service created successfully' });
      }
      fetchServices();
      resetForm();
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error saving service', description: error.message });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      const { error } = await supabase.from('site_services').delete().eq('id', id);
      if (error) throw error;
      toast({ title: 'Service deleted' });
      fetchServices();
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error deleting service', description: error.message });
    }
  };

  const handleEdit = (service) => {
    setCurrentService(service);
    setFormData({
      title: service.title,
      subtitle: service.subtitle,
      description: service.description,
      image_url: service.image_url,
      icon_name: service.icon_name || ''
    });
    setIsEditing(true);
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentService(null);
    setFormData({ title: '', subtitle: '', description: '', image_url: '', icon_name: '' });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Manage Services</h1>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} className="bg-red-700 hover:bg-red-800">
            <Plus className="mr-2 h-4 w-4" /> Add Service
          </Button>
        )}
      </div>

      {isEditing && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{currentService ? 'Edit Service' : 'Add New Service'}</CardTitle>
            <Button variant="ghost" size="icon" onClick={resetForm}><X className="h-4 w-4" /></Button>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input 
                    value={formData.title} 
                    onChange={(e) => setFormData({...formData, title: e.target.value})} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Subtitle</label>
                  <Input 
                    value={formData.subtitle} 
                    onChange={(e) => setFormData({...formData, subtitle: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Icon Name (e.g. Wrench, Settings)</label>
                  <Input 
                    value={formData.icon_name} 
                    onChange={(e) => setFormData({...formData, icon_name: e.target.value})} 
                    placeholder="Lucide icon name for Homepage"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea 
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})} 
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Image</label>
                <ImageUpload 
                  currentImage={formData.image_url} 
                  onUploadComplete={(url) => setFormData({...formData, image_url: url})} 
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={resetForm}>Cancel</Button>
                <Button type="submit" className="bg-red-700 hover:bg-red-800">Save Service</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="bg-white rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Subtitle</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((service) => (
              <TableRow key={service.id}>
                <TableCell>
                  {service.image_url && (
                    <img src={service.image_url} alt={service.title} className="w-12 h-12 object-cover rounded" />
                  )}
                </TableCell>
                <TableCell className="font-medium">{service.title}</TableCell>
                <TableCell>{service.subtitle}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(service)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-red-600" onClick={() => handleDelete(service.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Services;
