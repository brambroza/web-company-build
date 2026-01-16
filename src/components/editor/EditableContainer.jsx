
import React, { useState } from 'react';
import { useVisualEditor } from '@/contexts/VisualEditorContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Settings2, MoveVertical, PaintBucket, X } from 'lucide-react';
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

const EditableContainer = ({ 
  id, 
  children, 
  className, 
  as: Tag = 'div',
  defaultStyle = {},
  ...props 
}) => {
  const { isEditing, getContent, updateContent, setSelectedElement } = useVisualEditor();
  const data = getContent(id, { style: defaultStyle });
  const [showSettings, setShowSettings] = useState(false);

  const handleStyleChange = (property, value) => {
    updateContent(id, { 
      style: { ...data.style, [property]: value } 
    });
  };

  const handlePaddingChange = (value) => {
     handleStyleChange('paddingTop', `${value}px`);
     handleStyleChange('paddingBottom', `${value}px`);
  };

  return (
    <Tag
        className={cn(
            className,
            "transition-all duration-300",
            isEditing && "relative border border-dashed border-transparent hover:border-blue-300/50 hover:bg-blue-50/5"
        )}
        style={{ ...data.style }}
        {...props}
    >
        {isEditing && (
            <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <Button 
                    size="sm" 
                    variant="secondary"
                    className="shadow-sm bg-white hover:bg-blue-50 text-gray-600 hover:text-blue-600 border border-gray-200 h-8 text-xs font-medium"
                    onClick={(e) => {
                        e.stopPropagation();
                        setSelectedElement(id);
                        setShowSettings(true);
                    }}
                >
                    <Settings2 className="h-3 w-3 mr-1.5" />
                    Edit Section
                </Button>
            </div>
        )}

        {children}

        <Dialog open={showSettings} onOpenChange={setShowSettings}>
            <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                    <DialogTitle>Section Layout</DialogTitle>
                    <DialogDescription>Adjust background and vertical spacing.</DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6 py-4">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                           <PaintBucket className="h-4 w-4" /> Background
                        </div>
                        <div className="flex items-center gap-3">
                             <div className="relative w-full h-10 rounded-md overflow-hidden border border-gray-200 shadow-sm">
                                <Input 
                                    type="color" 
                                    value={data.style?.backgroundColor || '#ffffff'}
                                    onChange={(e) => handleStyleChange('backgroundColor', e.target.value)}
                                    className="absolute inset-0 w-[150%] h-[150%] -left-1/4 -top-1/4 p-0 border-0 cursor-pointer"
                                />
                            </div>
                            <Button 
                                variant="outline" 
                                size="icon"
                                className="shrink-0"
                                onClick={() => handleStyleChange('backgroundColor', 'transparent')}
                                title="Clear Background"
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                         <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                           <MoveVertical className="h-4 w-4" /> Spacing
                        </div>
                        <div className="space-y-2">
                             <Label className="text-xs text-gray-500 font-medium">Vertical Padding (px)</Label>
                             <div className="flex items-center gap-4">
                                <Input 
                                    type="number"
                                    min="0"
                                    max="500"
                                    step="4"
                                    className="flex-1"
                                    value={parseInt(data.style?.paddingTop) || 0}
                                    onChange={(e) => handlePaddingChange(e.target.value)}
                                />
                            </div>
                            <p className="text-[10px] text-gray-400">Controls both top and bottom padding.</p>
                        </div>
                    </div>
                </div>

                <DialogFooter>
                     <Button onClick={() => setShowSettings(false)} className="w-full">Done</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </Tag>
  );
};

export default EditableContainer;
