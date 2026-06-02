import { useRef, useState, useEffect } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';

function AnimatedCounter({ value, duration = 2000, decimals = 0, suffix = '' }: { value: number, duration?: number, decimals?: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);

  useEffect(() => {
    if (hasIntersected) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        // Easing function: easeOutExpo
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(value * easeOut);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [hasIntersected, value, duration]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary">
      {count.toFixed(decimals)}{suffix}
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);

  return (
    <section className="py-20 bg-card border-y border-border">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-8 text-center transition-all duration-1000 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          
          <div className="space-y-2">
            <AnimatedCounter value={4.9} decimals={1} suffix="★" />
            <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">Google Rating</div>
          </div>
          
          <div className="space-y-2">
            <AnimatedCounter value={38} suffix="+" />
            <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">Happy Students</div>
          </div>
          
          <div className="space-y-2">
            <AnimatedCounter value={4} />
            <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">Class Levels</div>
          </div>
          
          <div className="space-y-2">
            <AnimatedCounter value={6} suffix="+" />
            <div className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">Years Experience</div>
          </div>

        </div>
      </div>
    </section>
  );
}
