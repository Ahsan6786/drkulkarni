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
    <section id="appointment" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 lg:mb-24 animate-reveal">
            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4">Concierge Booking</h2>
            <h3 className="text-4xl font-headline font-black text-foreground sm:text-7xl mb-6 leading-tight tracking-tighter">Secure Your Priority Slot</h3>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
              Connect directly with our clinical team via WhatsApp for instant confirmation.
            </p>
          </div>

          <div className="bg-secondary/20 rounded-[2.5rem] lg:rounded-[4rem] p-6 sm:p-12 lg:p-20 shadow-inner border border-white relative overflow-hidden animate-reveal [animation-delay:400ms]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-5 space-y-6 lg:space-y-10">
                <div className="bg-white p-8 lg:p-12 rounded-[2rem] lg:rounded-[3rem] shadow-xl border border-primary/5">
                  <h4 className="font-black text-xl lg:text-2xl mb-6 lg:mb-8 flex items-center gap-4 text-primary">
                    <CheckCircle className="h-6 w-6 lg:h-8 lg:h-8" /> Patient Priority
                  </h4>
                  <ul className="space-y-4 lg:space-y-6">
                    {["Instant Connection", "Priority Emergency", "Personal Care", "Modern Support"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 lg:gap-4 text-base lg:text-lg font-medium text-foreground/70">
                        <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-primary p-8 lg:p-12 rounded-[2rem] lg:rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
                  <h4 className="font-black text-2xl lg:text-3xl mb-4">Urgent Care?</h4>
                  <p className="text-primary-foreground/90 text-lg lg:text-xl mb-6 lg:mb-8 font-light">Contact our emergency desk directly for immediate guidance.</p>
                  <Button variant="secondary" className="w-full h-16 lg:h-20 rounded-full text-lg lg:text-xl font-black bg-white text-primary" asChild>
                    <a href="tel:+919970309888" className="flex items-center justify-center gap-3">
                      <PhoneCall className="h-5 w-5 lg:h-6 lg:h-6" /> +91 99703 09888
                    </a>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white p-6 sm:p-10 lg:p-16 rounded-[2rem] lg:rounded-[3.5rem] shadow-2xl border border-primary/5">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 lg:space-y-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-black text-xs uppercase tracking-widest text-muted-foreground">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Patient Name" {...field} className="h-14 lg:h-16 rounded-xl lg:rounded-2xl bg-muted/30 border-none px-6 text-base lg:text-lg" />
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
                            <FormLabel className="font-black text-xs uppercase tracking-widest text-muted-foreground">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91" {...field} className="h-14 lg:h-16 rounded-xl lg:rounded-2xl bg-muted/30 border-none px-6 text-base lg:text-lg" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="sm:col-span-2">
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-black text-xs uppercase tracking-widest text-muted-foreground">Email Address</FormLabel>
                              <FormControl>
                                <Input placeholder="email@example.com" {...field} className="h-14 lg:h-16 rounded-xl lg:rounded-2xl bg-muted/30 border-none px-6 text-base lg:text-lg" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-black text-xs uppercase tracking-widest text-muted-foreground">Date</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} className="h-14 lg:h-16 rounded-xl lg:rounded-2xl bg-muted/30 border-none px-6 text-base lg:text-lg" />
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
                            <FormLabel className="font-black text-xs uppercase tracking-widest text-muted-foreground">Slot</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-14 lg:h-16 rounded-xl lg:rounded-2xl bg-muted/30 border-none px-6 text-base lg:text-lg">
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Morning">Morning</SelectItem>
                                <SelectItem value="Evening">Evening</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="sm:col-span-2">
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-black text-xs uppercase tracking-widest text-muted-foreground">Notes</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Describe concern..." 
                                  className="min-h-[120px] rounded-xl lg:rounded-2xl bg-muted/30 border-none p-6 text-base lg:text-lg"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full h-20 lg:h-24 text-xl lg:text-2xl font-black rounded-full shadow-2xl bg-primary flex items-center justify-center gap-4">
                      <MessageCircle className="w-6 h-6 lg:w-8 lg:h-8" />
                      Book on WhatsApp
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
