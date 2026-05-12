import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DoctorCard from '@/components/DoctorCard';
import doctors from '@/data/doctors';

function DoctorsPage() {
  return (
    <>
      <Helmet>
        <title>Doctors - Rajlakshi Allan Clinic</title>
        <meta name="description" content="Meet the specialists at Rajlakshi Allan Clinic. View featured doctors, specialties, qualifications, and book appointments." />
      </Helmet>

      <Header />

      <main className="bg-background min-h-screen">
        <section className="py-16 bg-muted border-b border-border">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-3">
                Our care team
              </p>
              <h1 className="text-4xl font-bold text-secondary mb-4">
                Meet the doctors
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                Discover our specialists across pulmonary care, dermatology, women’s health, and neuropsychiatry. Each profile includes experience, qualifications, and consultation focus.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container">
            <div className="rounded-[2rem] border border-border/70 bg-background shadow-sm p-6">
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {doctors.map((doctor) => (
                  <motion.div
                    key={doctor.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <DoctorCard doctor={doctor} variant="default" />
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 text-center">
                <p className="text-sm text-muted-foreground mb-4 max-w-2xl mx-auto">
                  Need a tailored consultation? Book an appointment and our reception team will connect you with the right specialist.
                </p>
                <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3">
                  <Link to="/contact">Book an Appointment</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default DoctorsPage;
