import { useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Calculator, Atom, Beaker, Dna, BookText, Globe2, Briefcase, TrendingUp, BookOpen, LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Subject {
  name: string;
  icon: LucideIcon;
  classes: string;
}

const subjects: Subject[] = [
  { name: 'Mathematics', icon: Calculator, classes: 'IX, X, XI, XII' },
  { name: 'Science', icon: Atom, classes: 'IX, X' },
  { name: 'Physics', icon: Atom, classes: 'XI, XII' },
  { name: 'Chemistry', icon: Beaker, classes: 'XI, XII' },
  { name: 'Biology', icon: Dna, classes: 'XI, XII' },
  { name: 'English', icon: BookText, classes: 'IX, X, XI, XII' },
  { name: 'Social Science', icon: Globe2, classes: 'IX, X' },
  { name: 'Accountancy', icon: BookOpen, classes: 'XI, XII' },
  { name: 'Business Studies', icon: Briefcase, classes: 'XI, XII' },
  { name: 'Economics', icon: TrendingUp, classes: 'XI, XII' },
];

export function Courses() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);

  return (
    <section id="courses" className="py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
            Comprehensive <span className="text-primary">Courses</span>
          </h2>
          <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-6" />
          <p className="text-lg text-muted-foreground">
            We offer specialized coaching for all major subjects across Classes IX to XII, tailored strictly to the latest board curriculum.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {subjects.map((subject, index) => {
            const Icon = subject.icon;
            return (
              <Card 
                key={subject.name}
                className={`group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/20 border-border/50 hover:border-primary/50 transform ${
                  hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                data-testid={`card-course-${subject.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="text-center pb-2">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:text-primary group-hover:scale-110 transition-all duration-300 mb-2">
                    <Icon size={32} strokeWidth={1.5} />
                  </div>
                  <CardTitle className="font-heading text-lg">{subject.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                    Class: {subject.classes}
                  </span>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
