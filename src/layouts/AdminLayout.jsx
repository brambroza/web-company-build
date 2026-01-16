
import React from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { LayoutDashboard, Package, Wrench, FileText, LogOut, ArrowLeft, LayoutTemplate, Languages, Palette, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AdminLayout = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/branding', icon: Palette, label: 'Branding & Logo' },
    { path: '/admin/services', icon: Wrench, label: 'Services' },
    { path: '/admin/products', icon: Package, label: 'Products & Parts' },
    { path: '/admin/about', icon: FileText, label: 'About Content' },
    { path: '/admin/footer', icon: LayoutTemplate, label: 'Footer' },
    { path: '/admin/seo', icon: BarChart3, label: 'SEO Manager' },
    { path: '/admin/translations', icon: Languages, label: 'Translations' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6 border-b">
          <Link to="/" className="flex items-center gap-2 text-red-700 font-bold text-xl hover:opacity-80">
            <ArrowLeft size={20} />
            Back to Site
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === item.path
                  ? 'bg-red-50 text-red-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t">
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
