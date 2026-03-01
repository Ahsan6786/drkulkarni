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
import { MessageCircle } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  phone: z.string().min(10, { message: "Valid phone is required" }),
  email: z.string().email({ message: "Valid email is required" }),
  date: z.string().min(1, { message: "Date is required" }),
  timeSlot: z.string().min(1, { message: "Slot is required" }),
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
    const text = `Hello Dr. Kulkarni, I'd like to book an appointment.
Name: ${values.name}
Phone: ${values.phone}
Date: ${values.date}
Slot: ${values.timeSlot}
Note: ${values.message || "None"}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    toast({ title: "Opening WhatsApp..." });
    window.open(whatsappUrl, '_blank');
  }

  return (
    <section id="appointment" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-reveal">
            <h2 className="text-xs font-black uppercase tracking-[0.4em] text-primary mb-4">Concierge Booking</h2>
            <h3 className="text-3xl font-headline font-black text-foreground sm:text-5xl mb-6 tracking-tight">Request Your Priority Slot</h3>
            <p className="text-lg text-muted-foreground font-light max-w-xl mx-auto">
              Instant confirmation through our WhatsApp concierge service.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-[3rem] p-8 sm:p-12 shadow-2xl animate-reveal [animation-delay:200ms]">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest opacity-50">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Patient Name" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6" />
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
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest opacity-50">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6" />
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
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest opacity-50">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="email@example.com" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest opacity-50">Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="timeSlot"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest opacity-50">Preferred Slot</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-14 rounded-2xl bg-gray-50 border-none px-6">
                              <SelectValue placeholder="Select Morning or Evening" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Morning">Morning (9 AM - 1 PM)</SelectItem>
                            <SelectItem value="Evening">Evening (5 PM - 9 PM)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-[10px] font-black uppercase tracking-widest opacity-50">Medical Concern (Optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Briefly describe your concern..." 
                            className="min-h-[100px] rounded-2xl bg-gray-50 border-none p-6"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" className="w-full h-16 text-lg font-bold rounded-full shadow-xl bg-primary flex items-center justify-center gap-3">
                  <MessageCircle className="w-5 h-5" />
                  Request via WhatsApp
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
