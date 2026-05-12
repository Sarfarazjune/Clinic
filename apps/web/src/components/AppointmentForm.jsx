
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (value) => {
    setFormData(prev => ({ ...prev, service: value }));
  };

  const handleTimeChange = (value) => {
    setFormData(prev => ({ ...prev, preferredTime: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.preferredDate || !formData.preferredTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const existing = JSON.parse(localStorage.getItem('appointments') || '[]');
      const newAppointment = {
        ...formData,
        id: Date.now().toString(),
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('appointments', JSON.stringify([...existing, newAppointment]));

      const serviceText = formData.service
        ? formData.service.replace(/([A-Z])/g, ' $1').trim()
        : 'Not specified';
      const noteText = formData.message || 'No additional notes.';
      const whatsappMessage = `Hello Rajlakshi Allan Clinic,\n\nI would like to book an appointment.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${serviceText}\nPreferred Date: ${formData.preferredDate}\nPreferred Time: ${formData.preferredTime}\nNotes: ${noteText}`;
      const whatsappUrl = `https://wa.me/9181911324?text=${encodeURIComponent(whatsappMessage)}`;

      toast.success('Opening WhatsApp to complete your appointment request.');
      window.location.href = whatsappUrl;
    } catch (error) {
      toast.error('Failed to save appointment. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 border border-border rounded-xl shadow-sm">
      <div className="rounded-2xl border border-border bg-muted/70 p-4">
        <p className="text-sm font-medium text-secondary">Required fields are marked with <span className="text-destructive">*</span></p>
        <p className="text-sm text-muted-foreground mt-2">Once you send the request, our team will confirm your appointment time and service details.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium">Full Name <span className="text-destructive">*</span></Label>
          <Input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="bg-background border-border focus-visible:ring-primary"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium">Phone Number <span className="text-destructive">*</span></Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className="bg-background border-border focus-visible:ring-primary"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">Email Address <span className="text-destructive">*</span></Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="bg-background border-border focus-visible:ring-primary"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="service" className="text-sm font-medium">Service Required</Label>
          <Select value={formData.service} onValueChange={handleServiceChange}>
            <SelectTrigger className="bg-background border-border focus:ring-primary">
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="nephrology">Nephrology Consultation</SelectItem>
              <SelectItem value="general">General Consultation</SelectItem>
              <SelectItem value="diagnostics">Diagnostics (Neuberg Anand)</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredDate" className="text-sm font-medium">Preferred Date <span className="text-destructive">*</span></Label>
          <Input
            id="preferredDate"
            name="preferredDate"
            type="date"
            value={formData.preferredDate}
            onChange={handleChange}
            className="bg-background border-border focus-visible:ring-primary"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredTime" className="text-sm font-medium">Preferred Time <span className="text-destructive">*</span></Label>
          <Select value={formData.preferredTime} onValueChange={handleTimeChange} required>
            <SelectTrigger className="bg-background border-border focus:ring-primary">
              <SelectValue placeholder="Select time slot" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="morning">Morning (8:00 AM - 12:00 PM)</SelectItem>
              <SelectItem value="afternoon">Afternoon (12:00 PM - 4:00 PM)</SelectItem>
              <SelectItem value="evening">Evening (4:00 PM - 9:30 PM)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-sm font-medium">Additional Notes / Symptoms (Optional)</Label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="bg-background border-border focus-visible:ring-primary resize-none"
          placeholder="Share any symptoms or instructions for the visit"
        />
      </div>

      <div className="rounded-2xl border border-border bg-muted/70 p-4 text-sm text-muted-foreground">
        Our team usually responds within 12 hours to confirm your appointment slot and answer any questions.
      </div>

      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors h-12 text-base font-medium rounded-lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Processing Request...' : 'Book Appointment'}
      </Button>
    </form>
  );
}

export default AppointmentForm;
