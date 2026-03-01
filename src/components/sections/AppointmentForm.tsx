"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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
    toast({ title: "Connecting to WhatsApp..." });
    window.open(whatsappUrl, '_blank');
  }

  return (
    <section id="appointment" className="py-24 md:py-32 bg-gray-50/50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4 block">Booking</span>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6 tracking-tight">Request Your Priority Slot</h3>
            <p className="text-lg text-muted-foreground font-light max-w-lg mx-auto">
              Confirm your visit instantly through our WhatsApp concierge service.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-[3rem] p-8 md:p-16 shadow-2xl animate-fade-up delay-200">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Patient Name" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6 focus-visible:ring-1" />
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
                        <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+91" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6 focus-visible:ring-1" />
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
                        <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Preferred Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6 focus-visible:ring-1" />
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
                        <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Preferred Slot</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-14 rounded-2xl bg-gray-50 border-none px-6 focus:ring-1">
                              <SelectValue placeholder="Select Slot" />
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
                        <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Reason for Visit (Optional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Briefly describe your concern..." 
                            className="min-h-[120px] rounded-2xl bg-gray-50 border-none p-6 focus-visible:ring-1"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" className="w-full h-16 text-lg font-bold rounded-full shadow-2xl bg-primary hover:bg-primary/90 flex items-center justify-center gap-3 transition-transform hover:scale-[1.02]">
                  <MessageCircle className="w-6 h-6" />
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