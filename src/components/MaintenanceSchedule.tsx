import { useState } from 'react';
import { UserRole, MaintenanceRecord } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, Plus, Filter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface MaintenanceScheduleProps {
  userRole: UserRole;
}

export function MaintenanceSchedule({ userRole }: MaintenanceScheduleProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Mock maintenance records
  const maintenanceRecords: MaintenanceRecord[] = [
    {
      id: '1',
      equipmentId: '3',
      equipmentName: 'Air Compressor AC-150',
      type: 'preventive',
      status: 'overdue',
      scheduledDate: '2025-11-14',
      technician: 'Unassigned',
      description: 'Quarterly preventive maintenance',
      priority: 'high',
    },
    {
      id: '2',
      equipmentId: '5',
      equipmentName: 'Forklift FK-022',
      type: 'inspection',
      status: 'scheduled',
      scheduledDate: '2025-11-19',
      technician: 'Sarah Johnson',
      description: 'Annual safety inspection',
      priority: 'medium',
    },
    {
      id: '3',
      equipmentId: '7',
      equipmentName: 'Welding Machine WM-088',
      type: 'preventive',
      status: 'scheduled',
      scheduledDate: '2025-11-20',
      technician: 'John Smith',
      description: 'Preventive maintenance and calibration',
      priority: 'low',
    },
    {
      id: '4',
      equipmentId: '8',
      equipmentName: 'Cooling Tower CT-201',
      type: 'preventive',
      status: 'scheduled',
      scheduledDate: '2025-12-15',
      technician: 'Mike Davis',
      description: 'Winter preparation and maintenance',
      priority: 'medium',
    },
    {
      id: '5',
      equipmentId: '4',
      equipmentName: 'Conveyor Belt CB-112',
      type: 'corrective',
      status: 'in-progress',
      scheduledDate: '2025-11-15',
      technician: 'Sarah Johnson',
      description: 'Belt alignment and motor repair',
      priority: 'critical',
    },
    {
      id: '6',
      equipmentId: '1',
      equipmentName: 'Hydraulic Press HP-001',
      type: 'preventive',
      status: 'completed',
      scheduledDate: '2025-10-15',
      completedDate: '2025-10-15',
      technician: 'John Smith',
      description: 'Quarterly preventive maintenance',
      notes: 'All systems functioning normally',
      priority: 'medium',
    },
    {
      id: '7',
      equipmentId: '2',
      equipmentName: 'CNC Machine CNC-205',
      type: 'inspection',
      status: 'completed',
      scheduledDate: '2025-11-01',
      completedDate: '2025-11-01',
      technician: 'Mike Davis',
      description: 'Monthly calibration check',
      notes: 'Calibration verified and documented',
      priority: 'low',
    },
    {
      id: '8',
      equipmentId: '1',
      equipmentName: 'Hydraulic Press HP-001',
      type: 'preventive',
      status: 'scheduled',
      scheduledDate: '2026-01-15',
      technician: 'John Smith',
      description: 'Quarterly preventive maintenance',
      priority: 'medium',
    },
  ];

  const filterRecords = (records: MaintenanceRecord[]) => {
    return records.filter((record) => {
      const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || record.priority === priorityFilter;
      return matchesStatus && matchesPriority;
    });
  };

  const upcomingRecords = filterRecords(
    maintenanceRecords.filter((r) => r.status === 'scheduled' || r.status === 'in-progress')
  );
  const overdueRecords = filterRecords(maintenanceRecords.filter((r) => r.status === 'overdue'));
  const completedRecords = filterRecords(maintenanceRecords.filter((r) => r.status === 'completed'));

  const getStatusColor = (status: MaintenanceRecord['status']) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'scheduled':
        return 'secondary';
      case 'in-progress':
        return 'default';
      case 'overdue':
        return 'destructive';
    }
  };

  const getPriorityColor = (priority: MaintenanceRecord['priority']) => {
    switch (priority) {
      case 'critical':
      case 'high':
        return 'destructive';
      case 'medium':
        return 'default';
      case 'low':
        return 'secondary';
    }
  };

  const MaintenanceCard = ({ record }: { record: MaintenanceRecord }) => (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{record.equipmentName}</CardTitle>
            <CardDescription>{record.description}</CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant={getPriorityColor(record.priority)}>{record.priority}</Badge>
            <Badge variant={getStatusColor(record.status)}>{record.status}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Type:</span>
            <span className="capitalize">{record.type}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Scheduled Date:</span>
            <span>{record.scheduledDate}</span>
          </div>
          {record.completedDate && (
            <div className="flex justify-between">
              <span className="text-gray-600">Completed Date:</span>
              <span>{record.completedDate}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">Technician:</span>
            <span>{record.technician}</span>
          </div>
          {record.notes && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <p className="text-gray-600 text-xs">Notes:</p>
              <p className="text-sm">{record.notes}</p>
            </div>
          )}
        </div>
        {(userRole === 'admin' || userRole === 'technician') && record.status !== 'completed' && (
          <div className="flex gap-2 mt-4">
            <Button size="sm" className="flex-1">
              {record.status === 'scheduled' ? 'Start' : 'Update'}
            </Button>
            <Button size="sm" variant="outline">
              Edit
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Maintenance Schedule</h2>
          <p className="text-gray-600">View and manage maintenance activities</p>
        </div>
        {(userRole === 'admin' || userRole === 'technician') && (
          <Button>
            <Plus size={16} />
            Schedule Maintenance
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingRecords.length})
          </TabsTrigger>
          <TabsTrigger value="overdue">
            Overdue ({overdueRecords.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completedRecords.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingRecords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingRecords.map((record) => (
                <MaintenanceCard key={record.id} record={record} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-gray-500">
                No upcoming maintenance scheduled.
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="overdue" className="space-y-4">
          {overdueRecords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {overdueRecords.map((record) => (
                <MaintenanceCard key={record.id} record={record} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-gray-500">
                No overdue maintenance.
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedRecords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {completedRecords.map((record) => (
                <MaintenanceCard key={record.id} record={record} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-gray-500">
                No completed maintenance records.
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
