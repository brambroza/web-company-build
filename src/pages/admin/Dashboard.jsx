
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, Wrench, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const stats = [
    { title: 'Services', icon: Wrench, link: '/admin/services', description: 'Manage repair & install services' },
    { title: 'Products', icon: Package, link: '/admin/products', description: 'Manage machines & spare parts' },
    { title: 'About Content', icon: FileText, link: '/admin/about', description: 'Edit company info & history' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Link key={index} to={stat.link}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-xl font-bold text-red-700">{stat.title}</CardTitle>
                <stat.icon className="h-6 w-6 text-gray-500" />
              </CardHeader>
              <CardContent>
                <p className="text-gray-500">{stat.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
