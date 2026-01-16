
import React, { useState } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Upload } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const ImageUpload = ({ onUploadComplete, currentImage }) => {
  const [uploading, setUploading] = useState(false);

  const uploadImage = async (event) => {
    try {
      const file = event.target.files[0];
      if (!file) return;

      // Validation
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Image must be less than 2MB."
        });
        return;
      }

      if (!file.type.startsWith('image/')) {
        toast({
          variant: "destructive",
          title: "Invalid file type",
          description: "Please upload an image file."
        });
        return;
      }

      setUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('site-uploads')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('site-uploads')
        .getPublicUrl(filePath);

      onUploadComplete(data.publicUrl);
      toast({
        title: "Upload Successful",
        description: "Image uploaded successfully."
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: error.message
      });
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        {currentImage && (
          <div className="relative group">
            <img src={currentImage} alt="Current" className="w-20 h-20 object-contain rounded-md border bg-gray-50" />
          </div>
        )}
        <div className="flex-1">
          <div className="relative">
            <Input 
              type="file" 
              accept="image/*" 
              onChange={uploadImage} 
              disabled={uploading}
              className="cursor-pointer"
            />
          </div>
        </div>
        {uploading && <Loader2 className="animate-spin text-red-700" />}
      </div>
    </div>
  );
};

export default ImageUpload;
