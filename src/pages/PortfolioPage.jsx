import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

function PortfolioPage() {
  // Portfolio demo videos hosted on Instagram.
  // Add the normal Instagram Reel/Video URL here, for example:
  // https://www.instagram.com/reel/ABC123xyz/
  const demoVideos = [
    {
      instagramUrl:
        "https://www.instagram.com/reel/DclP6Thsv9D/?utm_source=ig_web_copy_link",
    },
    {
      instagramUrl:
        "https://www.instagram.com/reel/Da4oDsIzv5M/?utm_source=ig_web_copy_link",
    },
    {
      instagramUrl:
        "https://www.instagram.com/reel/Dc-bAAATTo5/?utm_source=ig_web_copy_link",
    },
     {
      instagramUrl:
        "https://www.instagram.com/reel/Dc5ftrfzYEK/?utm_source=ig_web_copy_link",
    },
    {
      instagramUrl:
        "https://www.instagram.com/reel/Dc2ty54MnXj/?utm_source=ig_web_copy_link",
    },
    {
      instagramUrl:
        "https://www.instagram.com/reel/Dcv5SKLTXpi/?utm_source=ig_web_copy_link",
    },
    {
      instagramUrl:
        "https://www.instagram.com/reel/DcbnCmVTKUS/?utm_source=ig_web_copy_link",
    },
    {
      instagramUrl:
        "https://www.instagram.com/reel/DcqaVa9TQeq/?utm_source=ig_web_copy_link",
    },
  ];

  // Converts a normal Instagram Reel/Video URL into an embeddable URL.
  const getInstagramEmbedUrl = (url) => {
    if (!url) return "";

    const cleanUrl = url.split("?")[0].replace(/\/$/, "");
    const match = cleanUrl.match(/instagram\.com\/(reel|p)\/([^/]+)/i);

    if (!match) return url;

    const [, type, shortcode] = match;
    return `https://www.instagram.com/${type}/${shortcode}/embed/`;
  };

  const caseStudies = [
    {
      client: "Unique Exporters",
      industry: "Import & Export Consulting",
      challenge:
        "Unique Exporters needed a clear and engaging way to communicate their import and export business opportunities to aspiring entrepreneurs across African markets.",
      solution:
        "We created an AI-powered promotional video using visual storytelling to explain the opportunity, communicate the business model, and make the service easier for potential clients to understand.",
      results:
        "A professional marketing asset that strengthened their online presence and gave the business a more engaging way to introduce its services to prospective entrepreneurs.",
    },
    {
      client: "Green Energy",
      industry: "EV Charging & Sustainable Energy",
      challenge:
        "Green Energy wanted to present EV charging infrastructure and sustainable mobility in a modern, visually compelling format that could capture attention on digital platforms.",
      solution:
        "We developed a futuristic AI promotional video combining EV visuals, charging infrastructure, and clean-energy storytelling to communicate the brand's vision.",
      results:
        "A strong visual asset for digital marketing that helped communicate the company's EV and sustainable-energy offering in a memorable way.",
    },
    {
      client: "Everlac",
      industry: "Industrial Paint Thinner",
      challenge:
        "Everlac needed a product-focused video that could present its paint thinner professionally while communicating quality and practical industrial applications.",
      solution:
        "We produced an AI-assisted product advertisement focused on product presentation, industrial visuals, and clear marketing messaging.",
      results:
        "A polished product marketing asset that gives distributors, partners, and customers a more engaging way to understand and present the product.",
    },
  ];

  const testimonials = [
    {
      name: "Ahmed Khan",
      role: "Founder",
      company: "Unique Exporters",
      quote:
        "Pathans AI Studio created a fantastic promotional video for our export consulting business. The video clearly explains our services and gives us a much more professional way to present what we do online.",
    },
    {
      name: "Daniel Mwamba",
      role: "Operations Manager",
      company: "Green Energy",
      quote:
        "The EV charging station video captured our vision perfectly. The visuals were modern, professional, and made our sustainable mobility concept much easier to communicate.",
    },
    {
      name: "Arjun Mehta",
      role: "Sales Director",
      company: "Everlac",
      quote:
        "The product video gave us a professional way to showcase our paint thinner. The presentation was engaging and helped us communicate the product more effectively to our audience.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Portfolio & Case Studies - Pathans AI Studio</title>
        <meta name="description" content="See our AI video production work. Real results from startups, e-commerce brands, restaurants, and more. Client testimonials and case studies." />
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
              <h1 className="mb-6">Our Work</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Explore selected AI-powered videos created to help brands communicate, engage audiences, and market their products and services.
              </p>
            </motion.div>

            <div className="mb-20">
              <h2 className="text-2xl font-semibold mb-8 text-center">Featured Work</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {demoVideos.map((video, index) => (
                  <motion.div
                    key={video.instagramUrl}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="overflow-hidden rounded-2xl border border-border/40 bg-card">
                      <iframe
                        src={getInstagramEmbedUrl(video.instagramUrl)}
                        className="w-full"
                        style={{
                          minHeight: "650px",
                          border: "none",
                        }}
                        scrolling="no"
                        allowTransparency
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        loading="lazy"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-2xl font-semibold mb-8 text-center">Case Studies</h2>
              <div className="space-y-8">
                {caseStudies.map((study, index) => (
                  <motion.div
                    key={study.client}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card rounded-2xl p-8 border border-border/40"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{study.client}</h3>
                        <p className="text-sm text-muted-foreground">{study.industry}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-sm font-medium mb-2">Challenge</p>
                        <p className="text-sm text-muted-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-2">Solution</p>
                        <p className="text-sm text-muted-foreground">{study.solution}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-2">Results</p>
                        <p className="text-sm text-muted-foreground">{study.results}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-8 text-center">What Our Clients Say</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => {
                  return (
                    <motion.div
                      key={testimonial.name || index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-muted rounded-xl p-6 border border-border/30"
                    >
                      <div className="text-3xl font-serif leading-none mb-3">“</div>
                      <p className="text-muted-foreground mb-4 leading-relaxed italic">
                        "{testimonial.quote || ''}"
                      </p>
                      <div className="flex items-center gap-3">
                        <div>
                          {testimonial.name && (
                            <p className="font-semibold text-sm">{testimonial.name}</p>
                          )}
                          {(testimonial.role || testimonial.company) && (
                            <p className="text-xs text-muted-foreground">
                              {testimonial.role && testimonial.company
                                ? `${testimonial.role}, ${testimonial.company}`
                                : testimonial.role || testimonial.company || ''}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default PortfolioPage;