import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Badge';
import { Calendar as CalendarIcon, Clock, MapPin, Phone, Mail, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { format } from 'date-fns';

const appointments = [
  { id: '1', patient: 'John Doe', doctor: 'Dr. Sarah Smith', date: new Date(), time: '10:30 AM', type: 'General Checkup', status: 'Confirmed' },
  { id: '2', patient: 'Emma Wilson', doctor: 'Dr. Mike Johnson', date: new Date(), time: '11:45 AM', type: 'Cardiology', status: 'Pending' },
  { id: '3', patient: 'Robert Brown', doctor: 'Dr. Sarah Smith', date: new Date(), time: '02:00 PM', type: 'Follow-up', status: 'Confirmed' },
  { id: '4', patient: 'Alice Davis', doctor: 'Dr. Mike Johnson', date: new Date(), time: '03:30 PM', type: 'Consultation', status: 'Cancelled' },
];

export const Appointments = () => {
  const [filter, setFilter] = useState('All');

  const filteredAppointments = filter === 'All' 
    ? appointments 
    : appointments.filter(a => a.status === filter);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm">
          {['All', 'Confirmed', 'Pending', 'Cancelled'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-1.5 text-sm font-medium rounded-md transition-all",
                filter === f ? "bg-blue-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-900"
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <Button className="flex items-center gap-2">
          <CalendarIcon size={18} />
          Book Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredAppointments.map((app) => (
          <Card key={app.id} className="overflow-hidden group">
            <div className={cn(
              "h-1.5 w-full",
              app.status === 'Confirmed' ? "bg-emerald-500" : app.status === 'Pending' ? "bg-amber-500" : "bg-red-500"
            )} />
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-slate-600">
                    <span className="text-[10px] font-bold uppercase text-slate-400">{format(app.date, 'MMM')}</span>
                    <span className="text-xl font-bold leading-none">{format(app.date, 'dd')}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">{app.patient}</h4>
                    <p className="text-sm text-slate-500 font-medium">{app.type}</p>
                  </div>
                </div>
                <Badge variant={app.status === 'Confirmed' ? 'success' : app.status === 'Pending' ? 'warning' : 'danger'}>
                  {app.status}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock size={16} className="text-slate-400" />
                  {app.time}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <User size={16} className="text-slate-400" />
                  {app.doctor}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin size={16} className="text-slate-400" />
                  Room 402, Block B
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone size={16} className="text-slate-400" />
                  +1 234 567 890
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
                <Button variant="ghost" size="sm" className="text-slate-500">Reschedule</Button>
                {app.status === 'Pending' && (
                  <>
                    <Button variant="outline" size="sm" className="text-red-500 border-red-100 hover:bg-red-50">Cancel</Button>
                    <Button variant="primary" size="sm">Confirm</Button>
                  </>
                )}
                {app.status === 'Confirmed' && (
                  <Button variant="outline" size="sm" className="text-blue-600 border-blue-100 hover:bg-blue-50">View Details</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

import { User } from 'lucide-react';
