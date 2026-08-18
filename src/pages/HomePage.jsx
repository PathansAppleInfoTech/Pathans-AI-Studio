import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Zap, DollarSign, Sparkles, Clock, Award, ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';
import { useEffect, useRef } from "react";

function HomePage() {


  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => { });
    }
  }, []);
  
  const benefits = [{
    icon: Clock,
    title: 'Lightning-fast production',
    description: 'Get your professional AI video in 24-48 hours, not weeks. Our AI-powered workflow cuts production time by 87%.'
  }, {
    icon: DollarSign,
    title: 'Affordable pricing',
    description: 'Premium video content at a fraction of traditional costs. Starting at $89 per video with transparent, no-surprise pricing.'
  }, {
    icon: Sparkles,
    title: 'AI-powered creativity',
    description: 'Cutting-edge AI technology creates stunning visuals, smooth animations, and engaging narratives that captivate your audience.'
  }, {
    icon: Award,
    title: 'Professional results',
    description: 'Studio-quality output with custom scripts, professional voiceovers, and polished editing that matches your brand perfectly.'
  }];
  const featuredServices = [{
    icon: Zap,
    title: 'AI advertisement videos',
    description: 'High-converting ad videos optimized for social media platforms and digital campaigns.',
    benefits: ['Platform-optimized formats', 'A/B testing variations', 'Performance analytics']
  }, {
    icon: Sparkles,
    title: 'AI product videos',
    description: 'Showcase your products with stunning 3D renders, animations, and compelling demonstrations.',
    benefits: ['360° product views', 'Feature highlights', 'Lifestyle integration']
  }];
  return <>
    <Helmet>
      <title>Pathans AI Studio - Professional AI Video Production</title>
      <meta name="description" content="Transform your ideas into stunning AI-powered videos. Professional quality, affordable pricing, lightning-fast delivery. Get your video in 24-48 hours." />
    </Helmet>

    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            className="w-full h-full object-cover"
          >
            <source src="https://res.cloudinary.com/dnnymsu7u/video/upload/v1775474107/Alien_beings_human_202604061610_cr0o9c.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-background/60 via-background/40 to-background/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6
          }}>
            <h1 className="mb-6 neon-text">
              Transform ideas into stunning AI videos
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Professional AI-powered video production for startups, businesses, and brands. Get broadcast-quality videos in 24-48 hours at a fraction of traditional costs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]">
                <Link to="/contact">Get a quote</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 transition-all duration-200 active:scale-[0.98]">
                <Link to="/portfolio">View portfolio</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5
          }} className="text-center mb-16">
            <h2 className="mb-4">Why choose Pathans AI Studio</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge AI technology with creative expertise to deliver videos that drive results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {benefits.map((benefit, index) => <motion.div key={benefit.title} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <benefit.icon className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </motion.div>)}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5
          }} className="text-center mb-16">
            <h2 className="mb-4">Featured services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our most popular AI video production services designed to help your business grow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {featuredServices.map((service, index) => <motion.div key={service.title} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: index * 0.1
            }}>
              <ServiceCard {...service} />
            </motion.div>)}
          </div>

          <div className="text-center">
            <Button asChild size="lg" variant="outline" className="transition-all duration-200 active:scale-[0.98]">
              <Link to="/services" className="flex items-center gap-2">
                View all services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-12 text-center border border-primary/20">
            <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5
            }}>
              <h2 className="mb-4">Ready to create your AI video?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join 1000+ businesses that trust Pathans AI Studio for their video content. Get started today with a free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]">
                  <Link to="/contact">Start your AI video</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="transition-all duration-200 active:scale-[0.98]">
                  <Link to="/pricing">View pricing</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  </>;
}
export default HomePage;