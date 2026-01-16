
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { useVisualEditor } from '@/contexts/VisualEditorContext';

const VisualEditorPage = () => {
    const { toggleEditMode } = useVisualEditor();

    const handleLaunchEditor = () => {
        // Toggle edit mode and redirect to home
        if (!localStorage.getItem('editMode')) {
             toggleEditMode();
        }
        window.location.href = '/';
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Visual Site Editor</h1>
            
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Launch Live Editor</CardTitle>
                        <CardDescription>
                            Edit your website directly on the page. Click text to type, or click images to replace them.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleLaunchEditor} className="bg-red-700 hover:bg-red-800 w-full md:w-auto flex items-center gap-2">
                            <ExternalLink size={16} />
                            Open Visual Editor
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>How to use</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm text-gray-600">
                        <p>1. Click the button above or the "Edit" pencil icon on the bottom right of your live site.</p>
                        <p>2. Hover over any text, image, or section to see the blue outline.</p>
                        <p>3. Click to reveal the property panel for colors, fonts, and spacing.</p>
                        <p>4. Don't forget to click "Save Changes" in the top toolbar to publish your updates.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default VisualEditorPage;
