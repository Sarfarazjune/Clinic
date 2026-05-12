
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Microscope, Activity, Droplet, FileText, CheckCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

function DiagnosticsPage() {
  const diagnosticCategories = [
    {
      title: "Clinical Pathology",
      icon: Droplet,
      description: "Analysis of blood, urine, and bodily fluids for disease detection.",
      items: ["Complete Blood Count (CBC)", "Lipid Profile", "Liver Function Tests (LFT)", "Kidney Function Tests (KFT)"]
    },
    {
      title: "Biochemistry",
      icon: Microscope,
      description: "Chemical analysis to evaluate organ function and metabolic state.",
      items: ["Blood Glucose (Fasting/PP)", "Thyroid Profile (T3, T4, TSH)", "HbA1c", "Electrolytes Panel"]
    },
    {
      title: "Specialized Testing",
      icon: Activity,
      description: "Advanced diagnostic markers for specific medical conditions.",
      items: ["Immunology markers", "Hormone assays", "Vitamin deficiencies", "Infectious disease serology"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Diagnostics & Laboratory - Rajlakshi Allan Clinic</title>
        <meta name="description" content="Advanced diagnostic services and laboratory testing for accurate clinical assessment." />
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
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Diagnostic Services
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Equipped with modern technology, our laboratory provides precise, reliable, and swift test results to support accurate medical diagnosis and treatment planning.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1">
                <h2 className="text-2xl font-bold text-primary mb-4">Laboratory Testing</h2>
                <p className="text-muted-foreground mb-8">
                  We maintain strict quality control protocols across all our diagnostic processes, ensuring your test results meet the highest medical standards. Fast turnaround times aid prompt clinical action.
                </p>
                <div className="bg-card border border-border p-6 rounded-md shadow-sm">
                  <FileText className="h-8 w-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Report Collection</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Reports can be collected physically from the clinic desk or accessed via secure digital dispatch to your registered email.
                  </p>
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {diagnosticCategories.map((category, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-card border border-border p-6 rounded-md shadow-sm"
                    >
                      <div className="flex items-center space-x-3 mb-4">
                        <category.icon className="h-6 w-6 text-primary" />
                        <h3 className="text-lg font-bold text-foreground">{category.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-5 pb-4 border-b border-border">
                        {category.description}
                      </p>
                      <ul className="space-y-3">
                        {category.items.map((item, i) => (
                          <li key={i} className="flex items-start space-x-2 text-sm text-foreground/80">
                            <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted border-t border-border">
          <div className="container text-center">
            <h2 className="text-2xl font-bold text-primary mb-4">Schedule a Test</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Fasting may be required for certain blood tests. Contact us to schedule your diagnostic procedure and receive preparation instructions.
            </p>
            <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 rounded-sm">
              <Link to="/contact">Book Lab Appointment</Link>
            </Button>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default DiagnosticsPage;
