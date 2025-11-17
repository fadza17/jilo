import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2, Search, CheckCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface JobOrder {
  id: string;
  kepadaSiapa: string;
  namaAlat: string;
  keluhan: string;
  tanggal: string;
  accSiapa: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
}

export function JobOrderList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<JobOrder | null>(null);
  const [formData, setFormData] = useState({
    kepadaSiapa: '',
    namaAlat: '',
    keluhan: '',
    tanggal: '',
    accSiapa: '',
    status: 'pending' as 'pending' | 'approved' | 'rejected' | 'completed',
  });

  const [jobOrders, setJobOrders] = useState<JobOrder[]>([
    {
      id: 'JO001',
      kepadaSiapa: 'Mekanik - Dedi Supriatna',
      namaAlat: 'Truck B 1234 AB (Hino FM 260 JD)',
      keluhan: 'Mesin overheat, radiator bocor',
      tanggal: '2025-11-16',
      accSiapa: 'Supervisor Maintenance',
      status: 'pending',
    },
    {
      id: 'JO002',
      kepadaSiapa: 'Mekanik - Eko Prasetyo',
      namaAlat: 'Wheel Loader WL-001 (Komatsu WA200)',
      keluhan: 'Sistem hidrolik lemah, perlu service',
      tanggal: '2025-11-15',
      accSiapa: 'Manager Operasional',
      status: 'approved',
    },
    {
      id: 'JO003',
      kepadaSiapa: 'Mekanik - Fajar Nugroho',
      namaAlat: 'Truck Mixer TM-005 (Mitsubishi Colt Diesel)',
      keluhan: 'Mixer tidak berputar, motor rusak',
      tanggal: '2025-11-14',
      accSiapa: 'Supervisor Maintenance',
      status: 'approved',
    },
    {
      id: 'JO004',
      kepadaSiapa: 'Mekanik - Dedi Supriatna',
      namaAlat: 'Batching Plant BP-01',
      keluhan: 'Conveyor belt macet',
      tanggal: '2025-11-10',
      accSiapa: 'Manager Operasional',
      status: 'completed',
    },
  ]);

  const filteredJobOrders = jobOrders.filter(
    (jo) =>
      jo.kepadaSiapa.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jo.namaAlat.toLowerCase().includes(searchQuery.toLowerCase()) ||
      jo.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      kepadaSiapa: '',
      namaAlat: '',
      keluhan: '',
      tanggal: '',
      accSiapa: '',
      status: 'pending',
    });
    setShowDialog(true);
  };

  const handleEdit = (item: JobOrder) => {
    setEditingItem(item);
    setFormData({
      kepadaSiapa: item.kepadaSiapa,
      namaAlat: item.namaAlat,
      keluhan: item.keluhan,
      tanggal: item.tanggal,
      accSiapa: item.accSiapa,
      status: item.status,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus job order ini?')) {
      setJobOrders(jobOrders.filter((jo) => jo.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setJobOrders(
        jobOrders.map((jo) =>
          jo.id === editingItem.id ? { ...jo, ...formData } : jo
        )
      );
    } else {
      const newJobOrder: JobOrder = {
        id: `JO${String(jobOrders.length + 1).padStart(3, '0')}`,
        ...formData,
      };
      setJobOrders([...jobOrders, newJobOrder]);
    }
    setShowDialog(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'approved':
        return <Badge variant="default">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      case 'completed':
        return <Badge>Completed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Job Order Request</h2>
          <p className="text-gray-600">Manage work order requests</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus size={16} />
          Create Job Order
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Cari job order..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No. JO</TableHead>
                <TableHead>Kepada Siapa</TableHead>
                <TableHead>Nama Alat</TableHead>
                <TableHead>Keluhan</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>ACC Siapa</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredJobOrders.map((jo) => (
                <TableRow key={jo.id}>
                  <TableCell>{jo.id}</TableCell>
                  <TableCell>{jo.kepadaSiapa}</TableCell>
                  <TableCell>{jo.namaAlat}</TableCell>
                  <TableCell className="max-w-xs">
                    <p className="truncate">{jo.keluhan}</p>
                  </TableCell>
                  <TableCell>{jo.tanggal}</TableCell>
                  <TableCell>{jo.accSiapa}</TableCell>
                  <TableCell>{getStatusBadge(jo.status)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(jo)}>
                        <Edit size={16} />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(jo.id)}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Job Order' : 'Create Job Order'}</DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update job order information' : 'Create new work order request'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="kepadaSiapa">Kepada Siapa</Label>
                  <Input
                    id="kepadaSiapa"
                    value={formData.kepadaSiapa}
                    onChange={(e) => setFormData({ ...formData, kepadaSiapa: e.target.value })}
                    placeholder="e.g., Mekanik - Dedi Supriatna"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tanggal">Tanggal</Label>
                  <Input
                    id="tanggal"
                    type="date"
                    value={formData.tanggal}
                    onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="namaAlat">Nama Alat</Label>
                <Input
                  id="namaAlat"
                  value={formData.namaAlat}
                  onChange={(e) => setFormData({ ...formData, namaAlat: e.target.value })}
                  placeholder="e.g., Truck B 1234 AB (Hino FM 260 JD)"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keluhan">Keluhan</Label>
                <Textarea
                  id="keluhan"
                  value={formData.keluhan}
                  onChange={(e) => setFormData({ ...formData, keluhan: e.target.value })}
                  placeholder="Deskripsikan masalah yang terjadi..."
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="accSiapa">ACC Siapa</Label>
                  <Input
                    id="accSiapa"
                    value={formData.accSiapa}
                    onChange={(e) => setFormData({ ...formData, accSiapa: e.target.value })}
                    placeholder="e.g., Supervisor Maintenance"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowDialog(false)}>
                Cancel
              </Button>
              <Button type="submit">{editingItem ? 'Update' : 'Create'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
