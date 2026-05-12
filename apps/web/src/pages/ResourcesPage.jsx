
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FAQAccordion from '@/components/FAQAccordion';

function ResourcesPage() {
  const articles = [
    {
      title: "Understanding Routine Health Checkups",
      category: "Preventive Care",
      excerpt: "A comprehensive guide on why annual screenings are vital for early disease detection and maintaining optimal health metrics."
    },
    {
      title: "Managing Hypertension Daily",
      category: "Chronic Conditions",
      excerpt: "Evidence-based strategies, dietary adjustments, and medication adherence guidelines for controlling high blood pressure."
    },
    {
      title: "Pre-Diagnostic Preparation Guidelines",
      category: "Clinic Information",
      excerpt: "Standard protocols and fasting requirements before undertaking blood tests or clinical imaging procedures."
    }
  ];

  const faqs = [
    {
      question: "Do I need a prior appointment for a general consultation?",
      answer: "While walk-in patients are accepted based on availability, we strongly recommend booking a prior appointment to minimize waiting times and ensure the specialist is available."
    },
    {
      question: "How long does it take to receive diagnostic test reports?",
      answer: "Most routine blood and urine test reports are available within 12-24 hours. Specialized tests or cultures may take 48-72 hours. Our desk will inform you of the exact timeline during sample collection."
    },
    {
      question: "Should I fast before my blood test?",
      answer: "Fasting requirements depend on the specific test ordered by your physician. Typical fasting profiles like Lipid Profile or Fasting Blood Sugar require 10-12 hours of fasting (only water permitted). Please confirm with our lab technicians."
    },
    {
      question: "What documents should I bring to my first appointment?",
      answer: "Please bring a valid photo ID, any previous medical records, past diagnostic reports, and a list of current medications you are taking."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Patient Resources - Rajlakshi Allan Clinic</title>
        <meta name="description" content="Clinical guidelines, health information, and frequently asked questions for our patients." />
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
                Patient Resources
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Access essential clinical information, health guidelines, and answers to common inquiries to help you manage your healthcare journey effectively.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Articles Section */}
              <div className="lg:col-span-5">
                <h2 className="text-2xl font-bold text-primary mb-6 pb-4 border-b border-border">Clinical Guidelines</h2>
                <div className="space-y-6">
                  {articles.map((article, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="group block"
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        {article.category}
                      </div>
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-foreground/70 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* FAQs Section */}
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-bold text-primary mb-6 pb-4 border-b border-border">Frequently Asked Questions</h2>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-md shadow-sm p-6 md:p-8"
                >
                  <FAQAccordion faqs={faqs} />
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

export default ResourcesPage;
