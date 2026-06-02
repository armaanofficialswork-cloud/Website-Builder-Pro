import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-br from-background via-background to-secondary/20"
    >
      {/* Background Particles/Dots */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-[20%] left-[10%] w-2 h-2 bg-primary rounded-full animate-ping" style={{ animationDuration: '3s' }} />
        <div className="absolute top-[60%] left-[80%] w-3 h-3 bg-secondary rounded-full animate-ping" style={{ animationDuration: '4s' }} />
        <div className="absolute top-[80%] left-[20%] w-2 h-2 bg-primary rounded-full animate-ping" style={{ animationDuration: '5s' }} />
        <div className="absolute top-[30%] left-[70%] w-4 h-4 bg-muted rounded-full animate-ping" style={{ animationDuration: '6s' }} />
      </div>

      {/* Floating Parallax Shapes */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ transition: 'transform 0.1s ease-out', transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)` }}
      >
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-primary/20 rounded-full mix-blend-screen" />
      </div>
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ transition: 'transform 0.1s ease-out', transform: `translate(${mousePos.x * -25}px, ${mousePos.y * -25}px)` }}
      >
        <div className="absolute top-2/3 right-1/4 w-40 h-40 border-2 border-secondary/20 rotate-45 mix-blend-screen" />
      </div>
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{ transition: 'transform 0.1s ease-out', transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)` }}
      >
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-primary/5 rounded-lg rotate-12 mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary-foreground text-sm font-medium mb-4">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Admissions Open for 2025-26
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold text-foreground tracking-tight leading-tight">
            Excellence in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-300">
              Education
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto">
            The premium coaching destination serious Delhi students trust for board exam excellence in Classes IX–XII.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 h-auto font-semibold bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-105 transition-all shadow-lg hover:shadow-primary/25"
              onClick={scrollToContact}
              data-testid="button-hero-enroll"
            >
              Enroll Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 h-auto font-semibold border-primary/50 text-foreground hover:bg-primary/10 hover:scale-105 transition-all"
              onClick={() => window.location.href = 'tel:08368209926'}
              data-testid="button-hero-call"
            >
              Call Us: 083682 09926
            </Button>
          </div>
          
          <div className="pt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-muted-foreground border-t border-border/50 max-w-3xl mx-auto mt-12">
            <div className="flex items-center gap-2">
              <span className="text-primary text-lg">★</span> 4.9 Rating
            </div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <div>38 Reviews</div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <div>Classes IX–XII</div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <div>Janakpuri, Delhi</div>
          </div>
        </div>
      </div>
    </section>
  );
}
