
import React from 'react';
import TestimonialCard from './TestimonialCard';

function TestimonialSection() {
  const testimonials = [
    {
      quote: "Dr. Rajlakshi's expertise in managing my diabetic nephropathy has been life-changing. The personalized care and regular monitoring have significantly improved my kidney function.",
      name: "Priya Sharma",
      condition: "Diabetic Nephropathy Patient",
      location: "Guwahati"
    },
    {
      quote: "The comprehensive renal screening package helped detect my kidney issues early. The team's compassionate approach made the entire treatment process much easier to navigate.",
      name: "Arjun Bora",
      condition: "Chronic Kidney Disease",
      location: "Jorhat"
    },
    {
      quote: "I was referred here for advanced nephrology care, and I couldn't be more satisfied. The clinic's state-of-the-art diagnostics and expert guidance have been exceptional.",
      name: "Meena Devi",
      condition: "Hypertensive Nephropathy",
      location: "Dibrugarh"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What our patients say</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real experiences from patients who have received care at Rajlakshi Allan Clinic
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
