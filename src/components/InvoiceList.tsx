import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2, Search, Download } from 'lucide-react';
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

interface Invoice {
  id: string;
  nomor: string;
  namaBarang: string;
  untukAset: string;
  harga: number;
  supplier: string;
  tanggal: string;
  status: 'paid' | 'pending' | 'cancelled';
}

export function InvoiceList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<Invoice | null>(null);
  const [formData, setFormData] = useState({
    nomor: '',
    namaBarang: '',
    untukAset: '',
    harga: '',
    supplier: '',
    tanggal: '',
    status: 'pending' as 'paid' | 'pending' | 'cancelled',
  });

  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: 'INV001',
      nomor: 'INV-2025-001',
      namaBarang: 'Oli Mesin 10W-40 (20 Liter)',
      untukAset: 'Truck B 1234 AB',
      harga: 3000000,
      supplier: 'PT Pelumas Indonesia',
      tanggal: '2025-11-15',
      status: 'paid',
    },
    {
      id: 'INV002',
      nomor: 'INV-2025-002',
      namaBarang: 'Filter Hidrolik Set',
      untukAset: 'Wheel Loader WL-001',
      harga: 1500000,
      supplier: 'Toko Sparepart Jaya',
      tanggal: '2025-11-14',
      status: 'paid',
    },
    {
      id: 'INV003',
      nomor: 'INV-2025-003',
      namaBarang: 'Ban Truck 900-20 (4 pcs)',
      untukAset: 'Truck Mixer TM-005',
      harga: 6000000,
      supplier: 'CV Ban Sentosa',
      tanggal: '2025-11-16',
      status: 'pending',
    },
    {
      id: 'INV004',
      nomor: 'INV-2025-004',
      namaBarang: 'Kampas Rem Set',
      untukAset: 'Truck B 1234 AB',
      harga: 750000,
      supplier: 'Toko Sparepart Jaya',
      tanggal: '2025-11-13',
      status: 'paid',
    },
  ]);

  const filteredInvoices = invoices.filter(
    (inv) =>
      inv.nomor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.namaBarang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.untukAset.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalExpenses = invoices
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.harga, 0);

  const pendingExpenses = invoices
    .filter((inv) => inv.status === 'pending')
    .reduce((sum, inv) => sum + inv.harga, 0);

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({
      nomor: '',
      namaBarang: '',
      untukAset: '',
      harga: '',
      supplier: '',
      tanggal: '',
      status: 'pending',
    });
    setShowDialog(true);
  };

  const handleEdit = (item: Invoice) => {
    setEditingItem(item);
    setFormData({
      nomor: item.nomor,
      namaBarang: item.namaBarang,
      untukAset: item.untukAset,
      harga: item.harga.toString(),
      supplier: item.supplier,
      tanggal: item.tanggal,
      status: item.status,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus invoice ini?')) {
      setInvoices(invoices.filter((inv) => inv.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      setInvoices(
        invoices.map((inv) =>
          inv.id === editingItem.id
            ? { ...inv, ...formData, harga: parseFloat(formData.harga) }
            : inv
        )
      );
    } else {
      const newInvoice: Invoice = {
        id: `INV${String(invoices.length + 1).padStart(3, '0')}`,
        nomor: formData.nomor,
        namaBarang: formData.namaBarang,
        untukAset: formData.untukAset,
        harga: parseFloat(formData.harga),
        supplier: formData.supplier,
        tanggal: formData.tanggal,
        status: formData.status,
      };
      setInvoices([...invoices, newInvoice]);
    }
    setShowDialog(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="default">Paid</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Invoice</h2>
          <p className="text-gray-600">Manage expense invoices</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download size={16} />
            Export
          </Button>
          <Button onClick={handleAdd}>
            <Plus size={16} />
            Add Invoice
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm">Total Paid</p>
            <p className="text-2xl mt-1">Rp {totalExpenses.toLocaleString('id-ID')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm">Pending Payment</p>
            <p className="text-2xl mt-1">Rp {pendingExpenses.toLocaleString('id-ID')}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600 text-sm">Total Invoices</p>
            <p className="text-2xl mt-1">{invoices.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Cari invoice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nomor Invoice</TableHead>
                  <TableHead>Nama Barang</TableHead>
                  <TableHead>Untuk Aset</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>{invoice.id}</TableCell>
                    <TableCell>{invoice.nomor}</TableCell>
                    <TableCell>{invoice.namaBarang}</TableCell>
                    <TableCell>{invoice.untukAset}</TableCell>
                    <TableCell>Rp {invoice.harga.toLocaleString('id-ID')}</TableCell>
                    <TableCell>{invoice.supplier}</TableCell>
                    <TableCell>{invoice.tanggal}</TableCell>
                    <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleEdit(invoice)}>
                          <Edit size={16} />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(invoice.id)}>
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

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Edit Invoice' : 'Add Invoice'}</DialogTitle>
            <DialogDescription>
              {editingItem ? 'Update invoice information' : 'Create new invoice'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nomor">Nomor Invoice</Label>
                  <Input
                    id="nomor"
                    value={formData.nomor}
                    onChange={(e) => setFormData({ ...formData, nomor: e.target.value })}
                    placeholder="INV-2025-001"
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
                <Label htmlFor="namaBarang">Nama Barang</Label>
                <Input
                  id="namaBarang"
                  value={formData.namaBarang}
                  onChange={(e) => setFormData({ ...formData, namaBarang: e.target.value })}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="untukAset">Untuk Aset</Label>
                  <Input
                    id="untukAset"
                    value={formData.untukAset}
                    onChange={(e) => setFormData({ ...formData, untukAset: e.target.value })}
                    placeholder="e.g., Truck B 1234 AB"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="harga">Harga (Rp)</Label>
                  <Input
                    id="harga"
                    type="number"
                    value={formData.harga}
                    onChange={(e) => setFormData({ ...formData, harga: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier</Label>
                  <Input
                    id="supplier"
                    value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    required
                  />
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
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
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
