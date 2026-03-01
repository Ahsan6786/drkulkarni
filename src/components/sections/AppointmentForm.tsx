"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, MessageCircle, PhoneCall } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  date: z.string().min(1, { message: "Please select a preferred date." }),
  timeSlot: z.string().min(1, { message: "Please select a time slot." }),
  message: z.string().optional(),
});

export function AppointmentForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      timeSlot: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const phoneNumber = "919970309888";
    const text = `Hello Dr. Kulkarni, I would like to book an appointment.
    
*Patient Details:*
Name: ${values.name}
Phone: ${values.phone}
Email: ${values.email}
Preferred Date: ${values.date}
Preferred Slot: ${values.timeSlot}
Message: ${values.message || "No specific message"}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    
    toast({
      title: "Opening WhatsApp...",
      description: "Redirecting you to send the booking request.",
    });

    window.open(whatsappUrl, '_blank');
  }

  return (
    <section id="appointment" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24 animate-reveal">
            <h2 className="text-sm font-black uppercase tracking-[0.4em] text-primary mb-6">Concierge Booking</h2>
            <h3 className="text-5xl font-headline font-black text-foreground sm:text-7xl mb-8 leading-none tracking-tighter">Secure Your Priority Slot</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
              Connect directly with our clinical team via WhatsApp for instant confirmation and personalized scheduling.
            </p>
          </div>

          <div className="bg-secondary/20 rounded-[4rem] p-12 lg:p-20 shadow-inner border border-white relative overflow-hidden animate-reveal [animation-delay:400ms]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-5 space-y-10">
                <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-primary/5 transition-transform hover:-translate-y-2 duration-500">
                  <h4 className="font-black text-2xl mb-8 flex items-center gap-4 text-primary">
                    <CheckCircle className="h-8 w-8" /> Patient Priority
                  </h4>
                  <ul className="space-y-6">
                    {["Instant Direct Connection", "Priority Emergency Slots", "Personal Consultation Plan", "Modern Diagnostic Support"].map((item, i) => (
                      <li key={i} className="flex items-center gap-4 text-lg font-medium text-foreground/70">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-primary p-12 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>
                  <h4 className="font-black text-3xl mb-4">Urgent Care?</h4>
                  <p className="text-primary-foreground/90 text-xl mb-8 font-light">Contact our emergency desk directly for immediate medical guidance.</p>
                  <Button variant="secondary" className="w-full h-20 rounded-full text-xl font-black shadow-2xl hover:scale-105 transition-transform bg-white text-primary" asChild>
                    <a href="tel:+919970309888" className="flex items-center justify-center gap-4">
                      <PhoneCall className="h-6 w-6" /> +91 99703 09888
                    </a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white p-12 lg:p-16 rounded-[3.5rem] shadow-2xl border border-primary/5 transition-all duration-500">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-black text-sm uppercase tracking-widest text-muted-foreground">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter patient's name" {...field} className="h-16 rounded-2xl bg-muted/30 border-none px-6 text-lg focus:ring-2" />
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
                            <FormLabel className="font-black text-sm uppercase tracking-widest text-muted-foreground">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91" {...field} className="h-16 rounded-2xl bg-muted/30 border-none px-6 text-lg focus:ring-2" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-black text-sm uppercase tracking-widest text-muted-foreground">Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="email@example.com" {...field} className="h-16 rounded-2xl bg-muted/30 border-none px-6 text-lg focus:ring-2" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="date"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-black text-sm uppercase tracking-widest text-muted-foreground">Preferred Date</FormLabel>
                              <FormControl>
                                <Input type="date" {...field} className="h-16 rounded-2xl bg-muted/30 border-none px-6 text-lg focus:ring-2" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="timeSlot"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-black text-sm uppercase tracking-widest text-muted-foreground">Slot</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="h-16 rounded-2xl bg-muted/30 border-none px-6 text-lg focus:ring-2">
                                    <SelectValue placeholder="Select" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="rounded-2xl border-none shadow-2xl">
                                  <SelectItem value="Morning (9 AM - 1 PM)">Morning</SelectItem>
                                  <SelectItem value="Evening (5 PM - 9 PM)">Evening</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-black text-sm uppercase tracking-widest text-muted-foreground">Additional Notes</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Briefly describe your medical concern..." 
                                  className="min-h-[160px] rounded-2xl bg-muted/30 border-none p-6 text-lg focus:ring-2"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full h-24 text-2xl font-black rounded-full shadow-[0_20px_40px_rgba(37,99,235,0.3)] hover:shadow-[0_30px_60px_rgba(37,99,235,0.4)] hover:scale-[1.02] active:scale-95 transition-all bg-primary flex items-center justify-center gap-4">
                      <MessageCircle className="w-8 h-8" />
                      Request via WhatsApp
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}