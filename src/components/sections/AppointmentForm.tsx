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
  name: z.string().min(2, { message: "Required" }),
  phone: z.string().min(10, { message: "Valid phone required" }),
  date: z.string().min(1, { message: "Required" }),
  timeSlot: z.string().min(1, { message: "Required" }),
  message: z.string().optional(),
});

export function AppointmentForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "", date: "", timeSlot: "", message: "" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const phoneNumber = "919970309888";
    const text = `Appointment Request:
Name: ${values.name}
Phone: ${values.phone}
Date: ${values.date}
Slot: ${values.timeSlot}`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    toast({ title: "Opening WhatsApp..." });
    window.open(whatsappUrl, '_blank');
  }

  return (
    <section id="appointment" className="py-24 md:py-40 bg-gray-50/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Scheduling</span>
            <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Priority Booking</h3>
          </div>

          <div className="bg-white border border-gray-100 rounded-[3rem] p-8 md:p-16 shadow-2xl animate-fade-up">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Full Name</FormLabel>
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
                        <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Contact</FormLabel>
                        <FormControl>
                          <Input placeholder="+91" {...field} className="h-14 rounded-2xl bg-gray-50 border-none px-6" />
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
                        <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Preferred Date</FormLabel>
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
                      <FormItem>
                        <FormLabel className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Time Slot</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-14 rounded-2xl bg-gray-50 border-none px-6">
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
                </div>
                <Button type="submit" className="w-full h-16 text-lg font-bold rounded-full shadow-xl bg-primary hover:bg-primary/90 flex items-center justify-center gap-3 transition-transform hover:scale-[1.01]">
                  <MessageCircle className="w-6 h-6" />
                  Book via WhatsApp
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
