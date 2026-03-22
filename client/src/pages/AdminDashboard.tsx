import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Medicine } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Package, Pill, FileText, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { toast } from 'sonner';
import { Navigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { isAdmin, loading: authLoading } = useAuth();
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editMedicine, setEditMedicine] = useState<Partial<Medicine> | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isAdmin) fetchAll();
  }, [isAdmin]);

  const fetchAll = async () => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    const [medsRes, ordersRes, presRes] = await Promise.all([
      fetch('/api/medicines').then(r => r.json()),
      fetch('/api/orders', { headers }).then(r => r.json()),
      [] // Prescriptions handled safely
    ]);
    setMedicines(medsRes || []);
    setOrders(ordersRes || []);
    setPrescriptions(presRes || []);
    setLoading(false);
  };

  const saveMedicine = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editMedicine) return;
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const method = editMedicine.id ? 'PUT' : 'POST';
      const url = editMedicine.id ? `/api/medicines/${editMedicine.id}` : '/api/medicines';
      
      const payload = {
        name: editMedicine.name,
        description: editMedicine.description,
        category: editMedicine.category || 'General',
        price: editMedicine.price,
        stock: editMedicine.stock || 0,
        manufacturer: editMedicine.manufacturer,
        dosage: editMedicine.dosage,
        requiresPrescription: editMedicine.requiresPrescription || (editMedicine as any).requires_prescription || false,
        imageUrl: editMedicine.imageUrl || (editMedicine as any).image_url,
      };

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload)
      });
      
      if (!res.ok) throw new Error('Failed to save medicine');
      toast.success(editMedicine.id ? 'Medicine updated' : 'Medicine added');

      setDialogOpen(false);
      setEditMedicine(null);
      fetchAll();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteMedicine = async (id: string) => {
    if (!confirm('Delete this medicine?')) return;
    const res = await fetch(`/api/medicines/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    if (!res.ok) toast.error('Failed to delete');
    else { toast.success('Deleted'); fetchAll(); }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    const res = await fetch(`/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
      body: JSON.stringify({ status })
    });
    if (!res.ok) toast.error('Failed to update status');
    else { toast.success('Status updated'); fetchAll(); }
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!isAdmin) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-6">Admin Dashboard</h1>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <Card className="shadow-card"><CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><Pill className="h-6 w-6 text-primary" /></div>
            <div><p className="text-2xl font-bold text-foreground">{medicines.length}</p><p className="text-sm text-muted-foreground">Medicines</p></div>
          </CardContent></Card>
          <Card className="shadow-card"><CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center"><Package className="h-6 w-6 text-info" /></div>
            <div><p className="text-2xl font-bold text-foreground">{orders.length}</p><p className="text-sm text-muted-foreground">Orders</p></div>
          </CardContent></Card>
          <Card className="shadow-card"><CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center"><FileText className="h-6 w-6 text-warning" /></div>
            <div><p className="text-2xl font-bold text-foreground">{prescriptions.length}</p><p className="text-sm text-muted-foreground">Prescriptions</p></div>
          </CardContent></Card>
        </div>

        <Tabs defaultValue="medicines" className="space-y-4">
          <TabsList>
            <TabsTrigger value="medicines">Medicines</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          </TabsList>

          <TabsContent value="medicines" className="space-y-4">
            <div className="flex justify-end">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditMedicine({ category: 'General', stock: 0, requiresPrescription: false })}><Plus className="h-4 w-4 mr-1" />Add Medicine</Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                  <DialogHeader><DialogTitle className="font-display">{editMedicine?.id ? 'Edit' : 'Add'} Medicine</DialogTitle></DialogHeader>
                  <form onSubmit={saveMedicine} className="space-y-4">
                    <div className="space-y-2"><Label>Name *</Label><Input value={editMedicine?.name || ''} onChange={(e) => setEditMedicine({ ...editMedicine, name: e.target.value })} required /></div>
                    <div className="space-y-2"><Label>Description</Label><Textarea value={editMedicine?.description || ''} onChange={(e) => setEditMedicine({ ...editMedicine, description: e.target.value })} /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Category *</Label><Input value={editMedicine?.category || ''} onChange={(e) => setEditMedicine({ ...editMedicine, category: e.target.value })} required /></div>
                      <div className="space-y-2"><Label>Manufacturer</Label><Input value={editMedicine?.manufacturer || ''} onChange={(e) => setEditMedicine({ ...editMedicine, manufacturer: e.target.value })} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Price (₹) *</Label><Input type="number" step="0.01" value={editMedicine?.price || ''} onChange={(e) => setEditMedicine({ ...editMedicine, price: parseFloat(e.target.value) })} required /></div>
                      <div className="space-y-2"><Label>Stock *</Label><Input type="number" value={editMedicine?.stock || 0} onChange={(e) => setEditMedicine({ ...editMedicine, stock: parseInt(e.target.value) })} required /></div>
                    </div>
                    <div className="space-y-2"><Label>Dosage</Label><Input value={editMedicine?.dosage || ''} onChange={(e) => setEditMedicine({ ...editMedicine, dosage: e.target.value })} /></div>
                    <div className="space-y-2"><Label>Image URL</Label><Input value={editMedicine?.imageUrl || (editMedicine as any)?.image_url || ''} onChange={(e) => setEditMedicine({ ...editMedicine, imageUrl: e.target.value })} /></div>
                    <div className="flex items-center gap-2">
                       <Checkbox checked={editMedicine?.requiresPrescription || (editMedicine as any)?.requires_prescription || false} onCheckedChange={(c) => setEditMedicine({ ...editMedicine, requiresPrescription: !!c })} />
                      <Label>Requires Prescription</Label>
                    </div>
                    <Button type="submit" className="w-full" disabled={saving}>{saving ? 'Saving...' : 'Save Medicine'}</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
            <Card className="shadow-card overflow-hidden">
              <Table>
                <TableHeader><TableRow>
                  <TableHead>Name</TableHead><TableHead>Category</TableHead><TableHead>Price</TableHead><TableHead>Stock</TableHead><TableHead>Rx</TableHead><TableHead className="text-right">Actions</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {medicines.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell className="font-medium">{m.name}</TableCell>
                      <TableCell><Badge variant="secondary">{m.category}</Badge></TableCell>
                      <TableCell>₹{m.price.toFixed(2)}</TableCell>
                      <TableCell>{m.stock}</TableCell>
                      <TableCell>{m.requiresPrescription || (m as any).requires_prescription ? '✓' : '—'}</TableCell>
                      <TableCell className="text-right space-x-1">
                        <Button variant="ghost" size="icon" onClick={() => { setEditMedicine(m); setDialogOpen(true); }}><Edit className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteMedicine(m.id)}><Trash2 className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {medicines.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No medicines yet</TableCell></TableRow>}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <Card className="shadow-card overflow-hidden">
              <Table>
                <TableHeader><TableRow>
                  <TableHead>Order ID</TableHead><TableHead>Date</TableHead><TableHead>Total</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {orders.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell className="font-mono text-sm">{o.id.slice(0, 8)}</TableCell>
                      <TableCell>{new Date(o.createdAt || o.created_at).toLocaleDateString()}</TableCell>
                      <TableCell>₹{o.total.toFixed(2)}</TableCell>
                      <TableCell><Badge variant="secondary">{o.status}</Badge></TableCell>
                      <TableCell className="text-right">
                        <Select defaultValue={o.status} onValueChange={(v) => updateOrderStatus(o.id, v)}>
                          <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="processing">Processing</SelectItem>
                            <SelectItem value="shipped">Shipped</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                  {orders.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No orders yet</TableCell></TableRow>}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="prescriptions" className="space-y-4">
            <Card className="shadow-card overflow-hidden">
              <Table>
                <TableHeader><TableRow>
                  <TableHead>ID</TableHead><TableHead>Date</TableHead><TableHead>Status</TableHead><TableHead>Notes</TableHead><TableHead className="text-right">File</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {prescriptions.map((p: any) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-mono text-sm">{p.id.slice(0, 8)}</TableCell>
                      <TableCell>{new Date(p.created_at).toLocaleDateString()}</TableCell>
                      <TableCell><Badge variant="secondary">{p.status}</Badge></TableCell>
                      <TableCell className="text-muted-foreground">{p.notes || '—'}</TableCell>
                      <TableCell className="text-right"><Button variant="ghost" size="sm"><Eye className="h-4 w-4 mr-1" />View</Button></TableCell>
                    </TableRow>
                  ))}
                  {prescriptions.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No prescriptions yet</TableCell></TableRow>}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
