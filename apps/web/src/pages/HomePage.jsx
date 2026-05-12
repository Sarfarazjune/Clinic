
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Stethoscope, Activity, ShieldPlus, ArrowRight, Clock, Phone, Droplet } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import DoctorCard from '@/components/DoctorCard';
import doctors from '@/data/doctors';

function HomePage() {
  const services = [
    {
      icon: Droplet,
      title: "Expert Nephrology Care",
      description: "Comprehensive diagnosis and management of kidney-related conditions with advanced treatment protocols.",
      benefits: ["Chronic kidney disease management", "Dialysis consultation", "Renal health monitoring"]
    },
    {
      icon: Activity,
      title: "Advanced Diagnostics",
      description: "Partnered with Neuberg Anand to provide state-of-the-art laboratory testing and precise medical reports.",
      benefits: ["Neuberg Anand partnership", "Fast turnaround time", "Comprehensive profiling"]
    },
    {
      icon: Stethoscope,
      title: "General Consultation",
      description: "Expert medical advice and primary care for varied health concerns, focusing on accurate diagnosis.",
      benefits: ["Comprehensive evaluation", "Evidence-based treatment", "Preventive care"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Rajlakshi Allan Clinic - Soothing soul, healing life...</title>
        <meta name="description" content="Expert Nephrology Care and comprehensive healthcare services in Guwahati. Partnered with Neuberg Anand for advanced diagnostics." />
      </Helmet>

      <Header />

      <main>
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] flex items-center bg-secondary overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://horizons-cdn.hostinger.com/029acc8b-a6f6-40a3-9899-8d4a7554a1cc/a8a098f809d530ff75ab334ee434204c.jpg" 
              alt="Rajlakshi Allan Clinic Interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40"></div>
          </div>

          <div className="container relative z-10 py-20">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <p className="font-tagline text-accent text-xl md:text-2xl italic mb-4 font-medium tracking-wide">
                Soothing soul, healing life...
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground leading-tight mb-6">
                Excellence in Clinical Care & Diagnostics
              </h1>
              <p className="text-lg md:text-xl text-secondary-foreground/90 leading-relaxed mb-8 font-light">
                Rajlakshi Allan Clinic provides comprehensive healthcare services, specializing in Nephrology and advanced diagnostics in partnership with Neuberg Anand.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10 bg-background/10 backdrop-blur-sm p-4 rounded-lg border border-secondary-foreground/10 inline-flex">
                <div className="flex items-center text-secondary-foreground">
                  <Clock className="w-5 h-5 mr-3 text-accent" />
                  <span className="font-medium">8:00 AM to 9:30 PM</span>
                </div>
                <div className="hidden sm:block w-px h-6 bg-secondary-foreground/20"></div>
                <div className="flex items-center text-secondary-foreground">
                  <Phone className="w-5 h-5 mr-3 text-accent" />
                  <span className="font-medium">9181911324</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg text-base px-8 h-14 rounded-full">
                  <Link to="/contact">Book Appointment</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 text-base px-8 h-14 rounded-full bg-transparent backdrop-blur-sm">
                  <Link to="/services">Explore Services</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* EXPERT NEPHROLOGY CARE */}
        <section className="py-24 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6">
                  <Droplet className="mr-2 h-4 w-4" /> Specialized Care
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">Expert Nephrology Care</h2>
                <p className="text-foreground/80 leading-relaxed mb-6 text-lg">
                  Our clinic is equipped to handle complex kidney-related conditions with a focus on early detection, comprehensive management, and improving patient quality of life.
                </p>
                <p className="text-foreground/80 leading-relaxed mb-8 text-lg">
                  We utilize evidence-based protocols to monitor renal health, manage chronic kidney disease, and provide expert consultation for dialysis and related treatments.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ShieldPlus className="h-4 w-4" />
                    </div>
                    <span className="text-foreground/90 font-medium">Comprehensive Renal Evaluation</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ShieldPlus className="h-4 w-4" />
                    </div>
                    <span className="text-foreground/90 font-medium">Chronic Kidney Disease Management</span>
                  </li>
                  <li className="flex items-start">
                    <div className="mr-3 mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ShieldPlus className="h-4 w-4" />
                    </div>
                    <span className="text-foreground/90 font-medium">Hypertension & Diabetic Nephropathy</span>
                  </li>
                </ul>
                <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-full px-8">
                  <Link to="/team">View Clinic Capabilities</Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted shadow-xl">
                   <img 
                    src="https://horizons-cdn.hostinger.com/029acc8b-a6f6-40a3-9899-8d4a7554a1cc/3791beb9295320a31dcb7f2e35be0064.jpg" 
                    alt="Modern Clinic Waiting Area"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-card p-6 shadow-xl border border-border rounded-xl hidden md:block max-w-xs">
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Activity className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-xl text-secondary">Neuberg Anand</p>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Laboratory Partner</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SERVICE OVERVIEW */}
        <section className="py-24 bg-muted">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold text-secondary mb-4">Clinical Services</h2>
                <p className="text-muted-foreground text-lg">
                  Comprehensive care tailored to your medical needs, supported by our partnership with Neuberg Anand for precise diagnostics.
                </p>
              </div>
              <Button variant="ghost" asChild className="hidden md:flex text-primary hover:text-primary/80 hover:bg-muted/50 px-0 font-medium h-12 rounded-full">
                <Link to="/services">
                  View all services <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ServiceCard {...service} />
                </motion.div>
              ))}
            </div>
            
            <Button variant="ghost" asChild className="md:hidden mt-8 w-full text-primary justify-center font-medium">
              <Link to="/services">
                View all services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* MEET OUR DOCTORS */}
        <section className="py-16 bg-muted">
          <div className="container">
            <div className="rounded-[2rem] border border-border/70 bg-background shadow-sm p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-2">Meet Our Doctors</p>
                  <h2 className="text-3xl font-bold text-secondary">Featured specialists</h2>
                </div>
                <Button asChild variant="ghost" className="h-12 rounded-full px-6 text-primary hover:bg-muted/50">
                  <Link to="/doctors">View All Doctors</Link>
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {doctors.slice(0, 3).map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} variant="preview" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-20 bg-primary">
          <div className="container text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-3xl font-bold mb-6 text-primary-foreground">Ready to schedule your visit?</h2>
              <p className="text-lg text-primary-foreground/90 mb-10 font-light">
                Contact our reception desk to book a consultation or diagnostic test. Our team is ready to assist you.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" asChild className="bg-background text-primary hover:bg-background/90 h-14 px-8 rounded-full shadow-lg">
                  <Link to="/contact">Book Appointment</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 h-14 px-8 rounded-full">
                  <a href="tel:9181911324">Call 9181911324</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default HomePage;
