import { useEffect, useState } from 'react';

interface SearchingPartnerProps {
  onFound: () => void;
}

const statusMessages = [
  { text: 'Broadcasting your request...', emoji: '📡' },
  { text: 'Finding experts nearby...', emoji: '🔍' },
  { text: 'Checking availability...', emoji: '📋' },
  { text: 'Almost there...', emoji: '⏳' },
  { text: 'Matching the perfect partner...', emoji: '🤝' },
  { text: 'Partner found!', emoji: '🎉' },
];

const SearchingPartner = ({ onFound }: SearchingPartnerProps) => {
  const [elapsed, setElapsed] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const totalTime = 15; // 15 seconds for demo (3 min in production)

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(prev => {
        if (prev >= totalTime) {
          clearInterval(timer);
          setTimeout(onFound, 500);
          return totalTime;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onFound]);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMessageIndex(prev => Math.min(prev + 1, statusMessages.length - 1));
    }, totalTime * 1000 / statusMessages.length);

    return () => clearInterval(msgTimer);
  }, []);

  const progress = (elapsed / totalTime) * 100;

  return (
    <div className="px-4 py-12 flex flex-col items-center text-center animate-fade-in-up">
      {/* Radar Animation */}
      <div className="relative w-48 h-48 mb-8">
        <div className="absolute inset-0 rounded-full border-2 border-primary/10" />
        <div className="absolute inset-4 rounded-full border-2 border-primary/15" />
        <div className="absolute inset-8 rounded-full border-2 border-primary/20" />
        <div className="absolute inset-12 rounded-full border-2 border-primary/25" />

        {/* Pulsing rings */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-radar-pulse" />
        <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-radar-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute inset-0 rounded-full border-2 border-primary/10 animate-radar-pulse" style={{ animationDelay: '1s' }} />

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center animate-pulse-soft">
            <span className="text-3xl">🐾</span>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="mb-6">
        <span className="text-3xl mb-2 block">{statusMessages[messageIndex].emoji}</span>
        <p className="text-foreground font-semibold text-lg">{statusMessages[messageIndex].text}</p>
        <p className="text-muted-foreground text-sm mt-1">
          Finding the perfect expert for your fur baby...
        </p>
      </div>

      {/* Progress */}
      <div className="w-full max-w-[240px]">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-1000 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {Math.ceil(totalTime - elapsed)}s remaining
        </p>
      </div>
    </div>
  );
};

export default SearchingPartner;
