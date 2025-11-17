import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2, Search, Grid, List } from 'lucide-react';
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

interface Sparepart {
  id: string;
  nama: string;
  jenis: string;
  harga: number;
  jumlah: number;
  imageUrl: string;
}

export function SparepartList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<Sparepart | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [formData, setFormData] = useState({
    nama: '',
    jenis: '',
    harga: '',
    jumlah: '',
    imageUrl: '',
  });

  // Mock data with images
  const [spareparts, setSpareparts] = useState<Sparepart[]>([
    { id: 'SP001', nama: 'Oli Mesin 10W-40', jenis: 'Pelumas', harga: 150000, jumlah: 50, imageUrl: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400' },
    { id: 'SP002', nama: 'Filter Oli', jenis: 'Filter', harga: 75000, jumlah: 30, imageUrl: 'https://images.unsplash.com/photo-1632823469990-7b0a3285609e?w=400' },
    { id: 'SP003', nama: 'Kampas Rem', jenis: 'Rem', harga: 250000, jumlah: 15, imageUrl: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=400' },
    { id: 'SP004', nama: 'Ban Truck 900-20', jenis: 'Ban', harga: 1500000, jumlah: 8, imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400' },
    { id: 'SP005', nama: 'Aki 12V 100Ah', jenis: 'Elektrikal', harga: 850000, jumlah: 5, imageUrl: 'https://images.unsplash.com/photo-1609966173595-1447c994f7f5?w=400' },
    { id: 'SP006', nama: 'V-Belt', jenis: 'Transmisi', harga: 120000, jumlah: 25, imageUrl: 'https://images.unsplash.com/photo-1581092918484-8313e1f6d706?w=400' },
  ]);

  const filteredSpareparts = spareparts.filter(
    (sp) =>
      sp.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sp.jenis.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sp.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({ nama: '', jenis: '', harga: '', jumlah: '', imageUrl: '' });
    setShowDialog(true);
  };

  const handleEdit = (item: Sparepart) => {
    setEditingItem(item);
    setFormData({
      nama: item.nama,
      jenis: item.jenis,
      harga: item.harga.toString(),
      jumlah: item.jumlah.toString(),
      imageUrl: item.imageUrl,
    });
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus sparepart ini?')) {
      setSpareparts(spareparts.filter((sp) => sp.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      // Update
      setSpareparts(
        spareparts.map((sp) =>
          sp.id === editingItem.id
            ? {
                ...sp,
                nama: formData.nama,
                jenis: formData.jenis,
                harga: parseFloat(formData.harga),
                jumlah: parseInt(formData.jumlah),
                imageUrl: formData.imageUrl,
              }
            : sp
        )
      );
    } else {
      // Add new
      const newSparepart: Sparepart = {
        id: `SP${String(spareparts.length + 1).padStart(3, '0')}`,
        nama: formData.nama,
        jenis: formData.jenis,
        harga: parseFloat(formData.harga),
        jumlah: parseInt(formData.jumlah),
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1581092918484-8313e1f6d706?w=400',
      };
      setSpareparts([...spareparts, newSparepart]);
    }
    setShowDialog(false);
  };

  const getStockBadge = (jumlah: number) => {
    if (jumlah < 10) {
      return <Badge variant="destructive">Low Stock</Badge>;
    } else if (jumlah < 20) {
      return <Badge variant="secondary">Medium</Badge>;
    } else {
      return <Badge variant="default">In Stock</Badge>;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
        <div>
          <h2>Sparepart</h2>
          <p className="text-[#34656D] text-sm">Manage spare parts inventory</p>
        </div>
        <Button onClick={handleAdd} className="bg-[#34656D] hover:bg-[#34656D]/90 text-[#FAF8F1] w-full sm:w-auto">
          <Plus size={18} className="sm:w-4 sm:h-4" />
          <span className="ml-2">Add Sparepart</span>
        </Button>
      </div>

      {/* Search and View Toggle */}
      <Card className="bg-white border-[#34656D]/20">
        <CardContent className="pt-4 sm:pt-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#34656D]/50" size={18} />
              <Input
                placeholder="Cari sparepart..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-[#34656D]/30 focus:border-[#34656D] h-11"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={`flex-1 sm:flex-none h-11 ${viewMode === 'grid' ? 'bg-[#34656D] text-[#FAF8F1]' : 'border-[#34656D]/30 text-[#334443]'}`}
              >
                <Grid size={18} className="sm:w-4 sm:h-4" />
                <span className="ml-2">Grid</span>
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={`flex-1 sm:flex-none h-11 ${viewMode === 'list' ? 'bg-[#34656D] text-[#FAF8F1]' : 'border-[#34656D]/30 text-[#334443]'}`}
              >
                <List size={18} className="sm:w-4 sm:h-4" />
                <span className="ml-2">List</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredSpareparts.map((sp) => (
            <Card key={sp.id} className="overflow-hidden hover:shadow-lg transition-shadow bg-white border-[#34656D]/20">
              <div className="aspect-square overflow-hidden bg-[#FAF8F1]">
                <img
                  src={sp.imageUrl}
                  alt={sp.nama}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="pt-4 pb-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#34656D]">{sp.id}</p>
                    <h3 className="mt-1 text-[#334443] truncate">{sp.nama}</h3>
                  </div>
                  <div className="ml-2 flex-shrink-0">
                    {getStockBadge(sp.jumlah)}
                  </div>
                </div>
                <div className="space-y-2 text-sm mt-3">
                  <div className="flex justify-between">
                    <span className="text-[#34656D]">Jenis:</span>
                    <span className="text-[#334443] text-right truncate ml-2">{sp.jenis}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#34656D]">Harga:</span>
                    <span className="text-[#334443] text-right">Rp {sp.harga.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#34656D]">Stok:</span>
                    <span className="text-[#334443]">{sp.jumlah} unit</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 border-[#34656D]/30 text-[#334443] hover:bg-[#FAEAB1]/30 h-10" 
                    onClick={() => handleEdit(sp)}
                  >
                    <Edit size={16} />
                    <span className="ml-2">Edit</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="border-red-300 text-red-600 hover:bg-red-50 h-10 px-3" 
                    onClick={() => handleDelete(sp.id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* List/Card View on Mobile, Table on Desktop */}
      {viewMode === 'list' && (
        <>
          {/* Mobile Card View */}
          <div className="block lg:hidden space-y-3">
            {filteredSpareparts.map((sp) => (
              <Card key={sp.id} className="bg-white border-[#34656D]/20">
                <CardContent className="pt-4 pb-4">
                  <div className="flex gap-3">
                    <img
                      src={sp.imageUrl}
                      alt={sp.nama}
                      className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-[#34656D]">{sp.id}</p>
                          <h3 className="text-[#334443] truncate">{sp.nama}</h3>
                        </div>
                        {getStockBadge(sp.jumlah)}
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-[#34656D]">Jenis:</span>
                          <span className="text-[#334443] truncate ml-2">{sp.jenis}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#34656D]">Harga:</span>
                          <span className="text-[#334443]">Rp {sp.harga.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#34656D]">Stok:</span>
                          <span className="text-[#334443]">{sp.jumlah} unit</span>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 border-[#34656D]/30 text-[#334443] hover:bg-[#FAEAB1]/30 h-9" 
                          onClick={() => handleEdit(sp)}
                        >
                          <Edit size={14} />
                          <span className="ml-1.5 text-xs">Edit</span>
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-red-300 text-red-600 hover:bg-red-50 h-9 px-2.5" 
                          onClick={() => handleDelete(sp.id)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>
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
                      <TableHead>Image</TableHead>
                      <TableHead>ID</TableHead>
                      <TableHead>Nama Sparepart</TableHead>
                      <TableHead>Jenis</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead>Jumlah</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSpareparts.map((sp) => (
                      <TableRow key={sp.id}>
                        <TableCell>
                          <img
                            src={sp.imageUrl}
                            alt={sp.nama}
                            className="w-16 h-16 object-cover rounded"
                          />
                        </TableCell>
                        <TableCell>{sp.id}</TableCell>
                        <TableCell>{sp.nama}</TableCell>
                        <TableCell>{sp.jenis}</TableCell>
                        <TableCell>Rp {sp.harga.toLocaleString('id-ID')}</TableCell>
                        <TableCell>{sp.jumlah}</TableCell>
                        <TableCell>{getStockBadge(sp.jumlah)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" onClick={() => handleEdit(sp)}>
                              <Edit size={16} />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleDelete(sp.id)}>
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
        </>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-[95vw] sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#334443]">{editingItem ? 'Edit Sparepart' : 'Add Sparepart'}</DialogTitle>
            <DialogDescription className="text-[#34656D]">
              {editingItem ? 'Update sparepart information' : 'Add new sparepart to inventory'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="nama" className="text-[#334443]">Nama Sparepart</Label>
                <Input
                  id="nama"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jenis" className="text-[#334443]">Jenis</Label>
                <Input
                  id="jenis"
                  value={formData.jenis}
                  onChange={(e) => setFormData({ ...formData, jenis: e.target.value })}
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="harga" className="text-[#334443]">Harga (Rp)</Label>
                <Input
                  id="harga"
                  type="number"
                  value={formData.harga}
                  onChange={(e) => setFormData({ ...formData, harga: e.target.value })}
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="jumlah" className="text-[#334443]">Jumlah</Label>
                <Input
                  id="jumlah"
                  type="number"
                  value={formData.jumlah}
                  onChange={(e) => setFormData({ ...formData, jumlah: e.target.value })}
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageUrl" className="text-[#334443]">Image URL</Label>
                <Input
                  id="imageUrl"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  className="border-[#34656D]/30 focus:border-[#34656D]"
                />
                <p className="text-xs text-[#34656D]">Optional: Add image URL for the product</p>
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