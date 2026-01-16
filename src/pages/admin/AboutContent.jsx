
import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';

const AboutContent = () => {
  const [content, setContent] = useState({ intro: '', history: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const { data: introData } = await supabase.from('site_content').select('content').eq('key', 'about_intro').single();
      const { data: historyData } = await supabase.from('site_content').select('content').eq('key', 'about_history').single();

      setContent({
        intro: introData?.content?.text || '',
        history: historyData?.content?.text || ''
      });
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

 const handleSave = async (key, text) => {
  try {
    const { data, error } = await supabase
      .from('site_content')
      .update({
        content: { text },
      })
      .eq('key', key)   // อัพเดทเฉพาะ row ที่ key ตรงกัน
      .select();        // ให้ supabase ส่ง row ที่ถูกอัพเดทกลับมา

    if (error) throw error;

    // กรณีไม่มี row ไหนถูกอัพเดทเลย (ไม่มี key นี้ใน table)
    if (!data || data.length === 0) {
      toast({
        variant: 'destructive',
        title: 'ไม่พบข้อมูลสำหรับแก้ไข',
        description: `ไม่พบ key "${key}" ใน site_content`,
      });
      return;
    }

    toast({ title: 'Content updated successfully' });
  } catch (error) {
    toast({
      variant: 'destructive',
      title: 'Error saving content',
      description: error.message,
    });
  }
};


  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Manage About Page Content</h1>

      <Card>
        <CardHeader>
          <CardTitle>Introduction (Who We Are)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea 
            value={content.intro} 
            onChange={(e) => setContent({ ...content, intro: e.target.value })} 
            className="min-h-[200px]"
          />
          <Button onClick={() => handleSave('about_intro', content.intro)} className="bg-red-700 hover:bg-red-800">
            Save Introduction
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Our History & Background</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea 
            value={content.history} 
            onChange={(e) => setContent({ ...content, history: e.target.value })} 
            className="min-h-[200px]"
          />
          <Button onClick={() => handleSave('about_history', content.history)} className="bg-red-700 hover:bg-red-800">
            Save History
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AboutContent;
