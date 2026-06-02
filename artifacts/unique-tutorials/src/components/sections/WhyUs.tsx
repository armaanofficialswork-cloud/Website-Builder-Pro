import { useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Users, UserCheck, MessageSquare, BookCopy, PenTool, Target } from 'lucide-react';

const features = [
  {
    title: 'Small Batches',
    description: 'Personalized attention for every student ensures no one is left behind in the learning process.',
    icon: Users,
  },
  {
    title: 'Experienced Faculty',
    description: 'Learn from expert teachers with proven track records in producing board toppers.',
    icon: UserCheck,
  },
  {
    title: 'Doubt Sessions',
    description: 'Dedicated one-on-one Q&A sessions every week to clear concepts thoroughly.',
    icon: MessageSquare,
  },
  {
    title: 'Study Material',
    description: 'Comprehensive, well-researched notes and practice papers aligned with the syllabus.',
    icon: BookCopy,
  },
  {
    title: 'Regular Tests',
    description: 'Weekly assessments and mock board exams to build exam temperament and time management.',
    icon: PenTool,
  },
  {
    title: 'Board Exam Focus',
    description: 'Targeted preparation strategies specifically designed to maximize CBSE board scores.',
    icon: Target,
  },
];

export function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);

  return (
    <section id="why-us" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-secondary/5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 md:px-6 relative z-10" ref={ref}>
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Why <span className="text-primary">Choose Us</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            We don't just complete the syllabus; we build a foundation for lifelong success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.title}
                className={`bg-card border border-border p-8 rounded-2xl hover:border-primary/30 transition-all duration-500 group transform ${
                  hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
                data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
