import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

function ContactForm() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceTypes = [
    'AI advertisement videos',
    'AI product videos',
    'AI social media videos',
    'AI explainer videos',
    'AI promotional content',
    'Custom project',
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.serviceType) newErrors.serviceType = 'Please select a service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceTypeChange = (value) => {
    setFormData(prev => ({ ...prev, serviceType: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);

    try {

      const response = await fetch("https://formsubmit.co/ajax/info@appleinfotech.org", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          _subject: "New Lead from Pathans AI Studio Website",
          _template: "table",
          _captcha: "false",
          _autoresponse: "Thank you for contacting Pathans AI Studio. Our team will get back to you shortly."
        })
      });

      if (response.ok) {

        toast.success("Thank you! Your message has been sent.");

        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          serviceType: '',
          message: '',
        });

      } else {
        toast.error("Failed to send message.");
      }

    } catch (error) {
      toast.error("Something went wrong.");
    }

    setIsSubmitting(false);
  };

  return (

    <form onSubmit={handleSubmit} className="space-y-6">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <Label>Name *</Label>
          <Input name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label>Email *</Label>
          <Input name="email" type="email" value={formData.email} onChange={handleChange} />
          {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
        </div>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="space-y-2">
          <Label>Phone *</Label>
          <Input name="phone" value={formData.phone} onChange={handleChange} />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <Label>Company</Label>
          <Input name="company" value={formData.company} onChange={handleChange} />
        </div>

      </div>

      <div className="space-y-2">

        <Label>Service type *</Label>

        <Select value={formData.serviceType} onValueChange={handleServiceTypeChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>

          <SelectContent>
            {serviceTypes.map(service => (
              <SelectItem key={service} value={service}>{service}</SelectItem>
            ))}
          </SelectContent>
        </Select>

      </div>

      <div className="space-y-2">

        <Label>Message *</Label>

        <Textarea
          name="message"
          rows={6}
          value={formData.message}
          onChange={handleChange}
        />

      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">

        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Send message"
        )}

      </Button>

    </form>

  );
}

export default ContactForm;