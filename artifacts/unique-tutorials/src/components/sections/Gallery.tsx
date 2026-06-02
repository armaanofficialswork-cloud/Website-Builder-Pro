import { useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { ZoomIn } from 'lucide-react';

const images = [
  { src: '/gallery/study-1.png', alt: 'Students studying in modern classroom' },
  { src: '/gallery/study-2.png', alt: 'Teacher explaining on whiteboard' },
  { src: '/gallery/study-3.png', alt: 'Students group discussion' },
  { src: '/gallery/study-4.png', alt: 'Student taking notes during lecture' },
  { src: '/gallery/study-5.png', alt: 'Coaching center classroom interior' },
  { src: '/gallery/study-6.png', alt: 'Student solving physics problem' },
];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);

  return (
    <section id="gallery" className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Life at <span className="text-primary">Unique Tutorials</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Take a look at our state-of-the-art facilities and vibrant learning environment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div 
              key={index}
              className={`group relative overflow-hidden rounded-2xl aspect-[4/3] bg-muted cursor-pointer transition-all duration-700 transform ${
                hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              data-testid={`gallery-image-${index}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ZoomIn className="text-white w-10 h-10 scale-50 group-hover:scale-100 transition-transform duration-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
