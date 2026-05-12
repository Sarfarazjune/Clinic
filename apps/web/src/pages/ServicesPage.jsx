
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Stethoscope, Activity, Heart, Microscope, ShieldPlus, Droplet } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

function ServicesPage() {
  const services = [
    {
      icon: Droplet,
      title: "Nephrology Care",
      description: "Expert diagnosis and management of kidney diseases, hypertension, and related metabolic disorders.",
      benefits: [
        "Chronic kidney disease management",
        "Renal function monitoring",
        "Dialysis consultation"
      ]
    },
    {
      icon: Microscope,
      title: "Diagnostic Services (Neuberg Anand)",
      description: "Partnered with Neuberg Anand to provide state-of-the-art laboratory testing ensuring precise and timely results.",
      benefits: [
        "Complete blood and urine profiling",
        "Biochemistry and immunology",
        "Quick turnaround reporting"
      ]
    },
    {
      icon: Stethoscope,
      title: "General Consultation",
      description: "Comprehensive primary care services focused on accurate diagnosis and personalized treatment plans.",
      benefits: [
        "Thorough medical history review",
        "Evidence-based treatment pathways",
        "Follow-up care management"
      ]
    },
    {
      icon: ShieldPlus,
      title: "Preventive Care",
      description: "Proactive health screening packages designed to identify risk factors early and maintain long-term wellness.",
      benefits: [
        "Age-specific health panels",
        "Metabolic screening",
        "Lifestyle modification guidance"
      ]
    },
    {
      icon: Heart,
      title: "Chronic Disease Management",
      description: "Structured care programs for managing long-term conditions like diabetes, hypertension, and thyroid disorders.",
      benefits: [
        "Regular monitoring protocols",
        "Medication management",
        "Dietary and nutritional support"
      ]
    },
    {
      icon: Activity,
      title: "Health Checkups",
      description: "Comprehensive health assessments for thorough physiological evaluation, supported by Neuberg Anand diagnostics.",
      benefits: [
        "Executive health screens",
        "Detailed health report analysis",
        "Specialist review"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Clinical Services - Rajlakshi Allan Clinic</title>
        <meta name="description" content="Explore our comprehensive clinical services including expert nephrology care and advanced diagnostics partnered with Neuberg Anand." />
      </Helmet>

      <Header />

      <main className="bg-background">
        <section className="py-20 bg-muted border-b border-border">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
                Clinical Services
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We offer a wide spectrum of healthcare services, integrating expert medical consultation with advanced diagnostic capabilities through our partnership with Neuberg Anand.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ServiceCard {...service} ctaText="Book Service" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary">
          <div className="container text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-3xl font-bold mb-6 text-secondary-foreground">Require specialized care?</h2>
              <p className="text-lg text-secondary-foreground/80 mb-8 font-light">
                Consult with our medical desk to schedule your nephrology consultation or diagnostic tests with Neuberg Anand.
              </p>
              <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-10 rounded-full shadow-lg">
                <Link to="/contact">Book Appointment</Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ServicesPage;
