import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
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

interface Maintenance {
  id: string;
  type: 'preventif' | 'korektif';
  merek: string;
  tipe: string;
  kerusakan: string;
  alatDibutuhkan: string;
  tanggal: string;
  status: 'scheduled' | 'in-progress' | 'completed';
}

export function MaintenanceList() {
  const [showDialog, setShowDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<Maintenance | null>(null);
  const [formData, setFormData] = useState({
    type: 'preventif' as 'preventif' | 'korektif',
    merek: '',
    tipe: '',
    kerusakan: '',
    alatDibutuhkan: '',
    tanggal: '',
    status: 'scheduled' as 'scheduled' | 'in-progress' | 'completed',
  });

  const [maintenances, setMaintenances] = useState<Maintenance[]>([
    {
      id: 'M001',
      type: 'preventif',
      merek: 'Hino',
      tipe: 'FM 260 JD',
      kerusakan: 'Service rutin',
      alatDibutuhkan: 'Oli mesin, filter oli, kunci sok',
      tanggal: '2025-11-20',
      status: 'scheduled',
    },
    {
      id: 'M002',
      type: 'korektif',
      merek: 'Komatsu',
      tipe: 'WA200',
      kerusakan: 'Sistem hidrolik bocor',
      alatDibutuhkan: 'Seal kit, oli hidrolik, kunci inggris',
      tanggal: '2025-11-18',
      status: 'in-progress',
    },
    {
      id: 'M003',
      type: 'preventif',
      merek: 'Mitsubishi',
      tipe: 'Colt Diesel',
      kerusakan: 'Ganti oli transmisi',
      alatDibutuhkan: 'Oli transmisi, gasket',
      tanggal: '2025-11-15',
      status: 'completed',
    },
  ]);

  const preventifList = maintenances.filter((m) => m.type === 'preventif');
  const korektifList = maintenances.filter((m) => m.type === 'korektif');

  const handleAdd = (type: 'preventif' | 'korektif') => {
    setEditingItem(null);
    setFormData({
      type,
      merek: '',
      tipe: '',
      kerusakan: '',
      alatDibutuhkan: '',
      tanggal: '',
      status: 'scheduled',
    });
    setShowDialog(true);
  };

  const handleEdit = (item: Maintenance) => {
    setEditingItem(item);
    setFormData({
      type: item.type,
      merek: item.merek,
      tipe: item.tipe,
      kerusakan: item.kerusakan,
      alatDibutuhkan: item.alatDibutuhkan,
      tanggal: item.tanggal,
      status: item.status,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus maintenance ini?')) {
      setMaintenances(maintenances.filter((m) => m.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setMaintenances(
        maintenances.map((m) =>
          m.id === editingItem.id ? { ...m, ...formData } : m
        )
      );
    } else {
      const newMaintenance: Maintenance = {
        id: `M${String(maintenances.length + 1).padStart(3, '0')}`,
        ...formData,
      };
      setMaintenances([...maintenances, newMaintenance]);
    }
    setShowDialog(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Badge variant="secondary">Scheduled</Badge>;
      case 'in-progress':
        return <Badge variant="default">In Progress</Badge>;
      case 'completed':
        return <Badge>Completed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const MaintenanceTable = ({ data }: { data: Maintenance[] }) => (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Merek</TableHead>
            <TableHead>Tipe</TableHead>
            <TableHead>Kerusakan/Deskripsi</TableHead>
            <TableHead>Alat Dibutuhkan</TableHead>
            <TableHead>Tanggal</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((m) => (
            <TableRow key={m.id}>
              <TableCell>{m.id}</TableCell>
              <TableCell>{m.merek}</TableCell>
              <TableCell>{m.tipe}</TableCell>
              <TableCell>{m.kerusakan}</TableCell>
              <TableCell>{m.alatDibutuhkan}</TableCell>
              <TableCell>{m.tanggal}</TableCell>
              <TableCell>{getStatusBadge(m.status)}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(m)}>
                    <Edit size={16} />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDelete(m.id)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  const MaintenanceCards = ({ data }: { data: Maintenance[] }) => (
    <div className="space-y-3">
      {data.map((m) => (
        <Card key={m.id} className="bg-white border-[#34656D]/20">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[#34656D]">{m.id}</p>
                <h3 className="text-[#334443]">{m.merek} - {m.tipe}</h3>
              </div>
              <div className="ml-2 flex-shrink-0">
                {getStatusBadge(m.status)}
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-[#34656D]">Kerusakan: </span>
                <span className="text-[#334443]">{m.kerusakan}</span>
              </div>
              <div>
                <span className="text-[#34656D]">Alat: </span>
                <span className="text-[#334443]">{m.alatDibutuhkan}</span>
              </div>
              <div>
                <span className="text-[#34656D]">Tanggal: </span>
                <span className="text-[#334443]">{m.tanggal}</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 border-[#34656D]/30 text-[#334443] hover:bg-[#FAEAB1]/30 h-9" 
                onClick={() => handleEdit(m)}
              >
                <Edit size={14} />
                <span className="ml-1.5 text-xs">Edit</span>
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="border-red-300 text-red-600 hover:bg-red-50 h-9 px-2.5" 
                onClick={() => handleDelete(m.id)}
              >
                <Trash2 size={14} />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h2>Maintenance</h2>
        <p className="text-[#34656D] text-sm">Manage preventive and corrective maintenance</p>
      </div>

      <Tabs defaultValue="preventif" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 bg-white border border-[#34656D]/20">
          <TabsTrigger value="preventif" className="data-[state=active]:bg-[#34656D] data-[state=active]:text-[#FAF8F1] text-xs sm:text-sm">
            Preventif (Mencegah)
          </TabsTrigger>
          <TabsTrigger value="korektif" className="data-[state=active]:bg-[#34656D] data-[state=active]:text-[#FAF8F1] text-xs sm:text-sm">
            Korektif (Perbaikan)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="preventif" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <p className="text-[#34656D] text-sm">Preventive maintenance untuk mencegah kerusakan</p>
            <Button 
              onClick={() => handleAdd('preventif')}
              className="bg-[#34656D] hover:bg-[#34656D]/90 text-[#FAF8F1] w-full sm:w-auto"
            >
              <Plus size={18} className="sm:w-4 sm:h-4" />
              <span className="ml-2">Add Preventif</span>
            </Button>
          </div>
          {/* Mobile Card View */}
          <div className="block lg:hidden">
            <MaintenanceCards data={preventifList} />
          </div>
          {/* Desktop Table View */}
          <Card className="hidden lg:block bg-white border-[#34656D]/20">
            <CardContent className="pt-6">
              <MaintenanceTable data={preventifList} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="korektif" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <p className="text-[#34656D] text-sm">Corrective maintenance untuk perbaikan</p>
            <Button 
              onClick={() => handleAdd('korektif')}
              className="bg-[#34656D] hover:bg-[#34656D]/90 text-[#FAF8F1] w-full sm:w-auto"
            >
              <Plus size={18} className="sm:w-4 sm:h-4" />
              <span className="ml-2">Add Korektif</span>
            </Button>
          </div>
          {/* Mobile Card View */}
          <div className="block lg:hidden">
            <MaintenanceCards data={korektifList} />
          </div>
          {/* Desktop Table View */}
          <Card className="hidden lg:block bg-white border-[#34656D]/20">
            <CardContent className="pt-6">
              <MaintenanceTable data={korektifList} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#334443]">
              {editingItem ? 'Edit Maintenance' : `Add ${formData.type === 'preventif' ? 'Preventif' : 'Korektif'} Maintenance`}
            </DialogTitle>
            <DialogDescription className="text-[#34656D]">
              Fill in the maintenance details
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="merek" className="text-[#334443]">Merek</Label>
                  <Input
                    id="merek"
                    value={formData.merek}
                    onChange={(e) => setFormData({ ...formData, merek: e.target.value })}
                    className="border-[#34656D]/30 focus:border-[#34656D]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tipe" className="text-[#334443]">Tipe</Label>
                  <Input
                    id="tipe"
                    value={formData.tipe}
                    onChange={(e) => setFormData({ ...formData, tipe: e.target.value })}
                    className="border-[#34656D]/30 focus:border-[#34656D]"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="kerusakan" className="text-[#334443]">
                  {formData.type === 'preventif' ? 'Deskripsi Service' : 'Kerusakan'}
                </Label>
                <Textarea
                  id="kerusakan"
                  value={formData.kerusakan}
                  onChange={(e) => setFormData({ ...formData, kerusakan: e.target.value })}
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="alatDibutuhkan" className="text-[#334443]">Alat yang Dibutuhkan</Label>
                <Textarea
                  id="alatDibutuhkan"
                  value={formData.alatDibutuhkan}
                  onChange={(e) => setFormData({ ...formData, alatDibutuhkan: e.target.value })}
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tanggal" className="text-[#334443]">Tanggal</Label>
                  <Input
                    id="tanggal"
                    type="date"
                    value={formData.tanggal}
                    onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                    className="border-[#34656D]/30 focus:border-[#34656D]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status" className="text-[#334443]">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger className="border-[#34656D]/30 focus:border-[#34656D]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setShowDialog(false)}
                className="w-full sm:w-auto border-[#34656D]/30 text-[#334443]"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                className="w-full sm:w-auto bg-[#34656D] hover:bg-[#34656D]/90 text-[#FAF8F1]"
              >
                {editingItem ? 'Update' : 'Add'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}