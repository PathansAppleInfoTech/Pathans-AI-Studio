import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Video, ShoppingBag, Share2, FileText, Megaphone } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';

function ServicesPage() {
  const services = [
    {
      icon: Megaphone,
      title: 'AI advertisement videos',
      description: 'Create high-converting ad videos optimized for Facebook, Instagram, TikTok, and YouTube. Our AI analyzes top-performing ads to craft compelling narratives that drive clicks and conversions.',
      benefits: [
        'Platform-specific optimization',
        'A/B testing variations included',
        'Performance analytics dashboard',
        'Retargeting campaign support',
      ],
    },
    {
      icon: ShoppingBag,
      title: 'AI product videos',
      description: 'Showcase your products with stunning 3D renders, smooth animations, and compelling demonstrations. Perfect for e-commerce, Amazon listings, and product launches.',
      benefits: [
        '360° product visualization',
        'Feature highlight animations',
        'Lifestyle context integration',
        'Multiple format exports',
      ],
    },
    {
      icon: Share2,
      title: 'AI social media videos',
      description: 'Engaging short-form content designed for maximum social media impact. Vertical, square, and horizontal formats optimized for each platform\'s algorithm.',
      benefits: [
        'Trending format templates',
        'Caption and subtitle generation',
        'Hashtag optimization',
        'Viral content strategies',
      ],
    },
    {
      icon: FileText,
      title: 'AI explainer videos',
      description: 'Simplify complex concepts with clear, engaging explainer videos. Perfect for SaaS products, educational content, and onboarding flows.',
      benefits: [
        'Script writing included',
        'Professional voiceover',
        'Custom illustrations',
        'Brand guideline compliance',
      ],
    },
    {
      icon: Video,
      title: 'AI promotional content',
      description: 'Launch campaigns, announce events, or promote special offers with eye-catching promotional videos that capture attention and drive action.',
      benefits: [
        'Event countdown timers',
        'Limited-time offer emphasis',
        'Multi-channel distribution',
        'Call-to-action optimization',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>AI Video Production Services - Pathans AI Studio</title>
        <meta name="description" content="Explore our AI-powered video production services: advertisements, product videos, social media content, explainers, and promotional videos. Professional quality, fast delivery." />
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
              <h1 className="mb-6">Our AI video services</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                From advertisements to explainers, we create AI-powered videos that help your business stand out. Each service includes custom scripts, professional voiceovers, and unlimited revisions.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {services.slice(0, 2).map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ServiceCard {...service} />
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.slice(2).map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ServiceCard {...service} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-12 text-center border border-primary/20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="mb-4">Not sure which service you need?</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Our team will help you choose the perfect video format for your goals. Schedule a free consultation to discuss your project.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default ServicesPage;