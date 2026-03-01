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
import { Calendar, User, Phone, Mail, Clock, MessageSquare, CheckCircle } from "lucide-react";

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
    console.log(values);
    toast({
      title: "Request Sent Successfully!",
      description: "Our team will contact you within 2 hours to confirm.",
    });
    form.reset();
  }

  return (
    <section id="appointment" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">Appointments</h2>
            <h3 className="text-4xl font-headline font-bold text-foreground sm:text-5xl mb-6">Book Your Consultation</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to take the first step towards better health? Fill out the form below for a swift confirmation.
            </p>
          </div>

          <div className="bg-secondary/20 rounded-[3rem] p-10 lg:p-16 shadow-inner border border-white/50 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4 space-y-8">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-primary/5">
                  <h4 className="font-bold text-xl mb-6 flex items-center gap-2">
                    <CheckCircle className="text-primary h-5 w-5" /> Why Online?
                  </h4>
                  <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-center gap-2">No waiting in queue</li>
                    <li className="flex items-center gap-2">Priority slot booking</li>
                    <li className="flex items-center gap-2">Direct call confirmation</li>
                    <li className="flex items-center gap-2">Emergency handling</li>
                  </ul>
                </div>
                <div className="bg-primary p-8 rounded-[2rem] text-white shadow-xl">
                  <h4 className="font-bold text-xl mb-2">Need Help?</h4>
                  <p className="text-primary-foreground/80 mb-6">Call our administration directly for urgent assistance.</p>
                  <Button variant="secondary" className="w-full rounded-full font-bold">+91 98765 43210</Button>
                </div>
              </div>

              <div className="lg:col-span-8 bg-white p-10 lg:p-12 rounded-[2.5rem] shadow-xl border border-primary/5">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Patient's Name" {...field} className="rounded-xl bg-muted/30 border-none focus:ring-2" />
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
                            <FormLabel className="font-bold">Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91" {...field} className="rounded-xl bg-muted/30 border-none focus:ring-2" />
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
                            <FormLabel className="font-bold">Email</FormLabel>
                            <FormControl>
                              <Input placeholder="email@example.com" {...field} className="rounded-xl bg-muted/30 border-none focus:ring-2" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="date"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-bold">Date</FormLabel>
                              <FormControl>
                                <Input type="date" {...field} className="rounded-xl bg-muted/30 border-none focus:ring-2" />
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
                              <FormLabel className="font-bold">Time</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="rounded-xl bg-muted/30 border-none focus:ring-2">
                                    <SelectValue placeholder="Slot" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="morning">Morning</SelectItem>
                                  <SelectItem value="evening">Evening</SelectItem>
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
                              <FormLabel className="font-bold">Message (Optional)</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Describe your concern briefly..." 
                                  className="min-h-[120px] rounded-xl bg-muted/30 border-none focus:ring-2"
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full py-8 text-xl font-black rounded-full shadow-xl hover:scale-105 transition-all bg-primary">
                      Book Slot Now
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