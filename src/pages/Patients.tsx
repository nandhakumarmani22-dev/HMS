import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Input } from '@/src/components/ui/Input';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Search, Plus, User, FileText, History, MoreVertical } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const initialPatients = [
  { id: '1', name: 'John Doe', email: 'john@example.com', age: 45, gender: 'Male', lastVisit: '2024-03-10', status: 'Stable' },
  { id: '2', name: 'Sarah Smith', email: 'sarah@example.com', age: 32, gender: 'Female', lastVisit: '2024-03-12', status: 'Critical' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', age: 28, gender: 'Male', lastVisit: '2024-03-08', status: 'Recovering' },
  { id: '4', name: 'Emma Wilson', email: 'emma@example.com', age: 54, gender: 'Female', lastVisit: '2024-03-11', status: 'Stable' },
];

export const Patients = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [patients, setPatients] = useState(initialPatients);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Search patients by name or email..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          Add New Patient
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="hover:border-blue-200 transition-colors cursor-pointer group">
            <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  {patient.name[0]}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{patient.name}</h4>
                  <p className="text-sm text-slate-500">{patient.email} • {patient.age} years • {patient.gender}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-8">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Last Visit</span>
                  <span className="text-sm font-medium text-slate-700">{patient.lastVisit}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Status</span>
                  <Badge variant={patient.status === 'Critical' ? 'danger' : patient.status === 'Recovering' ? 'warning' : 'success'}>
                    {patient.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" title="Medical Records">
                    <FileText size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" title="Visit History">
                    <History size={18} />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical size={18} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredPatients.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-200">
            <User className="mx-auto text-slate-300 mb-4" size={48} />
            <h3 className="text-lg font-medium text-slate-900">No patients found</h3>
            <p className="text-slate-500">Try adjusting your search or add a new patient record.</p>
          </div>
        )}
      </div>
    </div>
  );
};
