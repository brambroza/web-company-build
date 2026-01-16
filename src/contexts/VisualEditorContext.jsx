
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { toast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const VisualEditorContext = createContext({});

export const useVisualEditor = () => useContext(VisualEditorContext);

export const VisualEditorProvider = ({ children }) => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState({});
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [selectedElement, setSelectedElement] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load all content on mount
  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from('site_content').select('*');
      
      if (error) throw error;
      
      // Transform array to object map for easier access
      const contentMap = {};
      data.forEach(item => {
        contentMap[item.key] = item.content;
      });
      
      setContent(contentMap);
      // Initialize history
      setHistory([contentMap]);
      setHistoryIndex(0);
    } catch (error) {
      console.error('Error fetching site content:', error);
    } finally {
      setLoading(false);
    }
  };

  // Toggle Edit Mode (Only for authenticated users)
  const toggleEditMode = () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "You must be logged in to edit the site.",
      });
      return;
    }
    setIsEditing(!isEditing);
    setSelectedElement(null);
  };

  // Update specific content item
  const updateContent = (key, newData, isTransient = false) => {
    setContent(prev => {
      const newContent = {
        ...prev,
        [key]: { ...(prev[key] || {}), ...newData }
      };
      
      // Only push to history if it's a committed change (not typing)
      if (!isTransient) {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(newContent);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
      }
      
      return newContent;
    });
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setContent(history[historyIndex - 1]);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setContent(history[historyIndex + 1]);
    }
  };

  const saveChanges = async () => {
    try {
      const updates = Object.entries(content).map(([key, value]) => ({
        key,
        content: value,
        updated_at: new Date()
      }));

      // Upsert all modified content
      const { error } = await supabase.from('site_content').upsert(updates, { onConflict: 'key' });

      if (error) throw error;

      toast({
        title: "Changes Saved",
        description: "Your website has been updated successfully.",
      });
    } catch (error) {
      console.error('Save error:', error);
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: error.message,
      });
    }
  };

  // Helper to get content with fallback
  const getContent = (key, defaultContent = {}) => {
    return content[key] || defaultContent;
  };

  return (
    <VisualEditorContext.Provider value={{
      isEditing,
      toggleEditMode,
      content,
      updateContent,
      saveChanges,
      undo,
      redo,
      canUndo: historyIndex > 0,
      canRedo: historyIndex < history.length - 1,
      selectedElement,
      setSelectedElement,
      getContent,
      loading
    }}>
      {children}
    </VisualEditorContext.Provider>
  );
};
