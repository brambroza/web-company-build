
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from '@/components/ui/use-toast';
import { Loader2, Save, Plus, Trash2, Search } from 'lucide-react';

const Translations = () => {
  const [translations, setTranslations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterPage, setFilterPage] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingRow, setEditingRow] = useState(null);
  
  // New translation form state
  const [isAdding, setIsAdding] = useState(false);
  const [newTrans, setNewTrans] = useState({ key: '', english_text: '', thai_text: '', japanese_text: '', page: 'general', category: 'general' });

  useEffect(() => {
    fetchTranslations();
  }, []);

  const fetchTranslations = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('translations').select('*').order('key');
      if (error) throw error;
      setTranslations(data || []);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error fetching translations",
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id, field, value) => {
    const updated = translations.map(t => t.key === id ? { ...t, [field]: value } : t);
    setTranslations(updated);
  };

  const saveRow = async (row) => {
    try {
      const { error } = await supabase.from('translations').upsert({
        key: row.key,
        english_text: row.english_text,
        thai_text: row.thai_text,
        japanese_text: row.japanese_text,
        page: row.page,
        category: row.category,
        updated_at: new Date()
      });

      if (error) throw error;
      
      toast({ title: "Translation saved" });
      setEditingRow(null);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Save failed",
        description: error.message
      });
    }
  };

  const handleAddSubmit = async () => {
    if (!newTrans.key) return;
    try {
      const { error } = await supabase.from('translations').insert([newTrans]);
      if (error) throw error;
      
      toast({ title: "New translation added" });
      setIsAdding(false);
      setNewTrans({ key: '', english_text: '', thai_text: '', japanese_text: '', page: 'general', category: 'general' });
      fetchTranslations();
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Add failed",
        description: error.message
      });
    }
  };

  const handleDelete = async (key) => {
    if(!window.confirm(`Delete translation key "${key}"?`)) return;
    try {
       const { error } = await supabase.from('translations').delete().eq('key', key);
       if (error) throw error;
       toast({ title: "Translation deleted" });
       fetchTranslations();
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Delete failed",
        description: error.message
      });
    }
  };

  const filteredTranslations = translations.filter(t => {
    const matchesPage = filterPage === 'all' || t.page === filterPage;
    const matchesSearch = t.key.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.english_text?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesPage && matchesSearch;
  });

  const uniquePages = [...new Set(translations.map(t => t.page))];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-20">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Translation Management</h1>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-red-700 hover:bg-red-800">
          <Plus className="mr-2 h-4 w-4" /> Add Translation
        </Button>
      </div>

      {isAdding && (
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6 space-y-4">
          <h3 className="font-semibold text-gray-700">Add New Key</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <Input 
                placeholder="Key (e.g. home.title)" 
                value={newTrans.key}
                onChange={(e) => setNewTrans({...newTrans, key: e.target.value})}
             />
             <Input 
                placeholder="Page (e.g. home)" 
                value={newTrans.page}
                onChange={(e) => setNewTrans({...newTrans, page: e.target.value})}
             />
             <Input 
                placeholder="Category (e.g. hero)" 
                value={newTrans.category}
                onChange={(e) => setNewTrans({...newTrans, category: e.target.value})}
             />
             <Input 
                placeholder="English Text" 
                value={newTrans.english_text}
                onChange={(e) => setNewTrans({...newTrans, english_text: e.target.value})}
             />
             <Input 
                placeholder="Thai Text" 
                value={newTrans.thai_text}
                onChange={(e) => setNewTrans({...newTrans, thai_text: e.target.value})}
             />
             <Input 
                placeholder="Japanese Text" 
                value={newTrans.japanese_text}
                onChange={(e) => setNewTrans({...newTrans, japanese_text: e.target.value})}
             />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsAdding(false)}>Cancel</Button>
            <Button onClick={handleAddSubmit}>Save New Key</Button>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-lg border shadow-sm">
         <div className="relative flex-1 w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Search by key or English text..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <div className="w-full md:w-64">
           <Select value={filterPage} onValueChange={setFilterPage}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by Page" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pages</SelectItem>
                {uniquePages.map(page => (
                  <SelectItem key={page} value={page}>{page}</SelectItem>
                ))}
              </SelectContent>
           </Select>
         </div>
      </div>

      <div className="bg-white rounded-md border shadow-sm overflow-hidden">
         <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Key</TableHead>
                <TableHead>English (Default)</TableHead>
                <TableHead>Thai (TH)</TableHead>
                <TableHead>Japanese (JP)</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">
                    <Loader2 className="animate-spin h-6 w-6 mx-auto text-gray-400" />
                  </TableCell>
                </TableRow>
              ) : filteredTranslations.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-gray-500">No translations found.</TableCell>
                </TableRow>
              ) : (
                filteredTranslations.map((row) => (
                  <TableRow key={row.key} className={editingRow === row.key ? "bg-blue-50" : ""}>
                    <TableCell className="font-mono text-xs text-gray-500 font-medium break-all">
                      {row.key}
                      <div className="text-[10px] text-gray-400 mt-1">{row.page} / {row.category}</div>
                    </TableCell>
                    <TableCell>
                       <Input 
                         value={row.english_text || ''} 
                         onChange={(e) => {
                           handleUpdate(row.key, 'english_text', e.target.value);
                           setEditingRow(row.key);
                         }}
                         className="h-8 border-transparent hover:border-gray-200 focus:border-blue-500 bg-transparent"
                       />
                    </TableCell>
                    <TableCell>
                       <Input 
                         value={row.thai_text || ''} 
                         onChange={(e) => {
                           handleUpdate(row.key, 'thai_text', e.target.value);
                           setEditingRow(row.key);
                         }}
                         className="h-8 border-transparent hover:border-gray-200 focus:border-blue-500 bg-transparent"
                       />
                    </TableCell>
                     <TableCell>
                       <Input 
                         value={row.japanese_text || ''} 
                         onChange={(e) => {
                           handleUpdate(row.key, 'japanese_text', e.target.value);
                           setEditingRow(row.key);
                         }}
                         className="h-8 border-transparent hover:border-gray-200 focus:border-blue-500 bg-transparent"
                       />
                    </TableCell>
                    <TableCell>
                       <div className="flex items-center gap-1">
                          {editingRow === row.key ? (
                            <Button size="icon" variant="default" className="h-7 w-7 bg-green-600 hover:bg-green-700" onClick={() => saveRow(row)}>
                                <Save className="h-3.5 w-3.5" />
                            </Button>
                          ) : (
                             <div className="w-7 h-7"></div> // Spacer
                          )}
                          <Button size="icon" variant="ghost" className="h-7 w-7 text-red-400 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(row.key)}>
                             <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                       </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
         </Table>
      </div>
    </div>
  );
};

export default Translations;
