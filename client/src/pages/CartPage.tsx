import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();
  const { user } = useAuth();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <ShoppingBag className="h-16 w-16 text-muted-foreground/50" />
        <h2 className="font-display text-2xl font-semibold text-foreground">Your cart is empty</h2>
        <p className="text-muted-foreground">Browse medicines and add items to your cart</p>
        <Link to="/medicines"><Button>Browse Medicines</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-6">Shopping Cart</h1>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ medicine, quantity }) => (
              <Card key={medicine.id} className="shadow-card">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-20 h-20 rounded-lg bg-secondary/50 flex items-center justify-center shrink-0 overflow-hidden">
                    {medicine.image_url ? (
                      <img src={medicine.image_url} alt={medicine.name} className="w-full h-full object-cover" />
                    ) : <span className="text-2xl">💊</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-foreground truncate">{medicine.name}</h3>
                    <p className="text-sm text-muted-foreground">{medicine.manufacturer}</p>
                    <p className="text-primary font-bold mt-1">₹{medicine.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(medicine.id, quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(medicine.id, quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <p className="font-bold text-foreground w-20 text-right">₹{(medicine.price * quantity).toFixed(2)}</p>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(medicine.id)} className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="shadow-card h-fit sticky top-24">
            <CardHeader>
              <CardTitle className="font-display">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>₹{totalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span>
                <span className="text-primary font-medium">Free</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between font-bold text-lg text-foreground">
                <span>Total</span>
                <span>₹{totalPrice().toFixed(2)}</span>
              </div>
              {user ? (
                <Link to="/checkout" className="block">
                  <Button className="w-full" size="lg">Proceed to Checkout</Button>
                </Link>
              ) : (
                <Link to="/login" className="block">
                  <Button className="w-full" size="lg">Sign In to Checkout</Button>
                </Link>
              )}
              <Button variant="ghost" className="w-full text-destructive" onClick={clearCart}>Clear Cart</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
