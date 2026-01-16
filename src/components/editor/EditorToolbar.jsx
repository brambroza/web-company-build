import React from 'react';
import { useVisualEditor } from '@/contexts/VisualEditorContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Save, Undo, Redo, Edit3, X, MousePointer2 } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const EditorToolbar = () => {
  const { user } = useAuth();
  const { 
    isEditing, 
    toggleEditMode, 
    saveChanges, 
    undo, 
    redo, 
    canUndo, 
    canRedo,
    selectedElement
  } = useVisualEditor();

  // If user is not logged in, do not render the toolbar at all
  if (!user) {
    return null;
  }

  if (!isEditing) {
    return (
      <div className="fixed bottom-8 right-8 z-50">
         <TooltipProvider delayDuration={300}>
          <Tooltip>
            <TooltipTrigger asChild>
                <Button 
                  onClick={toggleEditMode}
                  className="rounded-full h-14 w-14 shadow-xl bg-gray-900 hover:bg-black text-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 border-0"
                >
                  <Edit3 className="h-6 w-6" />
                </Button>
            </TooltipTrigger>
            <TooltipContent side="left" className="bg-gray-900 text-white border-0 px-4 py-2">
                <span className="font-medium">Edit Website</span>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    );
  }

  return (
    <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-4 duration-500 ease-out">
      <div className="bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-white/20 rounded-full px-2 py-2 flex items-center gap-1 ring-1 ring-black/5">
        <TooltipProvider delayDuration={200}>
          
          <div className="flex items-center gap-1 px-1">
             <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={undo} disabled={!canUndo} className="h-9 w-9 rounded-full text-gray-500 hover:text-gray-900 hover:bg-black/5 disabled:opacity-30">
                  <Undo className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-xs">Undo</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={redo} disabled={!canRedo} className="h-9 w-9 rounded-full text-gray-500 hover:text-gray-900 hover:bg-black/5 disabled:opacity-30">
                  <Redo className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-xs">Redo</TooltipContent>
            </Tooltip>
          </div>

          <div className="w-[1px] h-6 bg-gray-200 mx-1" />

          <div className="flex items-center justify-center min-w-[180px] px-4">
             <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                {selectedElement ? (
                   <>
                     <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                     <span className="truncate max-w-[150px] text-gray-700">Editing <span className="text-blue-600 font-semibold">{selectedElement}</span></span>
                   </>
                ) : (
                   <>
                     <MousePointer2 className="h-3 w-3" />
                     <span>Click element to edit</span>
                   </>
                )}
             </div>
          </div>

          <div className="w-[1px] h-6 bg-gray-200 mx-1" />

          <div className="flex items-center gap-1 px-1">
             <Tooltip>
              <TooltipTrigger asChild>
                <Button onClick={saveChanges} size="sm" className="h-9 rounded-full px-5 bg-black hover:bg-gray-800 text-white shadow-none transition-colors">
                  <Save className="h-3.5 w-3.5 mr-2" />
                  Save
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-xs">Save Changes</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={toggleEditMode} className="h-9 w-9 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50">
                  <X className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-xs">Exit</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default EditorToolbar;