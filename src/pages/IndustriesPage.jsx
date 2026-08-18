import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Rocket, Building2, Home, UtensilsCrossed, ShoppingCart, TrendingUp } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import IndustryCard from '@/components/IndustryCard.jsx';

function IndustriesPage() {
  const industries = [
    {
      icon: Rocket,
      title: 'Startups',
      description: 'Launch your product with compelling video content that captures investor attention and drives early adoption. We help startups tell their story and build momentum.',
      useCases: [
        'Pitch deck videos for investors',
        'Product demo videos',
        'Founder story videos',
        'Launch campaign content',
      ],
    },
    {
      icon: Building2,
      title: 'Small businesses',
      description: 'Compete with larger brands through professional video marketing. Affordable, high-quality videos that showcase your unique value and connect with local customers.',
      useCases: [
        'Service overview videos',
        'Customer testimonial compilations',
        'Behind-the-scenes content',
        'Local SEO video content',
      ],
    },
    {
      icon: Home,
      title: 'Real estate',
      description: 'Sell properties faster with immersive video tours and neighborhood highlights. Our AI creates stunning property showcases that attract serious buyers.',
      useCases: [
        'Virtual property tours',
        'Neighborhood highlight reels',
        'Agent introduction videos',
        'Development project previews',
      ],
    },
    {
      icon: UtensilsCrossed,
      title: 'Restaurants',
      description: 'Make mouths water with appetizing food videos and ambiance showcases. Drive reservations and takeout orders with content that highlights your culinary experience.',
      useCases: [
        'Menu item showcases',
        'Chef profile videos',
        'Special event promotions',
        'Delivery service ads',
      ],
    },
    {
      icon: ShoppingCart,
      title: 'E-commerce brands',
      description: 'Boost conversion rates with product videos that answer questions and build trust. From unboxing to lifestyle shots, we create content that sells.',
      useCases: [
        'Product demonstration videos',
        'Unboxing experiences',
        'User-generated content style',
        'Collection launch videos',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Marketing agencies',
      description: 'Scale your video production capabilities without hiring in-house teams. White-label AI video services that help you deliver more value to clients.',
      useCases: [
        'Client campaign videos',
        'Social media content packages',
        'Multi-client production',
        'Rapid turnaround projects',
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Industries We Serve - Pathans AI Studio</title>
        <meta name="description" content="AI video production for startups, small businesses, real estate, restaurants, e-commerce, and marketing agencies. Tailored solutions for every industry." />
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
              <h1 className="mb-6">Industries we serve</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                We understand the unique challenges and opportunities in each industry. Our AI video solutions are tailored to help you achieve your specific business goals.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {industries.map((industry, index) => (
                <motion.div
                  key={industry.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <IndustryCard {...industry} />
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
                <h2 className="mb-4">Your industry not listed?</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  We work with businesses across all sectors. Contact us to discuss how AI video production can help your specific industry.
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

export default IndustriesPage;