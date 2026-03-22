import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/stores/cartStore';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, totalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const needsPrescription = items.some((i) => i.medicine.requiresPrescription);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!address.trim()) { toast.error('Please enter shipping address'); return; }
    if (needsPrescription && !prescriptionFile) { toast.error('Prescription required for some items'); return; }

    setLoading(true);
    try {
      let prescriptionUrl = null;

      if (prescriptionFile) {
        // Mocking prescription URL since Supabase Storage is removed
        prescriptionUrl = `${user.id}/${Date.now()}-${prescriptionFile.name}`;
      }

      const orderItems = items.map((i) => ({
        medicineId: i.medicine.id,
        quantity: i.quantity,
        price: i.medicine.price,
      }));

      const token = localStorage.getItem('token');
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          items: orderItems,
          shippingAddress: address,
          prescriptionUrl
        })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to place order');
      }

      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err: any) {
      toast.error(err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="font-display text-3xl font-bold text-foreground mb-6">Checkout</h1>
        <form onSubmit={handleOrder} className="space-y-6">
          <Card className="shadow-card">
            <CardHeader><CardTitle className="font-display">Shipping Address</CardTitle></CardHeader>
            <CardContent>
              <Textarea placeholder="Enter your full shipping address" value={address} onChange={(e) => setAddress(e.target.value)} rows={3} required />
            </CardContent>
          </Card>

          {needsPrescription && (
            <Card className="shadow-card border-primary/20">
              <CardHeader><CardTitle className="font-display text-primary">Upload Prescription</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">Some items in your cart require a valid prescription</p>
                <Label htmlFor="prescription" className="cursor-pointer">
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                    <p className="text-muted-foreground">{prescriptionFile ? prescriptionFile.name : 'Click to upload prescription (PDF, JPG, PNG)'}</p>
                  </div>
                </Label>
                <Input id="prescription" type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setPrescriptionFile(e.target.files?.[0] || null)} />
              </CardContent>
            </Card>
          )}

          <Card className="shadow-card">
            <CardHeader><CardTitle className="font-display">Order Summary</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {items.map(({ medicine, quantity }) => (
                <div key={medicine.id} className="flex justify-between text-sm">
                  <span className="text-foreground">{medicine.name} × {quantity}</span>
                  <span className="text-muted-foreground">₹{(medicine.price * quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground">
                <span>Total</span>
                <span>₹{totalPrice().toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? 'Placing Order...' : `Place Order - ₹${totalPrice().toFixed(2)}`}
          </Button>
        </form>
      </div>
    </div>
  );
}
