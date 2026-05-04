import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Rocket } from 'lucide-react';

const ComingSoon = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
      <div className="text-6xl mb-4 animate-float">🚀</div>
      <h1 className="text-2xl font-bold text-foreground mb-2 lg:text-3xl">Coming Soon!</h1>
      <p className="text-sm text-muted-foreground mb-2 max-w-[280px] lg:max-w-md lg:text-base">
        We're working hard to bring this service to your city. Stay tuned!
      </p>
      <p className="text-xs text-muted-foreground mb-8 flex items-center gap-1">
        <Rocket className="w-3 h-3" />
        Currently available in Ahmedabad
      </p>
      <Button onClick={() => navigate('/home')} className="rounded-full px-8 h-12 font-semibold shadow-lg shadow-primary/25">
        Back to Home 🐾
      </Button>
    </div>
  );
};

export default ComingSoon;
