import { useState } from 'react';
import { UserRole, Equipment } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Search, Plus, Filter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface EquipmentListProps {
  userRole: UserRole;
  onEquipmentSelect: (equipmentId: string) => void;
}

export function EquipmentList({ userRole, onEquipmentSelect }: EquipmentListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Mock equipment data
  const equipment: Equipment[] = [
    {
      id: '1',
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
    },
    {
      id: '2',
      name: 'CNC Machine CNC-205',
      category: 'Manufacturing',
      location: 'Building A - Floor 2',
      status: 'operational',
      lastMaintenance: '2025-11-01',
      nextMaintenance: '2026-02-01',
      model: 'CNC-Pro 3000',
      serialNumber: 'SN-CNC-2022-205',
      purchaseDate: '2022-06-20',
      warrantyExpiry: '2025-06-20',
    },
    {
      id: '3',
      name: 'Air Compressor AC-150',
      category: 'HVAC',
      location: 'Building B - Basement',
      status: 'maintenance',
      lastMaintenance: '2025-09-10',
      nextMaintenance: '2025-11-18',
      model: 'AC-Industrial 150',
      serialNumber: 'SN-AC-2021-150',
      purchaseDate: '2021-03-10',
      warrantyExpiry: '2024-03-10',
    },
    {
      id: '4',
      name: 'Conveyor Belt CB-112',
      category: 'Material Handling',
      location: 'Warehouse 1',
      status: 'offline',
      lastMaintenance: '2025-08-20',
      nextMaintenance: '2025-11-20',
      model: 'CB-Heavy Duty',
      serialNumber: 'SN-CB-2020-112',
      purchaseDate: '2020-11-05',
      warrantyExpiry: '2023-11-05',
    },
    {
      id: '5',
      name: 'Forklift FK-022',
      category: 'Material Handling',
      location: 'Warehouse 2',
      status: 'operational',
      lastMaintenance: '2025-10-25',
      nextMaintenance: '2025-11-19',
      model: 'FK-3000',
      serialNumber: 'SN-FK-2023-022',
      purchaseDate: '2023-04-12',
      warrantyExpiry: '2026-04-12',
    },
    {
      id: '6',
      name: 'Generator GEN-003',
      category: 'Power',
      location: 'Building C - Roof',
      status: 'maintenance',
      lastMaintenance: '2025-11-10',
      nextMaintenance: '2026-02-10',
      model: 'GEN-500KW',
      serialNumber: 'SN-GEN-2022-003',
      purchaseDate: '2022-08-15',
      warrantyExpiry: '2027-08-15',
    },
    {
      id: '7',
      name: 'Welding Machine WM-088',
      category: 'Manufacturing',
      location: 'Building A - Floor 1',
      status: 'operational',
      lastMaintenance: '2025-10-05',
      nextMaintenance: '2025-11-20',
      model: 'WM-Pro 2000',
      serialNumber: 'SN-WM-2023-088',
      purchaseDate: '2023-02-28',
      warrantyExpiry: '2026-02-28',
    },
    {
      id: '8',
      name: 'Cooling Tower CT-201',
      category: 'HVAC',
      location: 'Building B - Roof',
      status: 'operational',
      lastMaintenance: '2025-09-15',
      nextMaintenance: '2025-12-15',
      model: 'CT-5000',
      serialNumber: 'SN-CT-2021-201',
      purchaseDate: '2021-05-20',
      warrantyExpiry: '2026-05-20',
    },
  ];

  const filteredEquipment = equipment.filter((eq) => {
    const matchesSearch =
      eq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eq.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      eq.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || eq.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || eq.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const categories = Array.from(new Set(equipment.map((eq) => eq.category)));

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Equipment Inventory</h2>
          <p className="text-gray-600">Manage and track all equipment</p>
        </div>
        {(userRole === 'admin' || userRole === 'technician') && (
          <Button>
            <Plus size={16} />
            Add Equipment
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Search equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="operational">Operational</SelectItem>
                <SelectItem value="maintenance">In Maintenance</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEquipment.map((eq) => (
          <Card
            key={eq.id}
            className="cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onEquipmentSelect(eq.id)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{eq.name}</CardTitle>
                  <CardDescription>{eq.model}</CardDescription>
                </div>
                <Badge variant={getStatusColor(eq.status)}>{eq.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span>{eq.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span>{eq.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Serial #:</span>
                  <span>{eq.serialNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Next Maintenance:</span>
                  <span>{eq.nextMaintenance}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEquipment.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No equipment found matching your filters.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
