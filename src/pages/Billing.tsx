import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { CreditCard, Download, FileText, Search, Filter, ArrowUpRight, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const invoices = [
  { id: 'INV-001', patient: 'John Doe', date: '2024-03-12', amount: 1250.00, status: 'Paid', method: 'Insurance' },
  { id: 'INV-002', patient: 'Sarah Smith', date: '2024-03-11', amount: 450.50, status: 'Pending', method: 'Credit Card' },
  { id: 'INV-003', patient: 'Mike Johnson', date: '2024-03-10', amount: 85.00, status: 'Overdue', method: 'Cash' },
  { id: 'INV-004', patient: 'Emma Wilson', date: '2024-03-09', amount: 2100.00, status: 'Paid', method: 'Insurance' },
  { id: 'INV-005', patient: 'Robert Brown', date: '2024-03-08', amount: 320.00, status: 'Paid', method: 'Debit Card' },
];

export const Billing = () => {
  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm font-medium">Total Revenue (MTD)</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900">$42,850</h3>
              </div>
              <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                <ArrowUpRight size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="success">+18%</Badge>
              <span className="text-xs text-slate-400">vs last month</span>
            </div>
          </CardContent>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500" />
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm font-medium">Pending Payments</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900">$8,120</h3>
              </div>
              <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                <Clock size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">12 Invoices awaiting payment</span>
            </div>
          </CardContent>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500" />
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-slate-500 text-sm font-medium">Insurance Claims</p>
                <h3 className="text-3xl font-bold mt-1 text-slate-900">24 Active</h3>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <CheckCircle2 size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">85% Approval rate</span>
            </div>
          </CardContent>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500" />
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <h3 className="text-xl font-bold text-slate-900">Recent Invoices</h3>
          <Badge variant="outline">Last 30 Days</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Filter size={16} /> Filter
          </Button>
          <Button size="sm" className="flex items-center gap-2">
            <CreditCard size={16} /> New Payment
          </Button>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Invoice ID</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Patient</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Date</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Amount</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Method</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-slate-400" />
                      <span className="font-medium text-slate-900">{inv.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700 font-medium">{inv.patient}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{inv.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">${inv.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{inv.method}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={inv.status === 'Paid' ? 'success' : inv.status === 'Pending' ? 'warning' : 'danger'}>
                      {inv.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-blue-600">
                      <Download size={18} />
                    </Button>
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
