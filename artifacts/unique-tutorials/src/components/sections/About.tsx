import { useRef, useState, useEffect } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { BookOpen, GraduationCap, Award } from 'lucide-react';

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);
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

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-1000 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          
          {/* Left: Content */}
          <div className="space-y-8 relative z-10">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                Redefining <span className="text-primary">Academic</span> Excellence
              </h2>
              <div className="w-20 h-1.5 bg-primary rounded-full mb-8" />
              <p className="text-lg text-muted-foreground leading-relaxed">
                Unique Tutorials is more than just a coaching center; it's a launchpad for future achievers. Situated in the heart of Janakpuri, Delhi, we've built a reputation for transforming potential into exceptional board exam results.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                Our philosophy is simple: rigorous academics paired with personalized mentorship. We don't just teach subjects; we instill confidence and analytical thinking, ensuring our students stand out in Classes IX–XII.
              </p>
            </div>
            
            <div className="bg-card border border-border p-6 rounded-2xl shadow-lg flex flex-col sm:flex-row items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-white font-bold">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-primary text-xl mb-1">
                  {'★★★★★'.split('').map((star, i) => (
                    <span key={i}>{star}</span>
                  ))}
                </div>
                <div className="text-sm font-medium">
                  <span className="text-foreground text-lg">4.9 Google Rating</span>
                  <span className="text-muted-foreground"> (38 Reviews)</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">Est. in Janakpuri, Delhi</div>
              </div>
            </div>
          </div>

          {/* Right: Visuals with Parallax */}
          <div className="relative h-[500px] rounded-3xl bg-secondary/10 border border-secondary/20 flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-gradient-to-tr from-background to-transparent rounded-3xl" />
            
            <div className="relative w-full h-full">
              {/* Central Badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-card p-8 rounded-full border-4 border-primary shadow-2xl flex flex-col items-center justify-center w-64 h-64">
                <Award className="w-16 h-16 text-primary mb-2" />
                <div className="text-2xl font-bold font-heading text-center leading-tight">Board<br/>Excellence</div>
              </div>

              {/* Floating Element 1 */}
              <div 
                className="absolute top-10 left-10 z-30 bg-background p-4 rounded-xl shadow-xl border border-border flex items-center gap-4"
                style={{ transition: 'transform 0.1s ease-out', transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)` }}
              >
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center text-secondary">
                  <BookOpen size={24} />
                </div>
                <div>
                  <div className="font-bold">Expert Faculty</div>
                  <div className="text-xs text-muted-foreground">Top Educators</div>
                </div>
              </div>

              {/* Floating Element 2 */}
              <div 
                className="absolute bottom-20 right-0 z-30 bg-background p-4 rounded-xl shadow-xl border border-border flex items-center gap-4"
                style={{ transition: 'transform 0.1s ease-out', transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)` }}
              >
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <div className="font-bold">Proven Results</div>
                  <div className="text-xs text-muted-foreground">Classes IX–XII</div>
                </div>
              </div>
              
              {/* Decorative shapes */}
              <div 
                className="absolute top-1/4 right-1/4 w-24 h-24 border border-primary/30 rounded-full z-10"
                style={{ transition: 'transform 0.1s ease-out', transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px)` }}
              />
              <div 
                className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-secondary/10 rotate-45 z-10"
                style={{ transition: 'transform 0.1s ease-out', transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)` }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
