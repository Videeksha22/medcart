import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, ArrowLeft, FileText, Package } from 'lucide-react';
import { toast } from 'sonner';
import { Medicine } from '@/types';

export default function MedicineDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [medicine, setMedicine] = useState<Medicine | null>(null);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/medicines/${id}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && !data.error) setMedicine(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!medicine) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Medicine not found</div>;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6"><ArrowLeft className="h-4 w-4 mr-2" />Back</Button>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="aspect-square bg-secondary/50 rounded-xl overflow-hidden flex items-center justify-center">
            {medicine.imageUrl ? (
              <img src={medicine.imageUrl} alt={medicine.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-8xl">💊</span>
            )}
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="secondary">{medicine.category}</Badge>
                {medicine.requiresPrescription && (
                  <Badge variant="outline" className="border-primary/30 text-primary"><FileText className="h-3 w-3 mr-1" />Prescription Required</Badge>
                )}
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground">{medicine.name}</h1>
              {medicine.manufacturer && <p className="text-muted-foreground mt-1">by {medicine.manufacturer}</p>}
            </div>
            <p className="text-foreground/80 leading-relaxed">{medicine.description || 'No description available.'}</p>
            {medicine.dosage && (
              <div className="bg-secondary/50 rounded-lg p-4">
                <p className="text-sm font-medium text-foreground">Dosage</p>
                <p className="text-muted-foreground">{medicine.dosage}</p>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-muted-foreground" />
              <span className={medicine.stock > 0 ? 'text-primary font-medium' : 'text-destructive font-medium'}>
                {medicine.stock > 0 ? `${medicine.stock} in stock` : 'Out of stock'}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-foreground">₹{medicine.price.toFixed(2)}</span>
              <Button size="lg" onClick={() => { addItem(medicine); toast.success('Added to cart'); }} disabled={medicine.stock <= 0}>
                <ShoppingCart className="h-5 w-5 mr-2" />{medicine.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
