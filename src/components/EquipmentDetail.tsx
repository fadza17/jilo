import { UserRole, Equipment, MaintenanceRecord } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ArrowLeft, Edit, Trash2, Calendar, FileText, AlertCircle } from 'lucide-react';
import { Separator } from './ui/separator';

interface EquipmentDetailProps {
  equipmentId: string;
  userRole: UserRole;
  onBack: () => void;
}

export function EquipmentDetail({ equipmentId, userRole, onBack }: EquipmentDetailProps) {
  // Mock equipment data
  const equipment: Equipment = {
    id: equipmentId,
    name: 'Hydraulic Press HP-001',
    category: 'Manufacturing',
    location: 'Building A - Floor 1',
    status: 'operational',
    lastMaintenance: '2025-10-15',
    nextMaintenance: '2026-01-15',
    model: 'HP-5000X',
    serialNumber: 'SN-HP-2023-001',
    purchaseDate: '2023-01-15',
    warrantyExpiry: '2026-01-15',
  };

  // Mock maintenance history
  const maintenanceHistory: MaintenanceRecord[] = [
    {
      id: '1',
      equipmentId: equipmentId,
      equipmentName: equipment.name,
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
      equipmentId: equipmentId,
      equipmentName: equipment.name,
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
      id: '3',
      equipmentId: equipmentId,
      equipmentName: equipment.name,
      type: 'inspection',
      status: 'completed',
      scheduledDate: '2025-04-10',
      completedDate: '2025-04-10',
      technician: 'Mike Davis',
      description: 'Routine safety inspection',
      notes: 'Passed all safety checks. Minor adjustments made to alignment.',
      priority: 'low',
    },
  ];

  const getStatusColor = (status: Equipment['status']) => {
    switch (status) {
      case 'operational':
        return 'default';
      case 'maintenance':
        return 'secondary';
      case 'offline':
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
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h2>{equipment.name}</h2>
            <p className="text-gray-600">{equipment.model}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={getStatusColor(equipment.status)} className="text-sm">
            {equipment.status}
          </Badge>
          {(userRole === 'admin' || userRole === 'technician') && (
            <>
              <Button variant="outline" size="sm">
                <Edit size={16} />
                Edit
              </Button>
              {userRole === 'admin' && (
                <Button variant="outline" size="sm">
                  <Trash2 size={16} />
                  Delete
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Equipment Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Equipment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Serial Number</p>
                <p>{equipment.serialNumber}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Category</p>
                <p>{equipment.category}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Location</p>
                <p>{equipment.location}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Model</p>
                <p>{equipment.model}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Purchase Date</p>
                <p>{equipment.purchaseDate}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Warranty Expiry</p>
                <p>{equipment.warrantyExpiry}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-gray-600 text-sm">Last Maintenance</p>
              <p>{equipment.lastMaintenance}</p>
            </div>
            <Separator />
            <div>
              <p className="text-gray-600 text-sm">Next Scheduled</p>
              <p>{equipment.nextMaintenance}</p>
            </div>
            {(userRole === 'admin' || userRole === 'technician') && (
              <>
                <Separator />
                <Button className="w-full">
                  <Calendar size={16} />
                  Schedule Maintenance
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Maintenance History */}
      <Card>
        <CardHeader>
          <CardTitle>Maintenance History</CardTitle>
          <CardDescription>Complete record of all maintenance activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {maintenanceHistory.map((record, index) => (
              <div key={record.id}>
                {index > 0 && <Separator className="my-4" />}
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p>{record.description}</p>
                        <Badge variant={getPriorityColor(record.priority)} className="text-xs">
                          {record.priority}
                        </Badge>
                        <Badge variant="outline" className="text-xs capitalize">
                          {record.type}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm">
                        Scheduled: {record.scheduledDate}
                        {record.completedDate && ` • Completed: ${record.completedDate}`}
                      </p>
                      <p className="text-gray-600 text-sm">Technician: {record.technician}</p>
                    </div>
                    <Badge variant="default">
                      {record.status}
                    </Badge>
                  </div>
                  {record.notes && (
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm"><span className="text-gray-600">Notes:</span> {record.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      {(userRole === 'admin' || userRole === 'technician') && (
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline">
                <FileText size={16} />
                Log Maintenance
              </Button>
              <Button variant="outline">
                <AlertCircle size={16} />
                Report Issue
              </Button>
              <Button variant="outline">
                Change Status
              </Button>
              <Button variant="outline">
                View Documents
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
