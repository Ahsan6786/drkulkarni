
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { DoctorProfile } from "@/components/sections/DoctorProfile";
import { ClinicInfo } from "@/components/sections/ClinicInfo";
import { AppointmentForm } from "@/components/sections/AppointmentForm";
import { Testimonials } from "@/components/sections/Testimonials";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Services />
        <DoctorProfile />
        <Testimonials />
        <ClinicInfo />
        <AppointmentForm />
      </main>
      <Footer />
    </>
  );
}
