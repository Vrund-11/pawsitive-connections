import { Heart } from 'lucide-react';

const QuoteSection = () => {
  return (
    <section className="px-4 py-8">
      <div className="bg-secondary rounded-3xl p-6 text-center relative overflow-hidden">
        <div className="absolute top-2 right-3 text-4xl opacity-10">🐾</div>
        <Heart className="w-6 h-6 text-primary mx-auto mb-3 fill-primary/20" />
        <blockquote className="text-foreground font-medium text-sm leading-relaxed italic">
          "Until one has loved an animal, a part of one's soul remains unawakened."
        </blockquote>
        <cite className="text-muted-foreground text-xs mt-2 block not-italic">
          — Anatole France
        </cite>
      </div>
    </section>
  );
};

export default QuoteSection;
