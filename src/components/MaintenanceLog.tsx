import { useState } from 'react';
import { UserRole, MaintenanceRecord } from '../App';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search, Download } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface MaintenanceLogProps {
  userRole: UserRole;
}

export function MaintenanceLog({ userRole }: MaintenanceLogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Mock maintenance log data
  const maintenanceLog: MaintenanceRecord[] = [
    {
      id: '1',
      equipmentId: '1',
      equipmentName: 'Hydraulic Press HP-001',
      type: 'preventive',
      status: 'completed',
      scheduledDate: '2025-10-15',
      completedDate: '2025-10-15',
      technician: 'John Smith',
      description: 'Quarterly preventive maintenance',
      notes: 'All systems functioning normally. Replaced hydraulic fluid.',
      priority: 'medium',
    },
    {
      id: '2',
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
      id: '3',
      equipmentId: '6',
      equipmentName: 'Generator GEN-003',
      type: 'preventive',
      status: 'in-progress',
      scheduledDate: '2025-11-10',
      technician: 'Sarah Johnson',
      description: 'Bi-annual generator service',
      priority: 'medium',
    },
    {
      id: '4',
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
      id: '5',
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
      id: '6',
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
      id: '7',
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
      id: '8',
      equipmentId: '8',
      equipmentName: 'Cooling Tower CT-201',
      type: 'inspection',
      status: 'completed',
      scheduledDate: '2025-09-15',
      completedDate: '2025-09-16',
      technician: 'Mike Davis',
      description: 'Summer performance check',
      notes: 'Minor cleaning performed. All components within spec.',
      priority: 'low',
    },
    {
      id: '9',
      equipmentId: '1',
      equipmentName: 'Hydraulic Press HP-001',
      type: 'corrective',
      status: 'completed',
      scheduledDate: '2025-07-20',
      completedDate: '2025-07-22',
      technician: 'Sarah Johnson',
      description: 'Pressure valve malfunction',
      notes: 'Replaced faulty pressure valve. System tested and operational.',
      priority: 'high',
    },
    {
      id: '10',
      equipmentId: '2',
      equipmentName: 'CNC Machine CNC-205',
      type: 'preventive',
      status: 'completed',
      scheduledDate: '2025-08-05',
      completedDate: '2025-08-05',
      technician: 'John Smith',
      description: 'Quarterly maintenance',
      notes: 'Lubrication and cleaning performed. All axes calibrated.',
      priority: 'medium',
    },
  ];

  const filteredLog = maintenanceLog.filter((record) => {
    const matchesSearch =
      record.equipmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.technician.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || record.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Maintenance Log</h2>
          <p className="text-gray-600">Complete history of all maintenance activities</p>
        </div>
        <Button variant="outline">
          <Download size={16} />
          Export Log
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="preventive">Preventive</SelectItem>
                <SelectItem value="corrective">Corrective</SelectItem>
                <SelectItem value="inspection">Inspection</SelectItem>
              </SelectContent>
            </Select>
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
          </div>
        </CardContent>
      </Card>

      {/* Maintenance Log Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipment</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Scheduled</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead>Technician</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLog.map((record) => (
                  <TableRow key={record.id} className="cursor-pointer hover:bg-gray-50">
                    <TableCell>{record.equipmentName}</TableCell>
                    <TableCell className="max-w-xs">
                      <div>
                        <p>{record.description}</p>
                        {record.notes && (
                          <p className="text-gray-500 text-xs mt-1 truncate">{record.notes}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="capitalize">{record.type}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(record.status)}>{record.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getPriorityColor(record.priority)}>{record.priority}</Badge>
                    </TableCell>
                    <TableCell>{record.scheduledDate}</TableCell>
                    <TableCell>{record.completedDate || '-'}</TableCell>
                    <TableCell>{record.technician}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {filteredLog.length === 0 && (
            <div className="py-12 text-center text-gray-500">
              No maintenance logs found matching your filters.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
