/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Zap,
  Users,
  Target,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Timer,
  Flame,
  Dumbbell,
  ChevronRight,
  Instagram,
  Facebook,
  MapPin,
  Loader2
} from 'lucide-react';
import transformation1 from './assets/images/transformation1.jpeg';
import transformation2 from './assets/images/transformation2.jpeg';
import transformation3 from './assets/images/transformation3.jpeg';
import logoFinal from './assets/images/logo final.png';
import landingPageImage from './assets/images/LANDING PAGE IMAGE (1).png';

export default function App() {
  const [spotsLeft, setSpotsLeft] = useState(20);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', weight: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
      const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

      const text = `🎉 New Lead: 5-Week Transformation\n\n👤 Name: ${formData.name}\n📱 Phone: ${formData.phone}\n⚖️ Weight: ${formData.weight} kg`;

      if (botToken && chatId) {
        const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chat_id: chatId,
            text: text,
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to send message to Telegram');
        }
      } else {
        console.warn('Telegram bot credentials are not configured. Data not sent to Telegram.');
        console.log('Form submission preview:', text);
      }

      // Track the Meta Pixel 'CompleteRegistration' event on successful form submission
      if (typeof window !== 'undefined' && (window as any).fbq) {
        (window as any).fbq('track', 'CompleteRegistration');
      }

      setIsFormSubmitted(true);
      setFormData({ name: '', phone: '', weight: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="snap-container selection:bg-brand-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-brand-navy/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logoFinal}
              alt="ReneYou Logo"
              className="h-12 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-center gap-4">
            {/* Spots counter removed from here */}
          </div>
        </div>
      </nav>

      {/* Slide 1: Hero & Form */}
      <section id="application-form" className="snap-slide relative overflow-hidden pt-24 pb-16">
        <div className="absolute inset-0 bg-grid opacity-20 -z-10" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-primary/10 blur-[120px] rounded-full -z-10" />

        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="mb-10 w-full"
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.9] tracking-tighter uppercase text-glow">
              5 WEEKS <br />
              <span className="text-brand-primary italic">WEIGHT LOSS</span> <br />
              PROGRAM
            </h1>
          </motion.div>

          <div className="relative w-full py-16 px-4 md:px-8 rounded-[40px] overflow-hidden border border-white/10 shadow-2xl flex flex-col items-center">
            {/* Banner Background Image */}
            <div className="absolute inset-0 z-0">
              <img 
                src={landingPageImage} 
                alt="Transformation Banner" 
                className="w-full h-full object-cover object-[center_top]"
              />
              <div className="absolute inset-0 bg-brand-navy/80 backdrop-blur-[3px]" />
            </div>

            <div className="relative z-10 w-full flex flex-col items-center">
              <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
                You're one click away from transforming your life! Our intensive 5-week program at ReneYou Fitness Den is designed for a total life reset.
              </p>

              <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 w-fit mx-auto mb-10">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <img
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`}
                      className="w-7 h-7 rounded-full border-2 border-brand-dark"
                      alt="User"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-white/90">
                  Join <span className="text-brand-primary font-bold">150+</span> successful clients
                </span>
              </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-md"
          >
            <div className="p-6 lg:p-8 bg-brand-dark/50 backdrop-blur-xl rounded-[32px] border border-white/10 shadow-2xl">
              <AnimatePresence mode="wait">
                {!isFormSubmitted ? (
                  <motion.div
                    key="form-hero"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex items-center gap-2 mb-4 px-3 py-1.5 rounded-lg bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-[10px] font-bold uppercase tracking-widest w-fit mx-auto">
                      <Timer className="w-3 h-3 animate-pulse" />
                      Only accepting {spotsLeft} clients for this offer
                    </div>
                    <h3 className="text-xl font-display font-bold mb-5">Apply for your spot</h3>
                    <form onSubmit={handleSubmit} className="space-y-4 text-left">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData(m => ({ ...m, name: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-primary transition-colors text-sm"
                          placeholder="enter your full name"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Phone Number</label>
                        <input
                          required
                          type="tel"
                          pattern="[6-9][0-9]{9}"
                          title="Please enter a valid 10-digit Indian phone number starting with 6, 7, 8, or 9"
                          maxLength={10}
                          value={formData.phone}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                            setFormData(m => ({ ...m, phone: value }));
                          }}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-primary transition-colors text-sm"
                          placeholder="enter your 10-digit phone number"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Current Weight (kg)</label>
                        <input
                          required
                          type="number"
                          value={formData.weight}
                          onChange={(e) => setFormData(m => ({ ...m, weight: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-brand-primary transition-colors text-sm"
                          placeholder="enter your current weight"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 bg-brand-primary text-white rounded-xl font-bold text-sm hover:bg-blue-700 active:scale-[0.98] disabled:opacity-75 transition-all uppercase tracking-widest mt-2 flex items-center justify-center gap-2"
                      >
                        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                        {isSubmitting ? 'Sending...' : 'Start My Transformation'}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-hero"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 flex flex-col items-center text-center"
                  >
                    <div className="w-14 h-14 bg-brand-primary rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="text-white w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-display font-bold mb-3">Application Received!</h3>
                    <p className="text-white/60 text-xs mb-6">
                      Our head coach will contact you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsFormSubmitted(false)}
                      className="text-brand-primary text-xs font-bold hover:underline"
                    >
                      Apply for another spot
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 2: Results (Pure Visual Proof) */}
      <section className="snap-slide bg-brand-navy/30">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.3em] mb-4">Real Results</h2>
            <h3 className="text-4xl font-display font-bold tracking-tight mb-4">Proof is in the progress.</h3>
            <p className="text-white/40 text-sm uppercase tracking-widest italic">And these are just a few of our 150+ success stories</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { src: transformation1, alt: "Client Transformation 1" },
              { src: transformation2, alt: "Client Transformation 2" },
              { src: transformation3, alt: "Client Transformation 3" }
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-brand-navy/50"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 3: Trust & Location */}
      <section className="snap-slide relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-brand-primary uppercase tracking-[0.3em]">Social Proof</h2>
                <h3 className="text-4xl font-display font-bold tracking-tight">Trusted by the community.</h3>
              </div>

              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-2 shadow-lg flex-shrink-0">
                  <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="w-full h-auto" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map(i => <Flame key={i} className="w-4 h-4 text-orange-500 fill-current" />)}
                  </div>
                  <p className="text-sm font-bold">4.9/5 Google Rating</p>
                  <p className="text-xs text-white/40">Based on 280+ verified client reviews</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { name: "Arun Kumar", text: "Best gym in Chennai! The 5-week program changed my life. The trainers are very supportive and the atmosphere is electric.", date: "2 weeks ago" },
                  { name: "Priya S.", text: "Lost 3kg in a month! Highly professional coaches and personalized diet plans. Highly recommend ReneYou!", date: "1 month ago" },
                  { name: "Suresh Raina", text: "The intensive program is exactly what I needed. Great equipment and very clean facility. 5 stars!", date: "3 days ago" }
                ].map((review, i) => (
                  <div key={i} className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-brand-primary/20 flex items-center justify-center text-[10px] font-bold text-brand-primary">
                        {review.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white/90">{review.name}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map(star => <Flame key={star} className="w-2.5 h-2.5 text-orange-500 fill-current" />)}
                          </div>
                          <span className="text-[10px] text-white/30">{review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed italic">"{review.text}"</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-10 bg-brand-navy rounded-[40px] border border-white/10 shadow-2xl space-y-8">
              <div className="flex items-center gap-3">
                <img
                  src={logoFinal}
                  alt="ReneYou Logo"
                  className="h-16 w-auto"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-1">Location</h5>
                    <p className="text-sm text-white/80 leading-relaxed">
                      26&2 OMR Service Rd, Nehru Nagar, Kandhanchavadi, Perungudi, Chennai, India 600096
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-1">Follow Us</h5>
                    <div className="flex gap-4">
                      <a 
                        href="https://www.instagram.com/reneyou_fitness_den/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-sm hover:text-brand-primary transition-colors"
                      >
                        Instagram
                      </a>
                      <a 
                        href="https://www.facebook.com/profile.php?id=61569853627438" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-sm hover:text-brand-primary transition-colors"
                      >
                        Facebook
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full py-4 bg-brand-primary text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
              >
                Back to Application <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-center text-white/20 uppercase tracking-[0.2em]">
                © {new Date().getFullYear()} ReneYou Fitness Den
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
