import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft } from 'lucide-react';

type LoginStep = 'phone' | 'otp' | 'name';

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/home';

  const [step, setStep] = useState<LoginStep>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');

  const handlePhoneSubmit = () => {
    if (phone.length === 10) setStep('otp');
  };

  const handleOtpSubmit = () => {
    if (otp.length === 4) {
      const users = JSON.parse(localStorage.getItem('canovet_users') || '{}');
      if (users[phone]) {
        localStorage.setItem('canovet_current_user', JSON.stringify(users[phone]));
        navigate(redirect);
      } else {
        setStep('name');
      }
    }
  };

  const handleNameSubmit = () => {
    if (!name.trim()) return;
    const user = { name, phone, pets: [], addresses: [] };
    const users = JSON.parse(localStorage.getItem('canovet_users') || '{}');
    users[phone] = user;
    localStorage.setItem('canovet_users', JSON.stringify(users));
    localStorage.setItem('canovet_current_user', JSON.stringify(user));
    navigate(redirect);
  };

  return (
    <div className="min-h-screen bg-background flex items-start justify-center px-4 pt-safe">
      <div className="w-full max-w-md">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground py-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Back</span>
        </button>

        <div className="pt-8 pb-12">
          <div className="text-5xl mb-4 animate-float">🐾</div>
          <h1 className="text-2xl font-bold text-foreground mb-1">
            {step === 'phone' && 'Welcome to Canovet'}
            {step === 'otp' && 'Verify Your Number'}
            {step === 'name' && "What's Your Name?"}
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            {step === 'phone' && 'Enter your phone number to continue'}
            {step === 'otp' && `We sent a code to +91 ${phone}`}
            {step === 'name' && "Let's get to know you better 🧡"}
          </p>

          {step === 'phone' && (
            <div className="space-y-4 animate-fade-in-up">
              <div className="flex gap-2">
                <div className="h-12 px-3 rounded-2xl bg-muted flex items-center text-sm font-medium text-foreground">
                  +91
                </div>
                <Input
                  type="tel"
                  placeholder="Enter mobile number"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="rounded-2xl h-12 text-base"
                  autoFocus
                />
              </div>
              <Button onClick={handlePhoneSubmit} disabled={phone.length !== 10} className="w-full rounded-full h-12 text-base font-semibold shadow-lg shadow-primary/25">
                Send OTP
              </Button>
            </div>
          )}

          {step === 'otp' && (
            <div className="space-y-4 animate-fade-in-up">
              <Input
                type="text"
                placeholder="Enter 4-digit OTP"
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="rounded-2xl h-12 text-center text-2xl tracking-[0.5em] font-bold"
                autoFocus
              />
              <Button onClick={handleOtpSubmit} disabled={otp.length !== 4} className="w-full rounded-full h-12 text-base font-semibold shadow-lg shadow-primary/25">
                Verify OTP
              </Button>
              <button onClick={() => setStep('phone')} className="text-sm text-primary font-medium mx-auto block">
                Change number?
              </button>
            </div>
          )}

          {step === 'name' && (
            <div className="space-y-4 animate-fade-in-up">
              <Input
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="rounded-2xl h-12 text-base"
                autoFocus
              />
              <Button onClick={handleNameSubmit} disabled={!name.trim()} className="w-full rounded-full h-12 text-base font-semibold shadow-lg shadow-primary/25">
                Let's Go! 🐾
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
