import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import { Pill, ShoppingCart, User, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const totalItems = useCartStore((s) => s.totalItems());
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
            <Pill className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl text-foreground">MedCart</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-2">
          <Link to="/medicines">
            <Button variant="ghost" size="sm">Browse Medicines</Button>
          </Link>
          {user && (
            <Link to="/orders">
              <Button variant="ghost" size="sm">My Orders</Button>
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin">
              <Button variant="ghost" size="sm"><LayoutDashboard className="h-4 w-4 mr-1" />Admin</Button>
            </Link>
          )}
          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Button>
          </Link>
          {user ? (
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-1" />Sign Out
            </Button>
          ) : (
            <Link to="/login">
              <Button size="sm"><User className="h-4 w-4 mr-1" />Sign In</Button>
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-2">
          <Link to="/medicines" onClick={() => setMobileOpen(false)}>
            <Button variant="ghost" className="w-full justify-start">Browse Medicines</Button>
          </Link>
          {user && (
            <Link to="/orders" onClick={() => setMobileOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">My Orders</Button>
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" onClick={() => setMobileOpen(false)}>
              <Button variant="ghost" className="w-full justify-start"><LayoutDashboard className="h-4 w-4 mr-1" />Admin</Button>
            </Link>
          )}
          <Link to="/cart" onClick={() => setMobileOpen(false)}>
            <Button variant="ghost" className="w-full justify-start">
              <ShoppingCart className="h-4 w-4 mr-1" />Cart ({totalItems})
            </Button>
          </Link>
          {user ? (
            <Button variant="ghost" className="w-full justify-start" onClick={() => { handleSignOut(); setMobileOpen(false); }}>
              <LogOut className="h-4 w-4 mr-1" />Sign Out
            </Button>
          ) : (
            <Link to="/login" onClick={() => setMobileOpen(false)}>
              <Button className="w-full"><User className="h-4 w-4 mr-1" />Sign In</Button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
