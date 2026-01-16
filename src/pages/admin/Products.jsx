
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

const Products = () => {
  const [products, setProducts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({ title: '', subtitle: '', description: '', image_url: '', category: 'product', brands: '' });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase.from('site_products').select('*').order('created_at');
    if (error) console.error('Error fetching products:', error);
    else setProducts(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const brandsArray = formData.brands ? formData.brands.split(',').map(b => b.trim()) : null;
      const dataToSave = { ...formData, brands: brandsArray };

      if (currentProduct) {
        const { error } = await supabase.from('site_products').update(dataToSave).eq('id', currentProduct.id);
        if (error) throw error;
        toast({ title: 'Item updated successfully' });
      } else {
        const { error } = await supabase.from('site_products').insert([dataToSave]);
        if (error) throw error;
        toast({ title: 'Item created successfully' });
      }
      fetchProducts();
      resetForm();
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error saving item', description: error.message });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      const { error } = await supabase.from('site_products').delete().eq('id', id);
      if (error) throw error;
      toast({ title: 'Item deleted' });
      fetchProducts();
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error deleting item', description: error.message });
    }
  };

  const handleEdit = (product) => {
    setCurrentProduct(product);
    setFormData({
      title: product.title,
      subtitle: product.subtitle,
      description: product.description,
      image_url: product.image_url,
      category: product.category,
      brands: product.brands ? product.brands.join(', ') : ''
    });
    setIsEditing(true);
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentProduct(null);
    setFormData({ title: '', subtitle: '', description: '', image_url: '', category: 'product', brands: '' });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Manage Products & Parts</h1>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} className="bg-red-700 hover:bg-red-800">
            <Plus className="mr-2 h-4 w-4" /> Add Item
          </Button>
        )}
      </div>

      {isEditing && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{currentProduct ? 'Edit Item' : 'Add New Item'}</CardTitle>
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
                  <label className="text-sm font-medium">Category</label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="product">Product</option>
                    <option value="part">Part</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Brands (comma separated)</label>
                  <Input 
                    value={formData.brands} 
                    onChange={(e) => setFormData({...formData, brands: e.target.value})} 
                    placeholder="e.g. FANUC, Mitsubishi"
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
                <Button type="submit" className="bg-red-700 hover:bg-red-800">Save Item</Button>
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
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  {product.image_url && (
                    <img src={product.image_url} alt={product.title} className="w-12 h-12 object-cover rounded" />
                  )}
                </TableCell>
                <TableCell className="font-medium">{product.title}</TableCell>
                <TableCell className="capitalize">{product.category}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(product)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-red-600" onClick={() => handleDelete(product.id)}>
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

export default Products;
