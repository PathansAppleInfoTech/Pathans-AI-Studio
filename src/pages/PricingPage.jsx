import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import PricingCard from '@/components/PricingCard.jsx';

function PricingPage() {
  const pricingTiers = [
    {
      name: "Starter Ad",
      price: "999",
      currency: "₹",
      description: "Perfect for quick promotional clips and social media ads.",
      features: [
        "Up to 10 sec AI video",
        "AI generated visuals",
        "Basic AI voiceover",
        "1 revision",
        "1080p HD export",
        "Optimized for Instagram & Reels",
        "3 day delivery",
      ],
    },
    {
      name: "Pro Marketing Video",
      price: "2499",
      currency: "₹",
      description: "Most popular for business promotions and advertisements.",
      features: [
        "Up to 30 sec AI video",
        "Custom AI visuals",
        "Professional AI voiceover",
        "Background music included",
        "2 revision rounds",
        "1080p HD export",
        "All social media formats",
        "2 day delivery",
      ],
      isPopular: true,
    },
    {
      name: "Premium Brand Video",
      price: "4499",
      currency: "₹",
      description: "Best for professional promotional and product videos.",
      features: [
        "Up to 60 sec AI video",
        "Custom script writing",
        "Premium AI visuals",
        "Professional voiceover",
        "Background music",
        "3 revision rounds",
        "1080p / 4K export",
        "Subtitles included",
        "Priority delivery",
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Transparent Pricing - Pathans AI Studio</title>
        <meta name="description" content="Affordable AI video production pricing in India. AI promotional videos starting from ₹999. Perfect for businesses, ads, and social media marketing." />      </Helmet>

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
              <h1 className="mb-6">Affordable AI Video Ads for Every Business</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Launch high-quality AI promotional videos for your business starting from just ₹999.
                Perfect for social media ads, product promotions, and brand marketing.              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {pricingTiers.map((tier, index) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <PricingCard {...tier} />
                </motion.div>
              ))}
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border/40">
              <h2 className="text-2xl font-semibold mb-6 text-center">Frequently asked questions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-2">What's included in each plan?</h3>
                  <p className="text-sm text-muted-foreground">
                    All plans include AI-powered video production, script writing, voiceover, music, and platform-optimized exports. Higher tiers offer longer videos, more revisions, and faster delivery.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">How long does production take?</h3>
                  <p className="text-sm text-muted-foreground">
                    Standard delivery is 48 hours for Starter, 24 hours for Professional, and 12 hours for Enterprise. Rush delivery available for urgent projects.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Can I purchase multiple videos?</h3>
                  <p className="text-sm text-muted-foreground">
                    Yes. We offer volume discounts for bulk orders. Contact us for custom packages tailored to your content calendar.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">What if I need revisions?</h3>
                  <p className="text-sm text-muted-foreground">
                    Each plan includes revision rounds. Additional revisions can be purchased separately. Enterprise plan includes unlimited revisions.
                  </p>
                </div>
              </div>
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
                <h2 className="mb-4">Need a custom solution?</h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                  We offer custom packages for agencies, enterprises, and high-volume clients. Contact us to discuss your specific needs.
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

export default PricingPage;