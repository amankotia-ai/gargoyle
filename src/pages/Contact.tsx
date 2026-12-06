import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-title', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });

      gsap.from('.contact-info', {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.3,
      });

      gsap.from('.contact-form', {
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.3,
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Book Free Consultation — Gargoyle HomeKit Specialists</title>
        <meta name="description" content="Book a free Apple HomeKit smart home consultation with Gargoyle. We assess your home, design a custom automation plan, and give you a transparent quote. Serving India." />
      </Helmet>
      {/* Hero Section (Light) */}
      <section className="bg-[#F1EEE6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto text-center page-title">
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6">
            Contact
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal uppercase tracking-normal leading-[0.95] text-[#2A2D30] mb-8">
            Get in<br />Touch
          </h1>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#2A2D30]/80 max-w-lg mx-auto">
            Ready to transform your home? Let's discuss your automation needs.
          </p>
        </div>
      </section>

      {/* Contact Form + Info (Dark) */}
      <section className="bg-[#000000] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* LEFT: Contact Info */}
            <div className="contact-info">
              <div>
                <DarkContactInfoItem label="Email" value="hello@gargoyle.in" />
                <DarkContactInfoItem label="Phone" value="+91 98765 43210" />
                <DarkContactInfoItem label="Location" value="India" />
              </div>

              <div className="mt-16">
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-8">
                  WHAT TO EXPECT
                </p>
                <div>
                  {[
                    'Response within 24 hours',
                    'Free consultation call',
                    'Custom solution proposal',
                    'Transparent pricing',
                  ].map((item, index) => (
                    <DarkListBullet key={index} text={item} />
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT: Contact Form */}
            <div className="contact-form">
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="group">
                  <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#F1EEE6]/[0.08] text-[#F1EEE6]/90 font-light text-[16px] placeholder-[#F1EEE6]/15 focus:outline-none focus:border-[#F1EEE6]/25 transition-all duration-500"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#F1EEE6]/[0.08] text-[#F1EEE6]/90 font-light text-[16px] placeholder-[#F1EEE6]/15 focus:outline-none focus:border-[#F1EEE6]/25 transition-all duration-500"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#F1EEE6]/[0.08] text-[#F1EEE6]/90 font-light text-[16px] placeholder-[#F1EEE6]/15 focus:outline-none focus:border-[#F1EEE6]/25 transition-all duration-500"
                  />
                </div>

                <div className="group">
                  <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your project..."
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#F1EEE6]/[0.08] text-[#F1EEE6]/90 font-light text-[16px] placeholder-[#F1EEE6]/15 focus:outline-none focus:border-[#F1EEE6]/25 transition-all duration-500 resize-none"
                  />
                </div>

                <div className="pt-10">
                  <button
                    type="submit"
                    className="bg-[#F1EEE6] text-[#2A2D30] hover:bg-white px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-300"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map/CTA Section (Light) */}
      <section className="bg-[#E6E1D6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-[1.1] text-[#2A2D30] mb-10">
            Let's Build Your<br />Smart Home
          </h2>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#2A2D30]/80 max-w-lg mx-auto mb-14">
            Whether you're starting fresh or upgrading an existing setup, our team is ready to help you create the perfect HomeKit ecosystem.
          </p>
          <Link
            to="/pricing"
            className="inline-block bg-[#2A2D30] text-[#F1EEE6] hover:bg-[#1a1c1e] hover:shadow-[0_4px_20px_-4px_rgba(42,45,48,0.35)] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-300"
          >
            View Pricing
          </Link>
        </div>
      </section>
    </div>
  );
}

function DarkContactInfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="group py-7 border-b border-[#F1EEE6]/[0.06] last:border-0">
      <div className="flex items-baseline gap-6">
        <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-[#F1EEE6]/65 w-20">
          {label}
        </p>
        <p className="text-[17px] text-[#F1EEE6]/80 font-light tracking-[0.01em]">
          {value}
        </p>
      </div>
    </div>
  );
}

function DarkListBullet({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-5 py-5 border-b border-[#F1EEE6]/[0.06] last:border-0 group">
      <div className="w-1.5 h-1.5 rounded-full bg-[#F1EEE6]/40 flex-shrink-0" />
      <span className="text-[#F1EEE6]/80 font-light tracking-wide text-[17px]">
        {text}
      </span>
    </div>
  );
}
