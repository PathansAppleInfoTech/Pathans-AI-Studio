import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import VideoPlaceholder from '@/components/VideoPlaceholder.jsx';

function PortfolioPage() {
  // Portfolio demo videos with correct path structure
  // Video files: /public/videos/[project-name].mp4
  // Thumbnail files: /public/images/thumbnails/[project-name]-thumb.jpg
  const demoVideos = [
    {
      title: "Unique Exporters – Import & Export Business",
      description:
        "AI promotional video created for Unique Exporters helping entrepreneurs start import and export businesses in Zimbabwe, Zambia and other African markets.",
      video: "https://res.cloudinary.com/dnnymsu7u/video/upload/v1775207532/IMG_4353_wxsnes.mp4",
    },
    {
      title: "Green Energy – EV Charging Station",
      description:
        "AI generated promotional video for Green Energy showcasing EV charging infrastructure and sustainable mobility solutions.",
      video: "https://res.cloudinary.com/dnnymsu7u/video/upload/v1775207524/IMG_4414_lcqqd9.mp4",
    },
    {
      title: "Everlac – Paint Thinner",
      description:
        "Product advertisement video for Everlac AA paint thinner highlighting product quality, industrial use cases, and brand reliability.",
      video: "https://res.cloudinary.com/dnnymsu7u/video/upload/v1775207525/IMG_4678_x8lsmn.mp4",
    },
    {
      title: "Pathans AI Studio – Company Demo",
      description:
        "Official demo video of Pathans AI Studio showcasing our AI-powered video production capabilities, creative storytelling, and marketing solutions for businesses.",
      video: "https://res.cloudinary.com/dnnymsu7u/video/upload/v1775207528/IMG_3710_rqrpzd.mp4",
    }
  ];

  const caseStudies = [
    {
      client: "Unique Exporters",
      industry: "Import & Export Consulting",
      challenge:
        "Needed a powerful promotional video to explain how entrepreneurs can start import and export businesses in African countries like Zimbabwe and Zambia.",
      solution:
        "Created an AI-powered explainer and promotional video highlighting the business opportunity, step-by-step process, and benefits of international trade.",
      results:
        "Increased inquiries from potential entrepreneurs and improved brand visibility for export consulting services.",
    },
    {
      client: "Green Energy",
      industry: "EV Charging Infrastructure",
      challenge:
        "Required a modern promotional video to showcase EV charging stations and promote sustainable energy solutions.",
      solution:
        "Produced a futuristic AI promotional video demonstrating EV charging stations, electric vehicle ecosystem, and green energy benefits.",
      results:
        "Boosted investor interest and improved awareness of the EV charging network.",
    },
    {
      client: "Everlac",
      industry: "Industrial Paint Thinner Manufacturing",
      challenge:
        "Needed a product marketing video to showcase paint thinner quality and industrial applications.",
      solution:
        "Created a high-quality AI product video highlighting product usage, manufacturing quality, and brand positioning.",
      results:
        "Improved product presentation for distributors and increased marketing reach.",
    },
  ];

  const testimonials = [
    {
      // name: "Ahmed Khan",
      role: "Founder",
      company: "Unique Exporters",
      quote:
        "Pathans AI Studio created a fantastic promotional video for our export consulting business. The video clearly explains our services and has helped us attract more clients.",
    },
    {
      // name: "Daniel Mwamba",
      role: "Operations Manager",
      company: "Green Energy",
      quote:
        "The EV charging station promotional video created by Pathans AI Studio perfectly captured our vision for sustainable mobility. Highly professional work.",
    },
    {
      // name: "Arjun Mehta",
      role: "Sales Director",
      company: "Everlac",
      quote:
        "The product video produced by Pathans AI Studio helped us showcase our paint thinner products professionally to distributors and partners.",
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
              <h1 className="mb-6">Our work</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Explore our portfolio of AI-powered videos that have helped businesses grow, engage audiences, and drive real results.
              </p>
            </motion.div>

            <div className="mb-20">
              <h2 className="text-2xl font-semibold mb-8 text-center">Demo videos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {demoVideos.map((video, index) => (
                  <motion.div
                    key={video.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <VideoPlaceholder {...video} />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mb-20">
              <h2 className="text-2xl font-semibold mb-8 text-center">Case studies</h2>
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
              <h2 className="text-2xl font-semibold mb-8 text-center">Client testimonials</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => {
                  const initials = testimonial.name
                    ? testimonial.name.split(' ').map(n => n[0]).join('').toUpperCase()
                    : '?';

                  return (
                    <motion.div
                      key={testimonial.name || index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-muted rounded-xl p-6"
                    >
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