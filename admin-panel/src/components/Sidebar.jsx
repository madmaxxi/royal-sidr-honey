import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Globe, 
  FileText, 
  MessageSquare, 
  Palette,
  Settings
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard'
    },
    {
      title: 'Products',
      icon: Package,
      path: '/products'
    },
    {
      title: 'Orders',
      icon: ShoppingCart,
      path: '/orders'
    },
    {
      title: 'Export Leads',
      icon: Globe,
      path: '/export-leads'
    },
    {
      title: 'Blog Posts',
      icon: FileText,
      path: '/blog'
    },
    {
      title: 'Messages',
      icon: MessageSquare,
      path: '/messages'
    },
    {
      title: 'Page Builder',
      icon: Palette,
      path: '/page-builder'
    }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">RS</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Royal Sidr</h2>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </div>
      </div>

      <nav className="px-4 pb-4">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Settings className="w-4 h-4 text-amber-600" />
            <div>
              <p className="text-xs font-medium text-amber-800">Need Help?</p>
              <p className="text-xs text-amber-600">Contact Support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

