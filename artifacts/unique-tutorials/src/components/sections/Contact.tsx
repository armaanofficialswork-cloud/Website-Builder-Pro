import { useRef } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MapPin, Phone, Clock, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  classLevel: z.string().min(1, 'Please select a class'),
  subject: z.string().min(2, 'Please enter subject interest'),
});

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(ref);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      phone: '',
      classLevel: '',
      subject: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Mock submission
    console.log(values);
    toast({
      title: "Request Submitted Successfully",
      description: "Our team will contact you shortly.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6" ref={ref}>
        <div className={`grid lg:grid-cols-2 gap-16 transition-all duration-1000 transform ${
          hasIntersected ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
          
          {/* Left: Contact Info & Map */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                Get In <span className="text-primary">Touch</span>
              </h2>
              <div className="w-20 h-1.5 bg-primary rounded-full mb-6" />
              <p className="text-lg text-muted-foreground">
                Ready to excel in your board exams? Visit our center or drop us a message to start your journey.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex flex-shrink-0 items-center justify-center text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-muted-foreground">B-2, 80, West, Above Mangla Electronics,<br/>Opp. Chaayos, Janakpuri, Delhi – 110058</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex flex-shrink-0 items-center justify-center text-secondary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <a href="tel:08368209926" className="text-muted-foreground hover:text-primary transition-colors text-xl font-medium block">
                    083682 09926
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex flex-shrink-0 items-center justify-center text-accent">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Working Hours</h4>
                  <p className="text-muted-foreground">Monday – Saturday: 11:00 AM – 8:00 PM</p>
                  <p className="text-muted-foreground">Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="h-64 w-full rounded-2xl overflow-hidden border border-border shadow-md">
              <iframe 
                src="https://maps.google.com/maps?q=Janakpuri,+Delhi&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Unique Tutorials Location"
              ></iframe>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-card border border-border p-8 md:p-10 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-heading font-bold mb-6">Enroll Now / Enquiry</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter student's full name" {...field} className="bg-background" data-testid="input-contact-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter mobile number" type="tel" {...field} className="bg-background" data-testid="input-contact-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="classLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Class</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background" data-testid="select-contact-class">
                            <SelectValue placeholder="Select Class" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="IX">Class IX</SelectItem>
                          <SelectItem value="X">Class X</SelectItem>
                          <SelectItem value="XI">Class XI</SelectItem>
                          <SelectItem value="XII">Class XII</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject(s) of Interest</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Mathematics, Physics, Accounts..." {...field} className="bg-background" data-testid="input-contact-subject" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full py-6 text-lg font-semibold mt-4 gap-2" data-testid="button-contact-submit">
                  <Send size={20} />
                  Submit Enquiry
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  By submitting this form, you agree to receive a call back from our academic counselors.
                </p>
              </form>
            </Form>
          </div>

        </div>
      </div>
    </section>
  );
}
