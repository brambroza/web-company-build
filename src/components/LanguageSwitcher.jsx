
import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Check } from 'lucide-react';

const LanguageSwitcher = ({ className }) => {
  const { language, changeLanguage } = useLanguage();

  const languages = [
    { code: 'en', label: 'English', short: 'EN', flag: '🇺🇸' },
    { code: 'th', label: 'ไทย', short: 'TH', flag: '🇹🇭' },
    { code: 'jp', label: '日本語', short: 'JP', flag: '🇯🇵' },
  ];

  // Robust fallback if language is undefined
  const currentLang = languages.find(l => l.code === language) || languages[0];

  return (
    <div className={cn("relative z-50", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex items-center gap-2 h-9 px-3 font-medium text-gray-700 hover:text-red-700 hover:bg-red-50 transition-colors focus-visible:ring-1 focus-visible:ring-red-500 focus-visible:ring-offset-0 data-[state=open]:bg-red-50 data-[state=open]:text-red-700"
          >
            <span className="text-lg leading-none select-none">{currentLang.flag}</span>
            <span className="text-sm select-none">{currentLang.short}</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-50 ml-0.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px] p-1.5 bg-white border shadow-md">
          <div className="px-2 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider select-none">
            Select Language
          </div>
          <DropdownMenuSeparator className="mb-1" />
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={cn(
                "flex items-center justify-between cursor-pointer rounded-md py-2 px-2.5 mb-0.5 focus:bg-red-50 focus:text-red-700 transition-colors",
                language === lang.code && "bg-gray-50 text-red-700 font-medium"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg leading-none select-none">{lang.flag}</span>
                <span className="text-sm select-none">{lang.label}</span>
              </div>
              {language === lang.code && (
                <Check className="h-3.5 w-3.5 text-red-600" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default LanguageSwitcher;
