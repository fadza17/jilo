import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

type AssetType = 'truck' | 'wheelloader' | 'truckmixer' | 'batchingplant';

interface TruckAsset {
  type: 'truck';
  id: string;
  platNomor: string;
  kapasitas: string;
  kapasitasMesin: string;
  merek: string;
  tahun: string;
  tipe: string;
  nomorRangka: string;
  nomorMesin: string;
  gearbox: string;
  karoseriMixer: string;
  posisiAlat: string;
}

interface WheelLoaderAsset {
  type: 'wheelloader';
  id: string;
  idNumber: string;
  kapasitas: string;
  kapasitasMesin: string;
  merek: string;
  tahun: string;
  tipe: string;
  nomorMesin: string;
  gearbox: string;
  karoseriMixer: string;
  posisiAlat: string;
}

interface TruckMixerAsset {
  type: 'truckmixer';
  id: string;
  platNomor: string;
  kapasitas: string;
  kapasitasMesin: string;
  merek: string;
  tahun: string;
  tipe: string;
  nomorRangka: string;
  nomorMesin: string;
  gearbox: string;
  karoseriMixer: string;
  posisiAlat: string;
}

interface BatchingPlantAsset {
  type: 'batchingplant';
  id: string;
  merek: string;
  kapasitas: string;
  tipe: string;
}

type Asset = TruckAsset | WheelLoaderAsset | TruckMixerAsset | BatchingPlantAsset;

export function AssetList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showDialog, setShowDialog] = useState(false);
  const [currentAssetType, setCurrentAssetType] = useState<AssetType>('truck');
  const [editingItem, setEditingItem] = useState<Asset | null>(null);

  const [assets, setAssets] = useState<Asset[]>([
    {
      type: 'truck',
      id: 'TRK001',
      platNomor: 'B 1234 AB',
      kapasitas: '10 Ton',
      kapasitasMesin: '6000 cc',
      merek: 'Hino',
      tahun: '2020',
      tipe: 'FM 260 JD',
      nomorRangka: 'MHF6JBMA6LK123456',
      nomorMesin: 'J08E-VD123456',
      gearbox: 'MX07',
      karoseriMixer: 'N/A',
      posisiAlat: 'Jakarta Warehouse',
    },
    {
      type: 'wheelloader',
      id: 'WL001',
      idNumber: 'WL-2021-001',
      kapasitas: '2.5 m³',
      kapasitasMesin: '4500 cc',
      merek: 'Komatsu',
      tahun: '2021',
      tipe: 'WA200-6',
      nomorMesin: 'SAA4D102E-123456',
      gearbox: 'Automatic',
      karoseriMixer: 'N/A',
      posisiAlat: 'Batching Plant Site A',
    },
    {
      type: 'truckmixer',
      id: 'TM001',
      platNomor: 'B 5678 CD',
      kapasitas: '7 m³',
      kapasitasMesin: '5200 cc',
      merek: 'Mitsubishi',
      tahun: '2019',
      tipe: 'Colt Diesel FE 84',
      nomorRangka: 'MHMFE84P9JK987654',
      nomorMesin: '4M50-3AT5-987654',
      gearbox: 'M038S5',
      karoseriMixer: 'Liebherr HTM 704',
      posisiAlat: 'Bandung Plant',
    },
    {
      type: 'batchingplant',
      id: 'BP001',
      merek: 'XCMG',
      kapasitas: '60 m³/h',
      tipe: 'HZS60',
    },
  ]);

  const filteredAssets = assets.filter((asset) => {
    const searchLower = searchQuery.toLowerCase();
    if (asset.type === 'truck' || asset.type === 'truckmixer') {
      return (
        asset.platNomor.toLowerCase().includes(searchLower) ||
        asset.merek.toLowerCase().includes(searchLower) ||
        asset.id.toLowerCase().includes(searchLower)
      );
    } else if (asset.type === 'wheelloader') {
      return (
        asset.idNumber.toLowerCase().includes(searchLower) ||
        asset.merek.toLowerCase().includes(searchLower) ||
        asset.id.toLowerCase().includes(searchLower)
      );
    } else {
      return (
        asset.merek.toLowerCase().includes(searchLower) ||
        asset.id.toLowerCase().includes(searchLower)
      );
    }
  });

  const trucks = filteredAssets.filter((a) => a.type === 'truck') as TruckAsset[];
  const wheelLoaders = filteredAssets.filter((a) => a.type === 'wheelloader') as WheelLoaderAsset[];
  const truckMixers = filteredAssets.filter((a) => a.type === 'truckmixer') as TruckMixerAsset[];
  const batchingPlants = filteredAssets.filter((a) => a.type === 'batchingplant') as BatchingPlantAsset[];

  const handleAdd = (assetType: AssetType) => {
    setCurrentAssetType(assetType);
    setEditingItem(null);
    setShowDialog(true);
  };

  const handleEdit = (item: Asset) => {
    setCurrentAssetType(item.type);
    setEditingItem(item);
    setShowDialog(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus asset ini?')) {
      setAssets(assets.filter((a) => a.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Asset Management</h2>
        <p className="text-gray-600">Manage all company assets</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Cari asset..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="truck" className="space-y-4">
        <TabsList>
          <TabsTrigger value="truck">Truck ({trucks.length})</TabsTrigger>
          <TabsTrigger value="wheelloader">Wheel Loader ({wheelLoaders.length})</TabsTrigger>
          <TabsTrigger value="truckmixer">Truck Mixer ({truckMixers.length})</TabsTrigger>
          <TabsTrigger value="batchingplant">Batching Plant ({batchingPlants.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="truck" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => handleAdd('truck')}>
              <Plus size={16} />
              Add Truck
            </Button>
          </div>
          <TruckTable data={trucks} onEdit={handleEdit} onDelete={handleDelete} />
        </TabsContent>

        <TabsContent value="wheelloader" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => handleAdd('wheelloader')}>
              <Plus size={16} />
              Add Wheel Loader
            </Button>
          </div>
          <WheelLoaderTable data={wheelLoaders} onEdit={handleEdit} onDelete={handleDelete} />
        </TabsContent>

        <TabsContent value="truckmixer" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => handleAdd('truckmixer')}>
              <Plus size={16} />
              Add Truck Mixer
            </Button>
          </div>
          <TruckMixerTable data={truckMixers} onEdit={handleEdit} onDelete={handleDelete} />
        </TabsContent>

        <TabsContent value="batchingplant" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => handleAdd('batchingplant')}>
              <Plus size={16} />
              Add Batching Plant
            </Button>
          </div>
          <BatchingPlantTable data={batchingPlants} onEdit={handleEdit} onDelete={handleDelete} />
        </TabsContent>
      </Tabs>

      <AssetDialog
        open={showDialog}
        onOpenChange={setShowDialog}
        assetType={currentAssetType}
        editingItem={editingItem}
        onSave={(newAsset) => {
          if (editingItem) {
            setAssets(assets.map((a) => (a.id === editingItem.id ? newAsset : a)));
          } else {
            setAssets([...assets, newAsset]);
          }
          setShowDialog(false);
        }}
      />
    </div>
  );
}

function TruckTable({ data, onEdit, onDelete }: { data: TruckAsset[]; onEdit: (item: Asset) => void; onDelete: (id: string) => void }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Plat Nomor</TableHead>
                <TableHead>Merek</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Tahun</TableHead>
                <TableHead>Kapasitas</TableHead>
                <TableHead>Posisi</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((truck) => (
                <TableRow key={truck.id}>
                  <TableCell>{truck.id}</TableCell>
                  <TableCell>{truck.platNomor}</TableCell>
                  <TableCell>{truck.merek}</TableCell>
                  <TableCell>{truck.tipe}</TableCell>
                  <TableCell>{truck.tahun}</TableCell>
                  <TableCell>{truck.kapasitas}</TableCell>
                  <TableCell>{truck.posisiAlat}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => onEdit(truck)}>
                        <Edit size={16} />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => onDelete(truck.id)}>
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
  );
}

function WheelLoaderTable({ data, onEdit, onDelete }: { data: WheelLoaderAsset[]; onEdit: (item: Asset) => void; onDelete: (id: string) => void }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>ID Number</TableHead>
                <TableHead>Merek</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Tahun</TableHead>
                <TableHead>Kapasitas</TableHead>
                <TableHead>Posisi</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((wl) => (
                <TableRow key={wl.id}>
                  <TableCell>{wl.id}</TableCell>
                  <TableCell>{wl.idNumber}</TableCell>
                  <TableCell>{wl.merek}</TableCell>
                  <TableCell>{wl.tipe}</TableCell>
                  <TableCell>{wl.tahun}</TableCell>
                  <TableCell>{wl.kapasitas}</TableCell>
                  <TableCell>{wl.posisiAlat}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => onEdit(wl)}>
                        <Edit size={16} />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => onDelete(wl.id)}>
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
  );
}

function TruckMixerTable({ data, onEdit, onDelete }: { data: TruckMixerAsset[]; onEdit: (item: Asset) => void; onDelete: (id: string) => void }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Plat Nomor</TableHead>
                <TableHead>Merek</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Tahun</TableHead>
                <TableHead>Kapasitas</TableHead>
                <TableHead>Karoseri Mixer</TableHead>
                <TableHead>Posisi</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((tm) => (
                <TableRow key={tm.id}>
                  <TableCell>{tm.id}</TableCell>
                  <TableCell>{tm.platNomor}</TableCell>
                  <TableCell>{tm.merek}</TableCell>
                  <TableCell>{tm.tipe}</TableCell>
                  <TableCell>{tm.tahun}</TableCell>
                  <TableCell>{tm.kapasitas}</TableCell>
                  <TableCell>{tm.karoseriMixer}</TableCell>
                  <TableCell>{tm.posisiAlat}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => onEdit(tm)}>
                        <Edit size={16} />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => onDelete(tm.id)}>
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
  );
}

function BatchingPlantTable({ data, onEdit, onDelete }: { data: BatchingPlantAsset[]; onEdit: (item: Asset) => void; onDelete: (id: string) => void }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Merek</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Kapasitas</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((bp) => (
                <TableRow key={bp.id}>
                  <TableCell>{bp.id}</TableCell>
                  <TableCell>{bp.merek}</TableCell>
                  <TableCell>{bp.tipe}</TableCell>
                  <TableCell>{bp.kapasitas}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm" onClick={() => onEdit(bp)}>
                        <Edit size={16} />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => onDelete(bp.id)}>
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
  );
}

function AssetDialog({
  open,
  onOpenChange,
  assetType,
  editingItem,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assetType: AssetType;
  editingItem: Asset | null;
  onSave: (asset: Asset) => void;
}) {
  const [formData, setFormData] = useState<any>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAsset: Asset = {
      ...formData,
      type: assetType,
      id: editingItem?.id || `${assetType.toUpperCase().slice(0, 3)}${String(Date.now()).slice(-3)}`,
    };
    onSave(newAsset);
    setFormData({});
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingItem ? 'Edit' : 'Add'} {assetType === 'truck' ? 'Truck' : assetType === 'wheelloader' ? 'Wheel Loader' : assetType === 'truckmixer' ? 'Truck Mixer' : 'Batching Plant'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {assetType === 'truck' && <TruckForm formData={formData} setFormData={setFormData} editingItem={editingItem as TruckAsset} />}
            {assetType === 'wheelloader' && <WheelLoaderForm formData={formData} setFormData={setFormData} editingItem={editingItem as WheelLoaderAsset} />}
            {assetType === 'truckmixer' && <TruckMixerForm formData={formData} setFormData={setFormData} editingItem={editingItem as TruckMixerAsset} />}
            {assetType === 'batchingplant' && <BatchingPlantForm formData={formData} setFormData={setFormData} editingItem={editingItem as BatchingPlantAsset} />}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{editingItem ? 'Update' : 'Add'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function TruckForm({ formData, setFormData, editingItem }: any) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Plat Nomor</Label>
        <Input defaultValue={editingItem?.platNomor} onChange={(e) => setFormData({ ...formData, platNomor: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Kapasitas</Label>
        <Input defaultValue={editingItem?.kapasitas} onChange={(e) => setFormData({ ...formData, kapasitas: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Kapasitas Mesin (Silinder)</Label>
        <Input defaultValue={editingItem?.kapasitasMesin} onChange={(e) => setFormData({ ...formData, kapasitasMesin: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Merek</Label>
        <Input defaultValue={editingItem?.merek} onChange={(e) => setFormData({ ...formData, merek: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Tahun</Label>
        <Input defaultValue={editingItem?.tahun} onChange={(e) => setFormData({ ...formData, tahun: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Tipe</Label>
        <Input defaultValue={editingItem?.tipe} onChange={(e) => setFormData({ ...formData, tipe: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Nomor Rangka</Label>
        <Input defaultValue={editingItem?.nomorRangka} onChange={(e) => setFormData({ ...formData, nomorRangka: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Nomor Mesin</Label>
        <Input defaultValue={editingItem?.nomorMesin} onChange={(e) => setFormData({ ...formData, nomorMesin: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Gearbox</Label>
        <Input defaultValue={editingItem?.gearbox} onChange={(e) => setFormData({ ...formData, gearbox: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Karoseri Mixer</Label>
        <Input defaultValue={editingItem?.karoseriMixer} onChange={(e) => setFormData({ ...formData, karoseriMixer: e.target.value })} required />
      </div>
      <div className="space-y-2 col-span-2">
        <Label>Posisi Alat</Label>
        <Input defaultValue={editingItem?.posisiAlat} onChange={(e) => setFormData({ ...formData, posisiAlat: e.target.value })} required />
      </div>
    </div>
  );
}

function WheelLoaderForm({ formData, setFormData, editingItem }: any) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>ID Number</Label>
        <Input defaultValue={editingItem?.idNumber} onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Kapasitas</Label>
        <Input defaultValue={editingItem?.kapasitas} onChange={(e) => setFormData({ ...formData, kapasitas: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Kapasitas Mesin (Silinder)</Label>
        <Input defaultValue={editingItem?.kapasitasMesin} onChange={(e) => setFormData({ ...formData, kapasitasMesin: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Merek</Label>
        <Input defaultValue={editingItem?.merek} onChange={(e) => setFormData({ ...formData, merek: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Tahun</Label>
        <Input defaultValue={editingItem?.tahun} onChange={(e) => setFormData({ ...formData, tahun: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Tipe</Label>
        <Input defaultValue={editingItem?.tipe} onChange={(e) => setFormData({ ...formData, tipe: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Nomor Mesin</Label>
        <Input defaultValue={editingItem?.nomorMesin} onChange={(e) => setFormData({ ...formData, nomorMesin: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Gearbox</Label>
        <Input defaultValue={editingItem?.gearbox} onChange={(e) => setFormData({ ...formData, gearbox: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Karoseri Mixer</Label>
        <Input defaultValue={editingItem?.karoseriMixer} onChange={(e) => setFormData({ ...formData, karoseriMixer: e.target.value })} required />
      </div>
      <div className="space-y-2 col-span-2">
        <Label>Posisi Alat</Label>
        <Input defaultValue={editingItem?.posisiAlat} onChange={(e) => setFormData({ ...formData, posisiAlat: e.target.value })} required />
      </div>
    </div>
  );
}

function TruckMixerForm({ formData, setFormData, editingItem }: any) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Plat Nomor</Label>
        <Input defaultValue={editingItem?.platNomor} onChange={(e) => setFormData({ ...formData, platNomor: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Kapasitas</Label>
        <Input defaultValue={editingItem?.kapasitas} onChange={(e) => setFormData({ ...formData, kapasitas: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Kapasitas Mesin (Silinder)</Label>
        <Input defaultValue={editingItem?.kapasitasMesin} onChange={(e) => setFormData({ ...formData, kapasitasMesin: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Merek</Label>
        <Input defaultValue={editingItem?.merek} onChange={(e) => setFormData({ ...formData, merek: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Tahun</Label>
        <Input defaultValue={editingItem?.tahun} onChange={(e) => setFormData({ ...formData, tahun: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Tipe</Label>
        <Input defaultValue={editingItem?.tipe} onChange={(e) => setFormData({ ...formData, tipe: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Nomor Rangka</Label>
        <Input defaultValue={editingItem?.nomorRangka} onChange={(e) => setFormData({ ...formData, nomorRangka: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Nomor Mesin</Label>
        <Input defaultValue={editingItem?.nomorMesin} onChange={(e) => setFormData({ ...formData, nomorMesin: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Gearbox</Label>
        <Input defaultValue={editingItem?.gearbox} onChange={(e) => setFormData({ ...formData, gearbox: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Karoseri Mixer</Label>
        <Input defaultValue={editingItem?.karoseriMixer} onChange={(e) => setFormData({ ...formData, karoseriMixer: e.target.value })} required />
      </div>
      <div className="space-y-2 col-span-2">
        <Label>Posisi Alat</Label>
        <Input defaultValue={editingItem?.posisiAlat} onChange={(e) => setFormData({ ...formData, posisiAlat: e.target.value })} required />
      </div>
    </div>
  );
}

function BatchingPlantForm({ formData, setFormData, editingItem }: any) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label>Merek</Label>
        <Input defaultValue={editingItem?.merek} onChange={(e) => setFormData({ ...formData, merek: e.target.value })} required />
      </div>
      <div className="space-y-2">
        <Label>Kapasitas</Label>
        <Input defaultValue={editingItem?.kapasitas} onChange={(e) => setFormData({ ...formData, kapasitas: e.target.value })} required />
      </div>
      <div className="space-y-2 col-span-2">
        <Label>Tipe</Label>
        <Input defaultValue={editingItem?.tipe} onChange={(e) => setFormData({ ...formData, tipe: e.target.value })} required />
      </div>
    </div>
  );
}
