import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Lightbulb, Users, Award } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
function AboutPage() {
    const values = [{
        icon: Target,
        title: 'Mission-driven',
        description: 'We believe every business deserves access to professional video content, regardless of budget or technical expertise.'
    }, {
        icon: Lightbulb,
        title: 'Innovation first',
        description: 'We stay at the cutting edge of AI technology to deliver the best possible results for our clients.'
    }, {
        icon: Users,
        title: 'Client success',
        description: 'Your success is our success. We measure our performance by the results you achieve with our videos.'
    }, {
        icon: Award,
        title: 'Quality obsessed',
        description: 'Every video goes through rigorous quality checks to ensure it meets our high standards and your expectations.'
    }];
    return <>
        <Helmet>
            <title>About Pathans AI Studio - Our Story & Mission</title>
            <meta name="description" content="Learn about Pathans AI Studio by Pathans Apple Info Tech. Our mission to democratize professional video production through AI technology." />
        </Helmet>

        <div className="min-h-screen bg-background">
            <Header />

            <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div initial={{
                        opacity: 0,
                        y: 20
                    }} animate={{
                        opacity: 1,
                        y: 0
                    }} transition={{
                        duration: 0.5
                    }} className="text-center mb-16">
                        <h1 className="mb-6">About Pathans AI Studio</h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                            We're on a mission to make professional video production accessible to every business through the power of AI.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                        <motion.div initial={{
                            opacity: 0,
                            x: -20
                        }} whileInView={{
                            opacity: 1,
                            x: 0
                        }} viewport={{
                            once: true
                        }} transition={{
                            duration: 0.5
                        }}>
                            <h2 className="text-3xl font-semibold mb-6">Our story</h2>
                            <div className="space-y-4 text-muted-foreground leading-relaxed">
                                <p>
                                    Pathans AI Studio was founded by Pathans Apple Info Tech with a simple observation: traditional video production was too expensive, too slow, and too complex for most businesses.
                                </p>
                                <p>
                                    We saw startups with amazing products struggle to explain their value. We watched small businesses lose customers to competitors with better video content. We knew there had to be a better way.
                                </p>
                                <p>
                                    By combining cutting-edge AI technology with creative expertise, we built a platform that delivers studio-quality videos in 24-48 hours at a fraction of traditional costs. Today, we've helped over 2,847 businesses tell their stories through video.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div initial={{
                            opacity: 0,
                            x: 20
                        }} whileInView={{
                            opacity: 1,
                            x: 0
                        }} viewport={{
                            once: true
                        }} transition={{
                            duration: 0.5
                        }}>
                            <h2 className="text-3xl font-semibold mb-6">Why we're different</h2>
                            <div className="space-y-4 text-muted-foreground leading-relaxed">
                                <p>
                                    Unlike traditional video agencies, we don't believe in week-long production timelines or five-figure invoices. Our AI-powered workflow cuts production time by 87% while maintaining professional quality.
                                </p>
                                <p>
                                    We're not just a tool or a template library. Every video is custom-crafted for your brand, with professional scripts, voiceovers, and editing. You get the personal touch of an agency with the speed and affordability of AI.
                                </p>
                                <p>
                                    Our team combines AI engineers, creative directors, and video production experts who are passionate about helping businesses grow through better content.
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    <div className="mb-20">
                        <h2 className="text-3xl font-semibold mb-12 text-center">Our values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {values.map((value, index) => <motion.div key={value.title} initial={{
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
                                        <value.icon className="h-6 w-6" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                                </div>
                            </motion.div>)}
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl p-8 border border-border/40">
                        <h2 className="text-2xl font-semibold mb-4 text-center">By the numbers</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary mb-2">1000+</div>
                                <div className="text-sm text-muted-foreground">Videos delivered</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary mb-2">87%</div>
                                <div className="text-sm text-muted-foreground">Faster than traditional</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary mb-2">24-48h</div>
                                <div className="text-sm text-muted-foreground">Average delivery time</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
                                <div className="text-sm text-muted-foreground">Client satisfaction</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    </>;
}
export default AboutPage;