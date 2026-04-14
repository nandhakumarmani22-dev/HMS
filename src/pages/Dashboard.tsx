import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Users, Calendar, Package, TrendingUp, Activity, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const data = [
  { name: 'Mon', appointments: 12, billing: 4500 },
  { name: 'Tue', appointments: 19, billing: 5200 },
  { name: 'Wed', appointments: 15, billing: 4800 },
  { name: 'Thu', appointments: 22, billing: 6100 },
  { name: 'Fri', appointments: 30, billing: 8500 },
  { name: 'Sat', appointments: 10, billing: 3200 },
  { name: 'Sun', appointments: 5, billing: 1500 },
];

const stats = [
  { label: 'Total Patients', value: '1,284', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Appointments', value: '42', icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Inventory Alert', value: '8 Items', icon: Package, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Revenue', value: '$12,450', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
];

export const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6 flex items-center gap-4">
              <div className={cn("p-3 rounded-xl", stat.bg)}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <h4 className="text-2xl font-bold text-slate-900">{stat.value}</h4>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Hospital Activity</CardTitle>
            <CardDescription>Appointments and revenue trends over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="appointments" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Appointments</CardTitle>
            <CardDescription>Upcoming consultations for today.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { name: 'John Doe', time: '10:30 AM', type: 'Checkup', status: 'Confirmed' },
              { name: 'Sarah Smith', time: '11:15 AM', type: 'Emergency', status: 'Waiting' },
              { name: 'Mike Johnson', time: '01:00 PM', type: 'Follow-up', status: 'Confirmed' },
              { name: 'Emma Wilson', time: '02:30 PM', type: 'Consultation', status: 'Confirmed' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-medium group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    {item.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock size={12} /> {item.time} • {item.type}
                    </p>
                  </div>
                </div>
                <Badge variant={item.status === 'Confirmed' ? 'success' : 'warning'}>
                  {item.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Hospital Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Inventory Status</CardTitle>
            <CardDescription>Critical supplies tracking.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { item: 'Surgical Masks', stock: 85, status: 'Good' },
              { item: 'Latex Gloves', stock: 12, status: 'Low' },
              { item: 'Syringes', stock: 45, status: 'Good' },
              { item: 'Sanitizer', stock: 5, status: 'Critical' },
            ].map((supply, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">{supply.item}</span>
                <div className="flex items-center gap-4 flex-1 max-w-[200px] ml-4">
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full",
                        supply.stock < 10 ? "bg-red-500" : supply.stock < 30 ? "bg-amber-500" : "bg-emerald-500"
                      )}
                      style={{ width: `${supply.stock}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-500 min-w-[30px]">{supply.stock}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Real-time operational metrics.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-6">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle className="text-slate-100" strokeWidth="8" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
                <circle className="text-blue-600" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="50.24" strokeLinecap="round" stroke="currentColor" fill="transparent" r="40" cx="50" cy="50" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-slate-900">80%</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Efficiency</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

import { cn } from '@/src/lib/utils';
