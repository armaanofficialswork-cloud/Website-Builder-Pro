import { useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Quote } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: 'Aarav Sharma',
    class: 'Class XII (Science)',
    review: 'Unique Tutorials completely changed my approach to Physics and Math. The faculty makes complex concepts seem so easy. I scored 95% in my boards thanks to them!',
  },
  {
    name: 'Priya Gupta',
    class: 'Class X',
    review: 'The regular mock tests and doubt sessions were a game-changer. I was struggling with Science, but the personal attention helped me build confidence.',
  },
  {
    name: 'Rohan Verma',
    class: 'Class XII (Commerce)',
    review: 'Accountancy used to give me nightmares until I joined here. The study material is concise and exactly what is needed for board preparation.',
  },
  {
    name: 'Neha Singh',
    class: 'Class IX',
    review: 'The teachers are very supportive and patient. The batch sizes are small, so no one gets ignored. Highly recommend it to anyone in Janakpuri.',
  },
  {
    name: 'Vikram Malhotra',
    class: 'Parent (Class XI)',
    review: 'As a parent, I am very satisfied with my son\'s progress. The institute keeps us updated regularly, and his grades have improved significantly.',
  },
  {
    name: 'Sneha Patel',
    class: 'Class XII (Science)',
    review: 'The chemistry faculty is outstanding. They focus on NCERT thoroughly which is crucial for boards. Best coaching center in West Delhi.',
  }
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);

  return (
    <section id="testimonials" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Student <span className="text-primary">Success Stories</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Hear from our students and parents who trust us.
          </p>
        </div>

        <div className={`transition-all duration-1000 delay-300 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-5xl mx-auto"
            data-testid="carousel-testimonials"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                  <div className="h-full bg-card border border-border p-8 rounded-2xl relative group">
                    <Quote className="absolute top-6 right-8 text-primary/20 w-12 h-12 rotate-180" />
                    <div className="flex items-center gap-1 text-primary mb-4">
                      {'★★★★★'.split('').map((star, i) => (
                        <span key={i} className="text-lg">{star}</span>
                      ))}
                    </div>
                    <p className="text-muted-foreground italic mb-6 leading-relaxed relative z-10">
                      "{testimonial.review}"
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold font-heading text-xl">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">{testimonial.class}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-8 gap-4">
              <CarouselPrevious className="static translate-y-0 bg-card hover:bg-primary hover:text-primary-foreground border-border" />
              <CarouselNext className="static translate-y-0 bg-card hover:bg-primary hover:text-primary-foreground border-border" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
