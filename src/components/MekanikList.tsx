import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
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

interface Mekanik {
  id: string;
  nama: string;
  alamat: string;
  noTelepon: string;
  tanggalLahir: string;
  sim: string;
  status: 'active' | 'inactive' | 'on-leave';
}

export function MekanikList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<Mekanik | null>(null);
  const [formData, setFormData] = useState({
    nama: '',
    alamat: '',
    noTelepon: '',
    tanggalLahir: '',
    sim: '',
    status: 'active' as 'active' | 'inactive' | 'on-leave',
  });

  const [mekaniks, setMekaniks] = useState<Mekanik[]>([
    {
      id: 'MKN001',
      nama: 'Dedi Supriatna',
      alamat: 'Jl. Raya Bogor No. 88, Bogor',
      noTelepon: '081277778888',
      tanggalLahir: '1987-11-25',
      sim: 'SIM C',
      status: 'active',
    },
    {
      id: 'MKN002',
      nama: 'Eko Prasetyo',
      alamat: 'Jl. Veteran No. 12, Semarang',
      noTelepon: '081366667777',
      tanggalLahir: '1992-07-18',
      sim: 'SIM A',
      status: 'active',
    },
    {
      id: 'MKN003',
      nama: 'Fajar Nugroho',
      alamat: 'Jl. Diponegoro No. 34, Yogyakarta',
      noTelepon: '081244445555',
      tanggalLahir: '1989-12-05',
      sim: 'SIM C',
      status: 'active',
    },
  ]);

  const filteredMekaniks = mekaniks.filter(
    (m) =>
      m.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.noTelepon.includes(searchQuery) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      nama: '',
      alamat: '',
      noTelepon: '',
      tanggalLahir: '',
      sim: '',
      status: 'active',
    });
    setShowDialog(true);
  };

  const handleEdit = (item: Mekanik) => {
    setEditingItem(item);
    setFormData({
      nama: item.nama,
      alamat: item.alamat,
      noTelepon: item.noTelepon,
      tanggalLahir: item.tanggalLahir,
      sim: item.sim,
      status: item.status,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus mekanik ini?')) {
      setMekaniks(mekaniks.filter((m) => m.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setMekaniks(
        mekaniks.map((m) =>
          m.id === editingItem.id ? { ...m, ...formData } : m
        )
      );
    } else {
      const newMekanik: Mekanik = {
        id: `MKN${String(mekaniks.length + 1).padStart(3, '0')}`,
        ...formData,
      };
      setMekaniks([...mekaniks, newMekanik]);
    }
    setShowDialog(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">Active</Badge>;
      case 'inactive':
        return <Badge variant="destructive">Inactive</Badge>;
      case 'on-leave':
        return <Badge variant="secondary">On Leave</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div>
          <h2>Mekanik</h2>
          <p className="text-[#34656D] text-sm">Manage mechanic information</p>
        </div>
        <Button onClick={handleAdd} className="bg-[#34656D] hover:bg-[#34656D]/90 text-[#FAF8F1] w-full sm:w-auto">
          <Plus size={18} className="sm:w-4 sm:h-4" />
          <span className="ml-2">Add Mekanik</span>
        </Button>
      </div>

      {/* Search */}
      <Card className="bg-white border-[#34656D]/20">
        <CardContent className="pt-4 sm:pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#34656D]/50" size={18} />
            <Input
              placeholder="Cari mekanik..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-[#34656D]/30 focus:border-[#34656D] h-11"
            />
          </div>
        </CardContent>
      </Card>

      {/* Mobile Card View */}
      <div className="block lg:hidden space-y-3">
        {filteredMekaniks.map((mekanik) => (
          <Card key={mekanik.id} className="bg-white border-[#34656D]/20">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#34656D]">{mekanik.id}</p>
                  <h3 className="text-[#334443]">{mekanik.nama}</h3>
                </div>
                <div className="ml-2 flex-shrink-0">
                  {getStatusBadge(mekanik.status)}
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-[#34656D]">Alamat: </span>
                  <span className="text-[#334443]">{mekanik.alamat}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#34656D]">No. Telepon:</span>
                  <span className="text-[#334443]">{mekanik.noTelepon}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#34656D]">Tanggal Lahir:</span>
                  <span className="text-[#334443]">{mekanik.tanggalLahir}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#34656D]">SIM:</span>
                  <span className="text-[#334443]">{mekanik.sim}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 border-[#34656D]/30 text-[#334443] hover:bg-[#FAEAB1]/30 h-9" 
                  onClick={() => handleEdit(mekanik)}
                >
                  <Edit size={14} />
                  <span className="ml-1.5 text-xs">Edit</span>
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-red-300 text-red-600 hover:bg-red-50 h-9 px-2.5" 
                  onClick={() => handleDelete(mekanik.id)}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop Table View */}
      <Card className="hidden lg:block bg-white border-[#34656D]/20">
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Alamat</TableHead>
                  <TableHead>No. Telepon</TableHead>
                  <TableHead>Tanggal Lahir</TableHead>
                  <TableHead>SIM</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMekaniks.map((mekanik) => (
                  <TableRow key={mekanik.id}>
                    <TableCell>{mekanik.id}</TableCell>
                    <TableCell>{mekanik.nama}</TableCell>
                    <TableCell>{mekanik.alamat}</TableCell>
                    <TableCell>{mekanik.noTelepon}</TableCell>
                    <TableCell>{mekanik.tanggalLahir}</TableCell>
                    <TableCell>{mekanik.sim}</TableCell>
                    <TableCell>{getStatusBadge(mekanik.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(mekanik)}>
                          <Edit size={16} />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(mekanik.id)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#334443]">{editingItem ? 'Edit Mekanik' : 'Add Mekanik'}</DialogTitle>
            <DialogDescription className="text-[#34656D]">
              {editingItem ? 'Update mekanik information' : 'Add new mekanik'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nama" className="text-[#334443]">Nama</Label>
                  <Input
                    id="nama"
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    className="border-[#34656D]/30 focus:border-[#34656D]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="noTelepon" className="text-[#334443]">No. Telepon</Label>
                  <Input
                    id="noTelepon"
                    value={formData.noTelepon}
                    onChange={(e) => setFormData({ ...formData, noTelepon: e.target.value })}
                    className="border-[#34656D]/30 focus:border-[#34656D]"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="alamat" className="text-[#334443]">Alamat</Label>
                <Input
                  id="alamat"
                  value={formData.alamat}
                  onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tanggalLahir" className="text-[#334443]">Tanggal Lahir</Label>
                  <Input
                    id="tanggalLahir"
                    type="date"
                    value={formData.tanggalLahir}
                    onChange={(e) => setFormData({ ...formData, tanggalLahir: e.target.value })}
                    className="border-[#34656D]/30 focus:border-[#34656D]"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sim" className="text-[#334443]">SIM</Label>
                  <Input
                    id="sim"
                    value={formData.sim}
                    onChange={(e) => setFormData({ ...formData, sim: e.target.value })}
                    placeholder="e.g., SIM C"
                    className="border-[#34656D]/30 focus:border-[#34656D]"
                    required
                  />
                </div>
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
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="on-leave">On Leave</SelectItem>
                  </SelectContent>
                </Select>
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