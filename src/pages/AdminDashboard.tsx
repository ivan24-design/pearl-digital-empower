import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { LayoutDashboard, Users, ShoppingBag, BookOpen, MessageSquare, FileText, Settings, BarChart3, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  { label: "Total Revenue", value: "UGX 45.2M", icon: TrendingUp, color: "text-green-500" },
  { label: "Active Projects", value: "24", icon: LayoutDashboard, color: "text-blue-500" },
  { label: "Enrolled Students", value: "156", icon: BookOpen, color: "text-primary" },
  { label: "Pending Orders", value: "12", icon: ShoppingBag, color: "text-orange-500" },
];

export default function AdminDashboard() {
  return (
    <PageLayout>
      <div className="bg-muted/30 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-3xl font-bold">Admin <span className="text-primary">Dashboard</span></h1>
              <p className="text-muted-foreground">Welcome back, Kenneth Ivan.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center border border-border"><Settings size={20} /></div>
              <div className="w-12 h-12 bg-primary text-black rounded-xl shadow-md flex items-center justify-center font-bold">K</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map(stat => (
              <Card key={stat.label} className="border-none shadow-sm rounded-2xl">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</CardTitle>
                  <stat.icon className={stat.color} size={20} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-black">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 border-none shadow-sm rounded-[2rem]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 size={20} className="text-primary" /> Growth Analytics</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px] flex items-center justify-center bg-muted/50 rounded-2xl mx-6 mb-6">
                <p className="text-muted-foreground font-medium italic">Interactive chart would render here</p>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-none shadow-sm rounded-[2rem]">
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <button className="w-full flex items-center justify-between p-4 bg-primary/10 rounded-xl hover:bg-primary/20 transition-colors group">
                    <span className="font-bold flex items-center gap-2"><Users size={18} /> Manage Students</span>
                    <BarChart3 size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors">
                    <span className="font-bold flex items-center gap-2"><FileText size={18} /> New Blog Post</span>
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors">
                    <span className="font-bold flex items-center gap-2"><MessageSquare size={18} /> View Messages</span>
                  </button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
