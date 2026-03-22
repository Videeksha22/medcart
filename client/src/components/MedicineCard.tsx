import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Medicine } from '@/types';

export default function MedicineCard({ medicine }: { medicine: Medicine }) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAdd = () => {
    addItem(medicine);
    toast.success(`${medicine.name} added to cart`);
  };

  return (
    <Card className="group overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border-border/50 bg-card rounded-xl">
      <div className="aspect-[4/3] bg-[#f8f9fc] flex items-center justify-center overflow-hidden">
        <Link to={`/medicines/${medicine.id}`} className="w-full h-full flex items-center justify-center">
          {medicine.imageUrl ? (
            <img src={medicine.imageUrl} alt={medicine.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          ) : (
            <span className="text-5xl drop-shadow-sm group-hover:scale-110 transition-transform duration-300">💊</span>
          )}
        </Link>
      </div>
      <CardContent className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/medicines/${medicine.id}`} className="hover:text-primary transition-colors">
            <h3 className="font-display font-semibold text-card-foreground line-clamp-1">{medicine.name}</h3>
          </Link>
          {medicine.requiresPrescription && (
            <Badge variant="outline" className="shrink-0 text-[10px] px-1.5 py-0 h-5 font-semibold border-emerald-500/30 text-emerald-600 bg-emerald-500/10 rounded">
              <FileText className="h-3 w-3 mr-1" />Rx
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground/80 line-clamp-2 leading-relaxed tracking-tight">{medicine.description || 'No description available'}</p>
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-foreground">₹{medicine.price.toFixed(2)}</span>
            {medicine.manufacturer && (
              <span className="text-xs text-muted-foreground mt-0.5">{medicine.manufacturer}</span>
            )}
          </div>
          <Button size="sm" onClick={handleAdd} disabled={medicine.stock <= 0} className="rounded-full shadow-sm">
            {medicine.stock <= 0 ? 'Out of Stock' : <><ShoppingCart className="h-4 w-4 mr-1" />Add</>}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
