import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';

function ContactPage() {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'info@pathansapple.com',
      description: 'Send us an email anytime',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 790 7704 987',
      description: 'Mon-Fri from 10am to 6pm IST',
    },
    {
      icon: MapPin,
      title: 'Office',
      value: 'AMC 19/305, 1st Floor, Kalarikkal Jn, Kaichoondi, Alappuzha, Kerala 688013',
      description: 'Visit us by appointment',
    },
    {
      icon: Clock,
      title: 'Response time',
      value: 'Within 2 hours',
      description: 'During business hours',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - Get Your AI Video Quote</title>
        <meta name="description" content="Get in touch with Pathans AI Studio. Request a quote, ask questions, or discuss your video project. We respond within 2 hours during business hours." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h1 className="mb-6">Get in touch</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Ready to create your AI video? Fill out the form below and we'll get back to you within 2 hours during business hours.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-1"
              >
                <h2 className="text-2xl font-semibold mb-6">Contact information</h2>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={info.title} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="p-3 rounded-xl bg-primary/10 text-primary">
                          <info.icon className="h-5 w-5" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{info.title}</h3>
                        <p className="text-foreground mb-1">{info.value}</p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-6 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl border border-primary/20">
                  <h3 className="font-semibold mb-2">Quick response guarantee</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We understand your time is valuable. Our team responds to all inquiries within 2 hours during business hours (9am-6pm PST, Monday-Friday).
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:col-span-2"
              >
                <div className="bg-card rounded-2xl p-8 border border-border/40">
                  <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
                  <ContactForm />
                </div>
              </motion.div>

            </div>
          </div>
        </section >

        <Footer />
      </div >
    </>
  );
}

export default ContactPage;