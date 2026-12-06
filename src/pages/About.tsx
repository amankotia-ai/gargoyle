import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Award, Users, Target, Heart } from 'lucide-react';

export default function About() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.page-title',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', clearProps: 'all' }
      );

      gsap.fromTo(
        '.content-section',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power4.out',
          delay: 0.2,
          clearProps: 'all',
        }
      );

      gsap.fromTo(
        '.value-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.4,
          clearProps: 'all',
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <Helmet>
        <title>About Gargoyle — India's HomeKit Smart Home Specialists</title>
        <meta name="description" content="Gargoyle is India's HomeKit-exclusive smart home integrator. We design, install, and support Apple HomeKit systems with a focus on privacy, reliability, and craftsmanship." />
      </Helmet>
      {/* ── Hero Section (Light) ── */}
      <section className="bg-[#F1EEE6] pt-40 md:pt-48 pb-32 md:pb-48 px-6">
        <div className="max-w-7xl mx-auto text-center page-title">
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6">
            About Us
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal uppercase tracking-normal leading-[0.95] text-[#2A2D30] mb-8">
            About<br />Gargoyle
          </h1>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#2A2D30]/80 max-w-2xl mx-auto">
            Pioneering smart home automation in India with Apple HomeKit technology.
          </p>
        </div>
      </section>

      {/* ── Our Story (Dark) ── */}
      <section className="bg-black py-32 md:py-48 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="content-section mb-24">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-6 block">
              Our Story
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-none text-white mb-12">
              Built for the<br />Apple Home
            </h2>
            <div className="space-y-8 text-[17px] text-[#A3A3A3] font-light leading-relaxed tracking-wide max-w-3xl">
              <p>
                Gargoyle was founded with a singular vision: to bring the elegance and intelligence of Apple's ecosystem into every Indian home. We recognized that home automation should be intuitive, secure, and seamlessly integrated into your daily life.
              </p>
              <p>
                As Apple HomeKit specialists, we've dedicated ourselves to mastering the platform's capabilities and translating them into solutions that work perfectly in the Indian context. From voltage compatibility to climate considerations, we ensure every installation is optimized for local conditions.
              </p>
              <p>
                Today, we're proud to be India's leading provider of HomeKit-exclusive automation solutions, serving discerning homeowners who value privacy, reliability, and the Apple experience.
              </p>
            </div>
          </div>

          <div className="content-section">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-6 block">
              The Platform
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-none text-white mb-12">
              Why HomeKit<br />Exclusive
            </h2>
            <div className="space-y-8 text-[17px] text-[#A3A3A3] font-light leading-relaxed tracking-wide max-w-3xl">
              <p>
                Apple HomeKit isn't just another smart home platform--it's a commitment to privacy, security, and seamless integration. By focusing exclusively on HomeKit, we deliver unparalleled expertise and reliability.
              </p>
              <p>
                Every device we install works natively with Siri, the Home app, and your entire Apple ecosystem. No hubs, no complex apps, no compromises. Just elegant automation that works exactly as Apple intended.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Values (Light) ── */}
      <section className="bg-[#E6E1D6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-28 content-section">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6 block">
              What Guides Us
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-none text-[#2A2D30]">
              Our Values
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ValueCard
              icon={<Award strokeWidth={1} className="w-10 h-10" />}
              title="Excellence"
              description="We maintain the highest standards in every installation, ensuring each system performs flawlessly."
            />
            <ValueCard
              icon={<Users strokeWidth={1} className="w-10 h-10" />}
              title="Client-First"
              description="Your lifestyle and preferences guide every decision we make, from design to implementation."
            />
            <ValueCard
              icon={<Target strokeWidth={1} className="w-10 h-10" />}
              title="Precision"
              description="Meticulous attention to detail in planning, installation, and ongoing support."
            />
            <ValueCard
              icon={<Heart strokeWidth={1} className="w-10 h-10" />}
              title="Privacy"
              description="We share Apple's commitment to privacy, with end-to-end encryption and local processing."
            />
          </div>
        </div>
      </section>

      {/* ── Based in India CTA (Dark) ── */}
      <section className="bg-[#2A2D30] py-32 md:py-48 px-6">
        <div className="max-w-3xl mx-auto text-center content-section">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-6 block">
            Local Expertise
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-[1.1] text-[#F1EEE6] mb-10">
            Based<br />in India
          </h2>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#F1EEE6]/80 max-w-xl mx-auto">
            We understand the unique requirements of Indian homes--from electrical systems to climate control needs. Our team is locally based, providing rapid support and service across the country.
          </p>
        </div>
      </section>
    </div>
  );
}

function ValueCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="value-card group relative p-10 rounded-3xl border border-[#2A2D30]/[0.08] hover:border-[#2A2D30]/[0.15] bg-[#F1EEE6] text-center transition-all duration-700 overflow-hidden">
      <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#2A2D30]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-10 text-[#2A2D30] opacity-60 group-hover:opacity-100 transition-all duration-700 group-hover:-translate-y-2">
          {icon}
        </div>
        <h3 className="font-display text-3xl font-normal text-[#2A2D30] mb-5 tracking-normal">{title}</h3>
        <p className="text-[#2A2D30]/70 font-light leading-relaxed tracking-wide text-[15px] max-w-xs">{description}</p>
      </div>
    </div>
  );
}
