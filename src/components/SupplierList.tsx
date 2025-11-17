import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2, Search, Store } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface Supplier {
  id: string;
  nama: string;
  namaToko: string;
  alamat: string;
  noTelp: string;
  pic: string;
  status: 'active' | 'inactive';
}

export function SupplierList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<Supplier | null>(null);
  const [formData, setFormData] = useState({
    nama: '',
    namaToko: '',
    alamat: '',
    noTelp: '',
    pic: '',
    status: 'active' as 'active' | 'inactive',
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: 'SUP001',
      nama: 'PT Pelumas Indonesia',
      namaToko: 'Pelumas Indonesia Cabang Jakarta',
      alamat: 'Jl. Industri Raya No. 45, Jakarta Utara',
      noTelp: '021-4567890',
      pic: 'Bambang Suryadi',
      status: 'active',
    },
    {
      id: 'SUP002',
      nama: 'CV Ban Sentosa',
      namaToko: 'Ban Sentosa Premium',
      alamat: 'Jl. Gatot Subroto No. 88, Bandung',
      noTelp: '022-7654321',
      pic: 'Siti Nurhaliza',
      status: 'active',
    },
    {
      id: 'SUP003',
      nama: 'Toko Sparepart Jaya',
      namaToko: 'Sparepart Jaya Motor',
      alamat: 'Jl. Ahmad Yani No. 123, Surabaya',
      noTelp: '031-9876543',
      pic: 'Hendra Kusuma',
      status: 'active',
    },
    {
      id: 'SUP004',
      nama: 'PT Filter Nusantara',
      namaToko: 'Filter Nusantara Wholesale',
      alamat: 'Jl. Raya Bogor Km 25, Bogor',
      noTelp: '0251-333444',
      pic: 'Dewi Sartika',
      status: 'active',
    },
  ]);

  const filteredSuppliers = suppliers.filter(
    (sup) =>
      sup.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sup.namaToko.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sup.pic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sup.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      nama: '',
      namaToko: '',
      alamat: '',
      noTelp: '',
      pic: '',
      status: 'active',
    });
    setShowDialog(true);
  };

  const handleEdit = (item: Supplier) => {
    setEditingItem(item);
    setFormData({
      nama: item.nama,
      namaToko: item.namaToko,
      alamat: item.alamat,
      noTelp: item.noTelp,
      pic: item.pic,
      status: item.status,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus supplier ini?')) {
      setSuppliers(suppliers.filter((sup) => sup.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setSuppliers(
        suppliers.map((sup) =>
          sup.id === editingItem.id ? { ...sup, ...formData } : sup
        )
      );
    } else {
      const newSupplier: Supplier = {
        id: `SUP${String(suppliers.length + 1).padStart(3, '0')}`,
        ...formData,
      };
      setSuppliers([...suppliers, newSupplier]);
    }
    setShowDialog(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Supplier</h2>
          <p className="text-gray-600">Manage supplier information</p>
        </div>
        <Button onClick={handleAdd}>
          <Plus size={16} />
          Add Supplier
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Cari supplier..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Supplier Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Store className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{supplier.id}</p>
                  </div>
                </div>
                <Badge variant={supplier.status === 'active' ? 'default' : 'secondary'}>
                  {supplier.status}
                </Badge>
              </div>
              <div className="space-y-2">
                <div>
                  <p className="text-gray-600 text-sm">Nama</p>
                  <p>{supplier.nama}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Nama Toko</p>
                  <p>{supplier.namaToko}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Alamat</p>
                  <p className="text-sm">{supplier.alamat}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">No. Telepon</p>
                  <p>{supplier.noTelp}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">PIC (Person in Charge)</p>
                  <p>{supplier.pic}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => handleEdit(supplier)}>
                  <Edit size={16} />
                  Edit
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleDelete(supplier.id)}>
                  <Trash2 size={16} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSuppliers.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            No suppliers found.
          </CardContent>
        </Card>
      )}

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Supplier' : 'Add Supplier'}</DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update supplier information' : 'Add new supplier'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nama">Nama</Label>
                  <Input
                    id="nama"
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    placeholder="PT Nama Supplier"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="namaToko">Nama Toko</Label>
                  <Input
                    id="namaToko"
                    value={formData.namaToko}
                    onChange={(e) => setFormData({ ...formData, namaToko: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="alamat">Alamat</Label>
                <Input
                  id="alamat"
                  value={formData.alamat}
                  onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="noTelp">No. Telepon</Label>
                  <Input
                    id="noTelp"
                    value={formData.noTelp}
                    onChange={(e) => setFormData({ ...formData, noTelp: e.target.value })}
                    placeholder="021-1234567"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pic">PIC (Person in Charge)</Label>
                  <Input
                    id="pic"
                    value={formData.pic}
                    onChange={(e) => setFormData({ ...formData, pic: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  required
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowDialog(false)}>
                Cancel
              </Button>
              <Button type="submit">{editingItem ? 'Update' : 'Add'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
