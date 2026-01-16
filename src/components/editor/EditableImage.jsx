
import React, { useState } from 'react';
import { useVisualEditor } from '@/contexts/VisualEditorContext';
import { cn } from '@/lib/utils';
import { Settings2, Image as ImageIcon, Maximize, Move } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';

const EditableImage = ({ 
  id, 
  defaultSrc, 
  alt, 
  className,
  ...props 
}) => {
  const { isEditing, getContent, updateContent, setSelectedElement } = useVisualEditor();
  const data = getContent(id, { src: defaultSrc, style: {} });
  const [showSettings, setShowSettings] = useState(false);

  const handleUpload = (url) => {
    updateContent(id, { src: url });
  };

  const handleStyleChange = (property, value) => {
    updateContent(id, { 
        style: { ...data.style, [property]: value } 
    });
  };

  return (
    <div className={cn("relative group inline-block", isEditing && "cursor-pointer")}>
        <div 
            className={cn(
                "relative transition-all duration-300",
                isEditing && "group-hover:ring-2 group-hover:ring-blue-400 group-hover:ring-offset-2 rounded-lg"
            )}
            onClick={(e) => {
                if(isEditing) {
                    e.stopPropagation();
                    setSelectedElement(id);
                }
            }}
            style={{ ...data.style }}
        >
            <img 
                src={data.src} 
                alt={alt} 
                className={cn(className, isEditing && "transition-opacity group-hover:opacity-90")} 
                {...props} 
            />
            
            {isEditing && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/10 backdrop-blur-[1px] rounded-lg">
                     <div className="bg-white/90 backdrop-blur p-2 rounded-full shadow-lg">
                        <Settings2 className="h-5 w-5 text-gray-700" />
                     </div>
                </div>
            )}
        </div>

        {/* Floating Edit Trigger */}
        {isEditing && (
            <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-all duration-200">
                 <Button 
                    size="icon" 
                    variant="secondary"
                    className="h-8 w-8 rounded-full shadow-md bg-white hover:bg-white text-gray-700 hover:text-blue-600"
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowSettings(true);
                        setSelectedElement(id);
                    }}
                >
                    <Settings2 className="h-4 w-4" />
                </Button>
            </div>
        )}

         <Dialog open={showSettings} onOpenChange={setShowSettings}>
            <DialogContent className="sm:max-w-[425px]">
                 <DialogHeader>
                    <DialogTitle>Image Settings</DialogTitle>
                    <DialogDescription>Manage media source and appearance</DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6 py-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                           <ImageIcon className="h-4 w-4" /> Source
                        </div>
                        <div className="p-4 border border-dashed border-gray-200 rounded-lg bg-gray-50/30 hover:bg-gray-50 hover:border-blue-300 transition-colors">
                            <ImageUpload 
                                currentImage={data.src}
                                onUploadComplete={handleUpload}
                            />
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                           <Maximize className="h-4 w-4" /> Appearance
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                 <Label className="text-xs text-gray-500 font-medium">Corner Radius (px)</Label>
                                 <Input 
                                    type="number" 
                                    min="0" 
                                    max="100"
                                    className="h-9"
                                    placeholder="0"
                                    defaultValue={parseInt(data.style?.borderRadius) || 0}
                                    onChange={(e) => handleStyleChange('borderRadius', `${e.target.value}px`)}
                                />
                            </div>
                            <div className="space-y-2">
                                 <Label className="text-xs text-gray-500 font-medium">Opacity (%)</Label>
                                 <Input 
                                    type="number" 
                                    min="0" 
                                    max="100"
                                    className="h-9"
                                    placeholder="100"
                                    defaultValue={(parseFloat(data.style?.opacity) || 1) * 100}
                                    onChange={(e) => handleStyleChange('opacity', e.target.value / 100)}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                
                <DialogFooter>
                     <Button onClick={() => setShowSettings(false)} className="w-full">Done</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
  );
};

export default EditableImage;
