import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, X, LogIn, UserPlus, LogOut, User, 
  LayoutDashboard, Palette, Search, FileText, ChevronDown 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useBranding } from '@/contexts/BrandingContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { logoUrl, headerTitle } = useBranding();
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut();
    setIsOpen(false);
    navigate('/');
  };

  const navLinks = [
    { path: '/', label: 'nav.home', default: 'Home' },
    { path: '/services', label: 'nav.services', default: 'Services' },
    { path: '/products', label: 'nav.products', default: 'Products' },
    { path: '/machines', label: 'nav.machines', default: 'Machines' },
    { path: '/about', label: 'nav.about', default: 'About' }
  ];

  const isActive = (path) => location.pathname === path;

  // Function to render title with colored "Tech" if using default text
  const renderTitle = () => {
    if (headerTitle === 'S.A. Tech & Supply' || headerTitle === 'S.A. Tech') {
      return (
        <span className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight group-hover:text-red-700 transition-colors">
          S.A. <span className="text-red-700">Tech</span>
        </span>
      );
    }
    return (
      <span className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight group-hover:text-red-700 transition-colors">
        {headerTitle}
      </span>
    );
  };

  // Admin menu items
  const adminMenuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { label: 'Branding & Logo', icon: Palette, path: '/admin/branding' },
    { label: 'SEO Settings', icon: Search, path: '/admin/seo' },
    { label: 'Content Management', icon: FileText, path: '/admin/services' }, // Defaulting to services or editor
  ];

  return (
    <nav 
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300 border-b",
        scrolled 
          ? "bg-white/95 backdrop-blur-md border-gray-200 shadow-sm" 
          : "bg-white/50 backdrop-blur-sm border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            {logoUrl && (
              <img 
                src={logoUrl} 
                alt="Logo" 
                className="h-10 w-auto object-contain transition-transform group-hover:scale-105" 
              />
            )}
            <span className={cn("hidden md:block", logoUrl ? "ml-1" : "")}>
              {renderTitle()}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <div className="flex space-x-4 lg:space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-all duration-200 relative py-1",
                    isActive(link.path) ? 'text-red-700' : 'text-gray-600 hover:text-gray-900'
                  )}
                >
                  {t(link.label, link.default)}
                  {isActive(link.path) && (
                    <motion.div 
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-700 rounded-full" 
                    />
                  )}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3 lg:gap-4 pl-6 border-l border-gray-200">
               <LanguageSwitcher />
               
               {user ? (
                 <div className="flex items-center gap-3">
                   {/* Admin Dropdown */}
                   <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="gap-2 px-2 text-gray-700 font-medium hover:text-red-700 hover:bg-red-50">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user?.user_metadata?.avatar_url} />
                            <AvatarFallback className="bg-red-100 text-red-700">
                              {user.email?.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="hidden lg:inline-block max-w-[100px] truncate">
                            {user.user_metadata?.full_name || 'Admin'}
                          </span>
                          <ChevronDown size={16} className="text-gray-500" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-56 bg-white border border-gray-100 shadow-xl rounded-xl p-2">
                        <DropdownMenuLabel className="text-xs font-bold text-gray-400 uppercase tracking-wider px-2 py-1.5">
                          Admin Panel
                        </DropdownMenuLabel>
                        
                        {adminMenuItems.map((item) => (
                          <DropdownMenuItem key={item.path} asChild>
                            <Link to={item.path} className="flex items-center gap-2 cursor-pointer rounded-lg px-2 py-2 hover:bg-gray-50 text-gray-700">
                              <item.icon size={16} className="text-gray-500" />
                              <span>{item.label}</span>
                            </Link>
                          </DropdownMenuItem>
                        ))}
                        
                        <DropdownMenuSeparator className="my-1 bg-gray-100" />
                        
                        <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 cursor-pointer rounded-lg px-2 py-2 hover:bg-red-50 text-red-600 focus:text-red-700 focus:bg-red-50">
                          <LogOut size={16} />
                          <span>Logout</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                   </DropdownMenu>
                 </div>
               ) : (
                 <div className="flex items-center gap-2">
                    <Link to="/signup">
                      <Button variant="outline" size="sm" className="hidden lg:flex gap-2 text-gray-600 hover:text-red-700 hover:bg-red-50 border-gray-200">
                        <UserPlus size={16} />
                        {t('nav.signup', 'Sign Up')}
                      </Button>
                    </Link>
                    <Link to="/admin/login">
                        <Button variant="ghost" size="sm" className="hidden lg:flex gap-2 text-gray-600 hover:text-red-700 hover:bg-red-50">
                          <LogIn size={16} />
                          {t('nav.login', 'Login')}
                        </Button>
                        <Button variant="ghost" size="icon" className="lg:hidden text-gray-600 hover:text-red-700">
                          <LogIn size={20} />
                        </Button>
                    </Link>
                 </div>
               )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher className="mr-2" />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-gray-600"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-gray-100 bg-white shadow-lg"
            >
              <div className="py-4 space-y-1 px-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200",
                      isActive(link.path)
                        ? 'bg-red-50 text-red-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    )}
                  >
                     {t(link.label, link.default)}
                  </Link>
                ))}
                
                <div className="my-4 border-t border-gray-100" />

                {user ? (
                  <div className="space-y-2">
                     <div className="px-4 py-2 flex items-center gap-3 text-gray-500 text-sm font-medium">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={user?.user_metadata?.avatar_url} />
                            <AvatarFallback className="bg-gray-100 text-gray-500">
                              {user.email?.charAt(0).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                        <span className="truncate">{user.email}</span>
                     </div>
                     <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Admin Panel</p>
                     
                     {adminMenuItems.map((item) => (
                        <Link 
                          key={item.path} 
                          to={item.path} 
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        >
                          <item.icon size={18} />
                          {item.label}
                        </Link>
                     ))}

                     <Button 
                        onClick={handleLogout} 
                        variant="ghost" 
                        className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 mt-4"
                     >
                        <LogOut size={18} className="mr-2" />
                        Logout
                     </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                     <Link to="/signup" onClick={() => setIsOpen(false)}>
                        <Button variant="outline" className="w-full gap-2 border-gray-300">
                          <UserPlus size={16} />
                          {t('nav.signup', 'Sign Up')}
                        </Button>
                     </Link>
                     <Link to="/admin/login" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-gray-900 text-white hover:bg-gray-800 gap-2">
                          <LogIn size={16} />
                          {t('nav.admin_login', 'Admin Login')}
                        </Button>
                     </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;