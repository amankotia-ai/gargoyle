import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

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
    <div className="min-h-screen pt-32 pb-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="page-title text-center mb-24">
          <h1 className="text-6xl md:text-7xl font-semibold text-white mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-neutral-400 font-light max-w-3xl mx-auto leading-relaxed">
            Ready to transform your home? Let's discuss your automation needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="contact-info space-y-8">
            <div>
              <h2 className="text-3xl font-semibold text-white mb-6">
                Let's Build Your Smart Home
              </h2>
              <p className="text-lg text-neutral-400 font-light leading-relaxed">
                Whether you're starting fresh or upgrading an existing setup, our team is ready to help you create the perfect HomeKit ecosystem.
              </p>
            </div>

            <div className="space-y-6">
              <ContactInfoItem
                icon={<Mail className="w-6 h-6" />}
                label="Email"
                value="hello@gargoyle.in"
                href="mailto:hello@gargoyle.in"
              />
              <ContactInfoItem
                icon={<Phone className="w-6 h-6" />}
                label="Phone"
                value="+91 98765 43210"
                href="tel:+919876543210"
              />
              <ContactInfoItem
                icon={<MapPin className="w-6 h-6" />}
                label="Location"
                value="India"
              />
            </div>

            <div className="pt-8">
              <h3 className="text-xl font-semibold text-white mb-4">What to Expect</h3>
              <ul className="space-y-3">
                {[
                  'Response within 24 hours',
                  'Free consultation call',
                  'Custom solution proposal',
                  'Transparent pricing',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-neutral-300">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <span className="font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="contact-form">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-neutral-400 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300 resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactInfoItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 p-6 bg-neutral-900 border border-neutral-800 rounded-2xl hover:border-neutral-700 transition-all duration-300">
      <div className="flex-shrink-0 text-white">{icon}</div>
      <div>
        <div className="text-sm text-neutral-500 mb-1">{label}</div>
        <div className="text-lg text-white font-light">{value}</div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return content;
}
