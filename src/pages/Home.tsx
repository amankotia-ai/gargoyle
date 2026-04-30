import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Shield, Zap, Headphones, Home as HomeIcon, Smartphone, Lock, Lightbulb, Thermometer, Video, Apple } from 'lucide-react';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-title', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });

      gsap.from('.stagger-fade', {
        y: 30,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.1,
      });

      gsap.from('.image-reveal', {
        y: 40,
        opacity: 0,
        duration: 2,
        ease: 'power2.out',
        delay: 0.6,
      });

      gsap.from('.reveal-up', {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
        scrollTrigger: undefined,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const features = [
    {
      icon: <Lightbulb strokeWidth={1} className="w-7 h-7" />,
      title: 'Smart Lighting',
      desc: 'Adaptive lighting that responds to your schedule, mood, and natural daylight.',
      tags: ['Automated Scenes', 'Daylight Sync', 'Energy Saving'],
    },
    {
      icon: <Thermometer strokeWidth={1} className="w-7 h-7" />,
      title: 'Climate',
      desc: 'Intelligent temperature management optimized for local conditions.',
      tags: ['Zone Control', 'Auto Schedule', 'Efficiency'],
    },
    {
      icon: <Lock strokeWidth={1} className="w-7 h-7" />,
      title: 'Security',
      desc: 'Advanced locks, sensors, and real-time notifications.',
      tags: ['Smart Locks', 'Motion Alerts', 'Remote Access'],
    },
    {
      icon: <Video strokeWidth={1} className="w-7 h-7" />,
      title: 'Surveillance',
      desc: 'HomeKit Secure Video integration for privacy-first monitoring.',
      tags: ['Secure Video', 'Face Recognition', 'Cloud Clips'],
    },
    {
      icon: <Smartphone strokeWidth={1} className="w-7 h-7" />,
      title: 'Voice Control',
      desc: 'Control everything with Siri across all your Apple devices.',
      tags: ['Siri Native', 'Multi-Device', 'Hands-Free'],
    },
    {
      icon: <HomeIcon strokeWidth={1} className="w-7 h-7" />,
      title: 'Automation',
      desc: 'Comprehensive automation scenes that adapt to your lifestyle.',
      tags: ['Custom Scenes', 'Geo-Triggers', 'Time Rules'],
    },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen text-[#2A2D30] selection:bg-[#2A2D30] selection:text-[#F1EEE6] flex flex-col font-sans"
    >
      {/* ── Hero Section (Light - #F1EEE6) ── */}
      <section className="w-full bg-[#F1EEE6]">
        {/* Hero Content — offset for fixed nav */}
        <div className="flex flex-col items-center justify-start pt-40 md:pt-48 px-6 relative w-full">
          <div className="text-center max-w-5xl mx-auto mb-16 relative z-10 w-full flex flex-col items-center">
            <h1 className="page-title font-display text-[4.5rem] md:text-[7rem] lg:text-[8.5rem] leading-[0.95] tracking-normal font-normal mb-8 text-[#2A2D30]">
              SMART HOMES
              <br />
              <span className="font-serif italic font-light pr-4 text-[4rem] md:text-[6rem] lg:text-[7.5rem]">for all.</span>
            </h1>
            <p className="text-[17px] text-[#2A2D30]/80 font-light max-w-lg mx-auto leading-relaxed tracking-wide stagger-fade mb-12">
              Providing cutting-edge home automation services that seamlessly integrate with Apple HomeKit.
            </p>
            <Link
              to="/contact"
              className="stagger-fade bg-[#2A2D30] text-[#F1EEE6] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:bg-[#1a1c1e] hover:shadow-[0_4px_20px_-4px_rgba(42,45,48,0.35)] transition-all duration-500 inline-flex items-center gap-3"
            >
              Discover More
            </Link>
          </div>

          {/* Home Image Reveal */}
          <div className="w-full max-w-[90rem] mt-10 md:mt-16 image-reveal opacity-100 mx-auto pointer-events-none">
            <img
              src="/images/smart-home-render.png"
              alt="Modern smart home architecture"
              className="w-full h-auto object-cover object-top mix-blend-multiply opacity-95"
            />
          </div>
        </div>
      </section>

      {/* ── Features Grid (Dark - #000000) ── */}
      <section className="w-full bg-[#000000] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-6 block">
                Capabilities
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-normal text-white tracking-normal leading-none">
                SEAMLESS<br />INTEGRATION
              </h2>
            </div>
            <p className="text-[17px] text-[#A3A3A3] font-light max-w-sm tracking-wide leading-relaxed">
              Control every aspect of your home through Apple HomeKit. Designed, installed, and supported in India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <DarkFeatureCard key={i} icon={f.icon} title={f.title} desc={f.desc} tags={f.tags} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Apple Ecosystem (Light - #E6E1D6) ── */}
      <section className="w-full bg-[#E6E1D6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1 flex justify-center lg:justify-start relative">
              <Apple strokeWidth={0.5} className="w-72 h-72 lg:w-96 lg:h-96 text-[#2A2D30] opacity-[0.03] hover:opacity-[0.08] transition-opacity duration-1000" />
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-8 block">
                The Apple Ecosystem
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] mb-10 leading-none tracking-normal">
                PRIVACY-FIRST<br />AUTOMATION
              </h2>
              <p className="text-[17px] text-[#2A2D30]/80 font-light leading-relaxed mb-16 max-w-lg tracking-wide">
                HomeKit is Apple's framework for connected home automation. It provides end-to-end encryption, local processing, and seamless integration with all your devices.
              </p>
              <div className="space-y-6">
                <BenefitLine text="End-to-end encrypted for your privacy" />
                <BenefitLine text="Siri voice commands natively integrated" />
                <BenefitLine text="No third-party cloud dependencies" />
                <BenefitLine text="Learns your patterns automatically" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process Steps (Dark - #2A2D30) ── */}
      <section className="w-full bg-[#2A2D30] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-32 text-center">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-6 block">
              Our Protocol
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#F1EEE6] tracking-normal">
              THE PATH TO SMART LIVING
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-12 md:gap-8">
            <DarkProcessItem num="01" title="Consult" desc="Assessing needs, space, and unique possibilities." />
            <DarkProcessItem num="02" title="Design" desc="Creating a custom blueprint tailored to your lifestyle." />
            <DarkProcessItem num="03" title="Install" desc="Expert, meticulous placement of all devices." />
            <DarkProcessItem num="04" title="Empower" desc="Comprehensive training and ongoing support." />
          </div>
        </div>
      </section>

      {/* ── Why Gargoyle (Light - #F1EEE6) ── */}
      <section className="w-full bg-[#F1EEE6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-28">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6 block">
              The Gargoyle Difference
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal">
              WHY GARGOYLE
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard
              icon={<Shield strokeWidth={1} className="w-10 h-10" />}
              title="HomeKit Certified"
              desc="Using only Apple-certified devices for guaranteed compatibility."
            />
            <ValueCard
              icon={<Zap strokeWidth={1} className="w-10 h-10" />}
              title="Expert Craft"
              desc="Years of experience with complex electrical ecosystems."
            />
            <ValueCard
              icon={<Headphones strokeWidth={1} className="w-10 h-10" />}
              title="Lifelong Support"
              desc="Ongoing system updates, support, and expansion services."
            />
          </div>
        </div>
      </section>

      {/* ── Final CTA (Dark - #000000) ── */}
      <section className="w-full bg-[#000000] py-32 md:py-48 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-5xl md:text-7xl font-normal mb-10 leading-[1.1] tracking-normal text-[#F1EEE6]">
            TRANSFORM<br />YOUR HOME
          </h2>
          <p className="text-[17px] text-[#F1EEE6]/80 font-light leading-relaxed mb-16 tracking-wide max-w-xl mx-auto">
            Join the future of living with seamless automation. Schedule your private consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/contact"
              className="bg-[#F1EEE6] text-[#2A2D30] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:bg-white hover:shadow-[0_4px_20px_-4px_rgba(241,238,230,0.4)] transition-all duration-500"
            >
              Contact Us
            </Link>
            <Link
              to="/pricing"
              className="bg-transparent text-[#F1EEE6]/70 border border-[#F1EEE6]/15 px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:border-[#F1EEE6]/40 transition-all duration-500"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ── Dark Feature Card ── */
function DarkFeatureCard({
  icon,
  title,
  desc,
  tags,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  tags: string[];
}) {
  return (
    <div className="group relative p-8 md:p-10 rounded-3xl border border-[#F1EEE6]/[0.06] hover:border-[#F1EEE6]/[0.12] bg-[#171717] transition-all duration-700 overflow-hidden">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="relative z-10">
        <div className="text-[#F1EEE6] mb-8 opacity-60 group-hover:opacity-100 transition-opacity duration-700">
          {icon}
        </div>
        <h3 className="font-display text-3xl font-normal mb-4 text-white tracking-normal">{title}</h3>
        <p className="text-[15px] text-[#A3A3A3] font-light leading-relaxed tracking-wide mb-8">{desc}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-medium tracking-[0.1em] uppercase text-[#737373] border border-[#262626] rounded-full px-3 py-1.5 group-hover:border-[#404040] group-hover:text-[#A3A3A3] transition-all duration-500"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Benefit Line (Light) ── */
function BenefitLine({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-5 pb-5 border-b border-[#2A2D30]/20 last:border-0 group">
      <div className="w-[3px] h-[3px] rounded-full bg-[#2A2D30]/50 mt-3 flex-shrink-0 group-hover:bg-[#2A2D30]/80 transition-colors duration-500" />
      <span className="text-[#2A2D30]/80 font-light tracking-wide text-[17px] group-hover:text-[#2A2D30] transition-colors duration-500">
        {text}
      </span>
    </div>
  );
}

/* ── Dark Process Item ── */
function DarkProcessItem({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="group border-t border-[#F1EEE6]/[0.1] pt-8 flex flex-col">
      <div className="font-display text-[4rem] text-[#F1EEE6] mb-12 opacity-20 group-hover:opacity-100 transition-opacity duration-700 leading-none">
        {num}
      </div>
      <h3 className="text-[11px] font-semibold text-[#F1EEE6] mb-4 uppercase tracking-[0.3em]">{title}</h3>
      <p className="text-[#A3A3A3] font-light leading-relaxed tracking-wide text-[15px]">{desc}</p>
    </div>
  );
}

/* ── Value Card (Light) ── */
function ValueCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="group relative p-10 rounded-3xl border border-[#2A2D30]/[0.08] hover:border-[#2A2D30]/[0.15] bg-[#E6E1D6]/50 text-center transition-all duration-700 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#2A2D30]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-10 text-[#2A2D30] opacity-50 group-hover:opacity-100 transition-all duration-700 group-hover:-translate-y-2">
          {icon}
        </div>
        <h3 className="font-display text-3xl font-normal text-[#2A2D30] mb-5 tracking-normal">{title}</h3>
        <p className="text-[#2A2D30]/70 font-light leading-relaxed tracking-wide text-[15px] max-w-xs">{desc}</p>
      </div>
    </div>
  );
}
