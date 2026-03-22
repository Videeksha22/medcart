import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Truck, Clock, Pill } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const features = [
  { icon: ShieldCheck, title: 'Verified Medicines', desc: 'All medicines are 100% genuine and verified' },
  { icon: Truck, title: 'Free Delivery', desc: 'Free delivery on all orders across India' },
  { icon: Clock, title: 'Quick Delivery', desc: 'Get your medicines delivered within 24-48 hours' },
  { icon: Pill, title: 'Wide Selection', desc: 'Browse from thousands of medicines and health products' },
];

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-[0.07]" />
        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
              Your Health,{' '}
              <span className="text-primary">Delivered.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-lg">
              Order medicines online with ease. Upload prescriptions, browse thousands of products, and get doorstep delivery.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/medicines">
                <Button size="lg" className="shadow-soft">Browse Medicines</Button>
              </Link>
              {!user && (
                <Link to="/signup">
                  <Button size="lg" variant="outline">Create Account</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl font-bold text-center text-foreground mb-10">Why Choose MedCart?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-card rounded-xl p-6 shadow-card text-center hover:shadow-soft transition-shadow">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">Ready to order?</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">Join thousands of customers who trust MedCart for their healthcare needs.</p>
          <Link to="/medicines">
            <Button size="lg" className="shadow-soft">Start Shopping</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
