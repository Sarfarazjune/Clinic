
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldPlus, Activity, Droplet, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

function TeamPage() {
  return (
    <>
      <Helmet>
        <title>Clinic Capabilities - Rajlakshi Allan Clinic</title>
        <meta name="description" content="Discover our expert nephrology care and advanced clinical capabilities at Rajlakshi Allan Clinic." />
      </Helmet>

      <Header />

      <main className="bg-background min-h-screen">
        {/* Page Header */}
        <section className="py-20 bg-muted border-b border-border">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
                Clinic Capabilities
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Rajlakshi Allan Clinic is dedicated to delivering exceptional medical outcomes through specialized care, modern infrastructure, and strategic diagnostic partnerships.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Capabilities Section */}
        <section className="py-24">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold text-secondary mb-6">Expert Nephrology Care</h2>
                <p className="text-foreground/80 leading-relaxed mb-6 text-lg">
                  Our core specialty lies in comprehensive nephrology care. We provide advanced diagnosis, treatment, and management of various kidney-related disorders.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    "Chronic Kidney Disease (CKD) Management",
                    "Diabetic Nephropathy Treatment",
                    "Hypertension-related Kidney Issues",
                    "Pre and Post Dialysis Consultation",
                    "Renal Diet and Nutrition Counseling"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/90 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-12">
                  <Link to="/contact">Book Appointment</Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl overflow-hidden shadow-xl border border-border"
              >
                <img 
                  src="https://horizons-cdn.hostinger.com/029acc8b-a6f6-40a3-9899-8d4a7554a1cc/98ad37faf67783276c4278687b51e512.jpg" 
                  alt="Professional Healthcare Services Banner"
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </div>

            {/* Infrastructure & Environment */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row-reverse">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-start-2"
              >
                <h2 className="text-3xl font-bold text-secondary mb-6">Modern Clinical Environment</h2>
                <p className="text-foreground/80 leading-relaxed mb-6 text-lg">
                  We have designed our clinic to provide a soothing, professional atmosphere that promotes healing and comfort for our patients.
                </p>
                <p className="text-foreground/80 leading-relaxed mb-8 text-lg">
                  From our welcoming reception to our well-equipped consultation rooms, every aspect of Rajlakshi Allan Clinic is structured to ensure a seamless healthcare experience.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-muted p-4 rounded-xl border border-border">
                    <Activity className="h-8 w-8 text-primary mb-3" />
                    <h4 className="font-bold text-secondary mb-1">Advanced Tech</h4>
                    <p className="text-sm text-muted-foreground">Modern diagnostic and monitoring equipment.</p>
                  </div>
                  <div className="bg-muted p-4 rounded-xl border border-border">
                    <ShieldPlus className="h-8 w-8 text-primary mb-3" />
                    <h4 className="font-bold text-secondary mb-1">Patient Safety</h4>
                    <p className="text-sm text-muted-foreground">Strict adherence to clinical hygiene protocols.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-start-1 rounded-2xl overflow-hidden shadow-xl border border-border"
              >
                <img 
                  src="https://horizons-cdn.hostinger.com/029acc8b-a6f6-40a3-9899-8d4a7554a1cc/3791beb9295320a31dcb7f2e35be0064.jpg" 
                  alt="Modern Clinic Waiting Area"
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default TeamPage;
