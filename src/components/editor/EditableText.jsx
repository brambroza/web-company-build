
import React, { useRef, useState } from 'react';
import { useVisualEditor } from '@/contexts/VisualEditorContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';
import { Settings2, AlignLeft, AlignCenter, AlignRight, AlignJustify, Type, Palette } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const EditableText = ({ 
  id, 
  defaultText, 
  className, 
  as: Tag = 'div', 
  type = 'text', 
  ...props 
}) => {
  const { isEditing, getContent, updateContent, setSelectedElement } = useVisualEditor();
  const data = getContent(id, { text: defaultText, style: {} });
  const [showSettings, setShowSettings] = useState(false);
  const elementRef = useRef(null);

  const handleInput = (e) => {
    if (!isEditing) return;
    updateContent(id, { text: e.currentTarget.innerText }, true); // Transient update
  };

  const handleBlur = (e) => {
    if (!isEditing) return;
    updateContent(id, { text: e.currentTarget.innerText }, false); // Commit update
  };

  const handleStyleChange = (property, value) => {
    updateContent(id, { 
      style: { ...data.style, [property]: value } 
    });
  };

  const handleElementClick = (e) => {
    if (isEditing) {
       e.stopPropagation();
       setSelectedElement(id);
    }
  };

  return (
    <div className={cn("relative group/text", isEditing && "cursor-pointer")}>
        <Tag
          ref={elementRef}
          contentEditable={isEditing}
          suppressContentEditableWarning={true}
          onInput={handleInput}
          onBlur={handleBlur}
          onClick={handleElementClick}
          className={cn(
            className,
            "transition-all duration-200 outline-none",
            isEditing && "hover:ring-1 hover:ring-blue-300 rounded px-1 -mx-1",
            isEditing && "focus:ring-2 focus:ring-blue-500 focus:bg-blue-50/10",
            isEditing && "empty:before:content-['Type_something...'] empty:before:text-gray-300"
          )}
          style={{ ...data.style }}
          {...props}
        >
          {data.text}
        </Tag>
        
        {isEditing && (
            <div className="absolute -top-4 -right-4 z-20 opacity-0 group-hover/text:opacity-100 transition-all duration-200 scale-90 group-hover/text:scale-100">
                <Button 
                    size="icon" 
                    variant="secondary" 
                    className="h-7 w-7 rounded-full shadow-md bg-white hover:bg-gray-50 border border-gray-100"
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowSettings(true);
                        setSelectedElement(id);
                    }}
                >
                    <Settings2 className="h-3.5 w-3.5 text-gray-600" />
                </Button>
            </div>
        )}

        <Dialog open={showSettings} onOpenChange={setShowSettings}>
            <DialogContent className="sm:max-w-[400px]">
                <DialogHeader>
                    <DialogTitle>Typography Settings</DialogTitle>
                    <DialogDescription>
                        Customize font appearance and alignment.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* Style Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                           <Palette className="h-4 w-4" /> Style
                        </div>
                        
                        <div className="grid gap-4">
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label className="text-right text-gray-500">Color</Label>
                                <div className="col-span-3 flex items-center gap-3">
                                     <div className="relative w-full h-9 rounded-md overflow-hidden border border-gray-200 shadow-sm">
                                        <Input
                                            type="color"
                                            value={data.style?.color || '#000000'}
                                            onChange={(e) => handleStyleChange('color', e.target.value)}
                                            className="absolute inset-0 w-[150%] h-[150%] -left-1/4 -top-1/4 p-0 border-0 cursor-pointer"
                                        />
                                     </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label className="text-right text-gray-500">Size</Label>
                                <Input
                                    className="col-span-3 h-9"
                                    defaultValue={data.style?.fontSize || ''}
                                    placeholder="e.g. 1.5rem, 24px"
                                    onChange={(e) => handleStyleChange('fontSize', e.target.value)}
                                />
                            </div>

                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label className="text-right text-gray-500">Weight</Label>
                                <div className="col-span-3 relative">
                                    <select 
                                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                        value={data.style?.fontWeight || 'normal'}
                                        onChange={(e) => handleStyleChange('fontWeight', e.target.value)}
                                    >
                                        <option value="normal">Normal</option>
                                        <option value="300">Light</option>
                                        <option value="500">Medium</option>
                                        <option value="600">Semi Bold</option>
                                        <option value="bold">Bold</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Separator />

                    {/* Layout Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                           <AlignLeft className="h-4 w-4" /> Alignment
                        </div>
                        
                         <div className="flex gap-2">
                            {['left', 'center', 'right', 'justify'].map((align) => (
                                <Button
                                    key={align}
                                    variant={data.style?.textAlign === align ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => handleStyleChange('textAlign', align)}
                                    className="flex-1"
                                >
                                    {align === 'left' && <AlignLeft className="h-4 w-4" />}
                                    {align === 'center' && <AlignCenter className="h-4 w-4" />}
                                    {align === 'right' && <AlignRight className="h-4 w-4" />}
                                    {align === 'justify' && <AlignJustify className="h-4 w-4" />}
                                </Button>
                            ))}
                         </div>
                    </div>
                </div>

                <DialogFooter>
                     <Button onClick={() => setShowSettings(false)} className="w-full sm:w-auto">Done</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    </div>
  );
};

export default EditableText;
