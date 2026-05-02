import { MapPin } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';


const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Bookings', path: '/bookings' },
  { label: 'Pets', path: '/pets' },
  { label: 'Profile', path: '/profile' },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border pt-safe">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-14">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🐾</span>
          <span className="text-xl font-bold text-foreground">
            Cano<span className="text-primary">vet</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(({ label, path }) => {
            const isActive = location.pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-secondary text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                {label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 bg-secondary rounded-full px-3 py-1.5 text-sm">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span className="text-foreground font-medium">Ahmedabad</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
