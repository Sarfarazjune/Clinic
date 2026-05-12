
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppointmentForm from '@/components/AppointmentForm';

function ContactPage() {
  return (
    <>
      <Helmet>
        <title>Contact & Appointments - Rajlakshi Allan Clinic</title>
        <meta name="description" content="Schedule an appointment, view clinic hours, and find directions to Rajlakshi Allan Clinic in Guwahati." />
      </Helmet>

      <Header />

      <main className="bg-background min-h-screen">
        <section className="py-20 bg-muted border-b border-border">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
                Contact & Scheduling
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Request a clinical consultation or laboratory appointment. Our administrative staff will ensure your request is processed promptly.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

              {/* Appointment Form */}
              <div className="lg:col-span-7 order-1 lg:order-none">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="rounded-3xl border border-border bg-background p-6 shadow-sm mb-8">
                    <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-3">Fast appointment booking</p>
                    <h2 className="text-3xl font-bold text-secondary mb-4">Request a visit in just a few simple steps</h2>
                    <p className="text-foreground/80 leading-relaxed mb-6">
                      Complete the form below and our team will confirm your appointment soon. Required fields are marked with an asterisk.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="rounded-2xl bg-muted p-4 border border-border">
                        <p className="text-sm font-semibold text-secondary mb-1">1. Share your details</p>
                        <p className="text-sm text-muted-foreground">Name, phone, email and appointment type.</p>
                      </div>
                      <div className="rounded-2xl bg-muted p-4 border border-border">
                        <p className="text-sm font-semibold text-secondary mb-1">2. Choose a date</p>
                        <p className="text-sm text-muted-foreground">Select the day and time that works best for you.</p>
                      </div>
                      <div className="rounded-2xl bg-muted p-4 border border-border">
                        <p className="text-sm font-semibold text-secondary mb-1">3. Get confirmed</p>
                        <p className="text-sm text-muted-foreground">Our staff will follow up to finalize your slot.</p>
                      </div>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-secondary mb-6 border-b border-border pb-4">Book an Appointment</h2>
                  <AppointmentForm />
                </motion.div>
              </div>

              {/* Contact Information */}
              <div className="lg:col-span-5 order-2 lg:order-none space-y-10">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-2xl font-bold text-secondary mb-6 border-b border-border pb-4">Clinic Information</h2>

                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-foreground mb-1 text-sm uppercase tracking-wider">Location</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          Rajlakshi Allan Clinic<br />
                          Ganeshguri, Guwahati<br />
                          Assam - 781005
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-foreground mb-1 text-sm uppercase tracking-wider">Telephone</h4>
                        <p className="text-muted-foreground">
                          <a href="tel:9181911324" className="hover:text-primary transition-colors font-medium text-foreground">9181911324</a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-[#25D366]/10 p-3 rounded-full border border-[#25D366]/20">
                        <MessageCircle className="h-5 w-5 text-[#25D366]" />
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-foreground mb-1 text-sm uppercase tracking-wider">WhatsApp</h4>
                        <p className="text-muted-foreground">
                          <a href="https://wa.me/9181911324" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors font-medium text-foreground">Message us on WhatsApp</a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-foreground mb-1 text-sm uppercase tracking-wider">Email</h4>
                        <p className="text-muted-foreground">
                          <a href="mailto:Rajlakshiallanclinic@gmail.com" className="hover:text-primary transition-colors">Rajlakshiallanclinic@gmail.com</a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div className="pt-1">
                        <h4 className="font-bold text-foreground mb-1 text-sm uppercase tracking-wider">Operating Hours</h4>
                        <p className="text-foreground font-medium">
                          8:00 AM to 9:30 PM
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">Open daily for consultations and diagnostics.</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="rounded-3xl border border-border bg-background p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-secondary mb-4">Need immediate assistance?</h3>
                  <p className="text-foreground/80 mb-5">Call or message our clinic for urgent scheduling help.</p>
                  <div className="space-y-3">
                    <a href="tel:9181911324" className="inline-flex w-full items-center justify-center rounded-full border border-primary/20 bg-primary/5 px-4 py-3 text-sm font-medium text-primary hover:bg-primary/10 transition">Call reception</a>
                    <a href="https://wa.me/9181911324" target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center rounded-full border border-[#25D366]/20 bg-[#25D366]/5 px-4 py-3 text-sm font-medium text-[#25D366] hover:bg-[#25D366]/10 transition">WhatsApp message</a>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="rounded-xl overflow-hidden border border-border shadow-sm h-64 bg-muted relative"
                >
                  <div className="absolute inset-0 flex items-center justify-center flex-col text-muted-foreground">
                    <MapPin className="h-8 w-8 mb-2 opacity-50" />
                    <span className="font-medium">Ganeshguri, Guwahati, Assam - 781005</span>
                  </div>
                </motion.div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ContactPage;
