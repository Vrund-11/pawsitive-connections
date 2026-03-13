import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border pt-safe">
      <div className="flex items-center justify-between px-4 h-14">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🐾</span>
          <span className="text-xl font-bold text-foreground">
            Cano<span className="text-primary">vet</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 bg-secondary rounded-full px-3 py-1.5 text-sm">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span className="text-foreground font-medium">Ahmedabad</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
