import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { Badge } from '@/src/components/ui/Badge';
import { Search, Plus, Package, AlertTriangle, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const inventoryItems = [
  { id: '1', name: 'Paracetamol 500mg', category: 'Medicine', stock: 1250, unit: 'Tablets', minStock: 500, status: 'In Stock', price: 0.15 },
  { id: '2', name: 'Surgical Masks', category: 'Disposable', stock: 450, unit: 'Boxes', minStock: 1000, status: 'Low Stock', price: 12.00 },
  { id: '3', name: 'Latex Gloves', category: 'Disposable', stock: 85, unit: 'Boxes', minStock: 200, status: 'Critical', price: 15.50 },
  { id: '4', name: 'Insulin Syringes', category: 'Equipment', stock: 2400, unit: 'Units', minStock: 1000, status: 'In Stock', price: 0.45 },
  { id: '5', name: 'Amoxicillin', category: 'Medicine', stock: 120, unit: 'Bottles', minStock: 200, status: 'Low Stock', price: 8.90 },
];

export const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-blue-600 text-white border-none">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Items</p>
                <h3 className="text-3xl font-bold mt-1">4,280</h3>
              </div>
              <div className="p-2 bg-white/10 rounded-lg">
                <Package size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs text-blue-100">
              <ArrowUpRight size={14} />
              <span className="font-bold">+12%</span> from last month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-amber-500 text-white border-none">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-amber-100 text-sm font-medium">Low Stock Alerts</p>
                <h3 className="text-3xl font-bold mt-1">12 Items</h3>
              </div>
              <div className="p-2 bg-white/10 rounded-lg">
                <AlertTriangle size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs text-amber-100">
              <span className="font-bold">Action Required</span> for 3 critical items
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm font-medium">Monthly Spend</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900">$8,420</h3>
              </div>
              <div className="p-2 bg-slate-50 rounded-lg text-slate-400">
                <ArrowDownRight size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs text-emerald-600">
              <ArrowDownRight size={14} />
              <span className="font-bold">-5%</span> optimization achieved
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Search inventory by name or category..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={18} />
            Filter
          </Button>
          <Button className="flex items-center gap-2">
            <Plus size={18} />
            Add Item
          </Button>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Item Name</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Category</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Stock Level</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Unit Price</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventoryItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-900">{item.name}</div>
                    <div className="text-xs text-slate-500">ID: INV-{item.id.padStart(4, '0')}</div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline">{item.category}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold text-slate-700">{item.stock} {item.unit}</span>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            item.status === 'Critical' ? "bg-red-500" : item.status === 'Low Stock' ? "bg-amber-500" : "bg-emerald-500"
                          )}
                          style={{ width: `${Math.min((item.stock / item.minStock) * 50, 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">${item.price.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <Badge variant={item.status === 'Critical' ? 'danger' : item.status === 'Low Stock' ? 'warning' : 'success'}>
                      {item.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm" className="text-blue-600">Restock</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
