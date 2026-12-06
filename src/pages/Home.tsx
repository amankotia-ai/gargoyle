import { Helmet } from 'react-helmet-async';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Shield, Zap, Headphones, Home as HomeIcon, Smartphone, Lock, Lightbulb, Thermometer, Video, ArrowRight, BookOpen } from 'lucide-react';

const journalPosts = [
  {
    slug: 'what-a-smart-home-costs-in-india',
    title: 'What does a smart home actually cost in India?',
    description:
      'An honest breakdown: the four parts of the price, what moves the number, and how to get a real figure for your home.',
    tag: 'Pricing',
  },
  {
    slug: 'apple-homekit-vs-alexa-google-home-privacy',
    title: 'Apple HomeKit vs Alexa and Google Home: which smart home stays private?',
    description:
      'How the three big platforms differ on privacy and reliability, and why we build only for Apple Home.',
    tag: 'Privacy',
  },
  {
    slug: 'smart-home-power-cuts-weak-wifi-india',
    title: 'Will my smart home survive a power cut or weak Wi-Fi?',
    description:
      'Smart homes in India face real infrastructure challenges. Here is how an Apple HomeKit home handles both.',
    tag: 'Reliability',
  },
];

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
      <Helmet>
        <title>Gargoyle — Apple HomeKit Automation in India</title>
        <meta name="description" content="Gargoyle builds Apple HomeKit smart homes in India. Consultation, design, installation, and lifelong support for lighting, climate, security, and more." />
      </Helmet>
      {/* ── Hero Section (Light - #F1EEE6) ── */}
      <section className="w-full bg-[#F1EEE6]">
        {/* Hero Content — offset for fixed nav */}
        <div className="flex flex-col items-center justify-start pt-44 md:pt-52 px-6 relative w-full">
          <div className="text-center max-w-5xl mx-auto mb-14 relative z-10 w-full flex flex-col items-center">
            <p className="stagger-fade text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/50 mb-8">
              Apple HomeKit Specialists
            </p>
            <h1 className="page-title font-display text-[4.5rem] md:text-[7rem] lg:text-[8.5rem] leading-[0.92] tracking-normal font-normal mb-8 text-[#2A2D30]">
              SMART HOMES
              <br />
              <span className="font-serif italic font-light pr-4 text-[4rem] md:text-[6rem] lg:text-[7.5rem]">for all.</span>
            </h1>
            <p className="text-[17px] text-[#2A2D30]/70 font-light max-w-md mx-auto leading-[1.7] tracking-wide stagger-fade mb-14">
              Providing cutting-edge home automation services that seamlessly integrate with Apple HomeKit.
            </p>
            <div className="stagger-fade flex items-center gap-5">
              <Link
                to="/contact"
                className="group bg-[#2A2D30] text-[#F1EEE6] px-8 py-4 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:bg-[#1a1c1e] hover:shadow-[0_4px_20px_-4px_rgba(42,45,48,0.35)] transition-all duration-500 inline-flex items-center gap-3"
              >
                Discover More
                <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
              <Link
                to="/pricing"
                className="text-[#2A2D30]/60 px-1 py-4 text-[11px] font-medium tracking-[0.15em] uppercase hover:text-[#2A2D30] transition-colors duration-500"
              >
                View Pricing
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ── Features Grid (Dark - #000000) ── */}
      <section className="w-full bg-[#000000] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-12">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/50 mb-6 block">
                Capabilities
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-normal text-white tracking-normal leading-none">
                SEAMLESS<br />INTEGRATION
              </h2>
            </div>
            <p className="text-[17px] text-[#A3A3A3] font-light max-w-sm tracking-wide leading-[1.7]">
              Control every aspect of your home through Apple HomeKit. Designed, installed, and supported in India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <DarkFeatureCard key={i} icon={f.icon} title={f.title} desc={f.desc} tags={f.tags} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Apple Ecosystem (Light - #E6E1D6) ── */}
      <section className="w-full bg-[#E6E1D6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 lg:gap-24 items-stretch">
            <div className="order-2 lg:order-1 relative min-h-[320px]">
              <img
                src="/images/smart-home-render.png"
                alt="A Gargoyle smart home fitted with Apple HomeKit automation"
                className="image-reveal w-full h-full rounded-3xl object-cover"
              />
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-center">
              <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/50 mb-8 block">
                The Apple Ecosystem
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] mb-8 leading-none tracking-normal">
                PRIVACY-FIRST<br />AUTOMATION
              </h2>
              <p className="text-[17px] text-[#2A2D30]/70 font-light leading-[1.7] mb-14 max-w-lg tracking-wide">
                HomeKit is Apple's framework for connected home automation. It provides end-to-end encryption, local processing, and seamless integration with all your devices.
              </p>
              <div className="space-y-0">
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
          <div className="mb-24 md:mb-32 text-center">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/50 mb-6 block">
              Our Protocol
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#F1EEE6] tracking-normal">
              THE PATH TO SMART LIVING
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-12 md:gap-6">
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
          <div className="text-center mb-20 md:mb-28">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/50 mb-6 block">
              The Gargoyle Difference
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal">
              WHY GARGOYLE
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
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

      {/* ── From the Journal (Alt Light - #E6E1D6) ── */}
      <section className="w-full bg-[#E6E1D6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/50 mb-6 block">
                The Gargoyle Journal
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] tracking-normal leading-none">
                HONEST<br />ANSWERS
              </h2>
            </div>
            <Link
              to="/blog"
              className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-[#2A2D30]/60 hover:text-[#2A2D30] transition-colors duration-300 md:pb-2"
            >
              All articles
              <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {journalPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group relative p-8 md:p-10 rounded-3xl border border-[#2A2D30]/[0.12] hover:border-[#2A2D30]/[0.22] bg-[#F1EEE6] transition-all duration-700 overflow-hidden flex flex-col"
              >
                {/* Subtle top accent on hover */}
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#2A2D30]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative z-10 flex flex-col h-full">
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/60 border border-[#2A2D30]/15 rounded-full px-3 py-1.5 self-start mb-8 group-hover:border-[#2A2D30]/30 group-hover:text-[#2A2D30]/80 transition-all duration-500">
                    {post.tag}
                  </span>

                  <h3 className="font-display text-xl md:text-2xl font-normal text-[#2A2D30] mb-4 tracking-normal leading-[1.1] flex-1 group-hover:text-[#2A2D30]/90 transition-colors duration-500">
                    {post.title}
                  </h3>

                  <p className="text-[13px] text-[#2A2D30]/70 font-light leading-[1.7] tracking-wide mb-8">
                    {post.description}
                  </p>

                  <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#2A2D30]/60 group-hover:text-[#2A2D30]/90 transition-colors duration-500">
                    <BookOpen strokeWidth={1.5} className="w-3.5 h-3.5" />
                    <span>Read the guide</span>
                    <ArrowRight strokeWidth={2} className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA (Dark - #000000) ── */}
      <section className="w-full bg-[#000000] py-32 md:py-48 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/50 mb-8 block">
            Get Started
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-normal mb-8 leading-[1.1] tracking-normal text-[#F1EEE6]">
            TRANSFORM<br />YOUR HOME
          </h2>
          <p className="text-[17px] text-[#F1EEE6]/70 font-light leading-[1.7] mb-14 tracking-wide max-w-xl mx-auto">
            Join the future of living with seamless automation. Schedule your private consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="group bg-[#F1EEE6] text-[#2A2D30] px-8 py-4 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:bg-white hover:shadow-[0_4px_20px_-4px_rgba(241,238,230,0.4)] transition-all duration-500 inline-flex items-center justify-center gap-3"
            >
              Contact Us
              <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            </Link>
            <Link
              to="/pricing"
              className="bg-transparent text-[#F1EEE6]/60 border border-[#F1EEE6]/10 px-8 py-4 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:border-[#F1EEE6]/30 hover:text-[#F1EEE6]/80 transition-all duration-500 inline-flex items-center justify-center"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="w-full bg-[#000000] border-t border-[#F1EEE6]/[0.06] px-6 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
            {/* Logo & tagline */}
            <div className="max-w-xs">
              <Link to="/" className="flex items-center gap-3 mb-5">
                <img
                  src="/logos/logo.svg"
                  alt="Gargoyle logo"
                  className="h-[20px] w-auto invert opacity-80"
                />
                <img
                  src="/logos/text.svg"
                  alt="Gargoyle"
                  className="h-[10px] w-auto invert opacity-60"
                />
              </Link>
              <p className="text-[14px] text-[#F1EEE6]/40 font-light leading-relaxed tracking-wide">
                Apple HomeKit specialists. Designed, installed, and supported in India.
              </p>
            </div>

            {/* Nav links */}
            <div className="flex gap-16">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/30 mb-5">
                  Navigate
                </p>
                <div className="space-y-3">
                  {[
                    { to: '/solutions', label: 'Solutions' },
                    { to: '/pricing', label: 'Pricing' },
                    { to: '/about', label: 'About' },
                    { to: '/contact', label: 'Contact' },
                  ].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="block text-[13px] text-[#F1EEE6]/50 font-light tracking-wide hover:text-[#F1EEE6]/80 transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/30 mb-5">
                  Connect
                </p>
                <div className="space-y-3">
                  <p className="text-[13px] text-[#F1EEE6]/50 font-light tracking-wide">hello@gargoyle.in</p>
                  <p className="text-[13px] text-[#F1EEE6]/50 font-light tracking-wide">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 pt-8 border-t border-[#F1EEE6]/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[12px] text-[#F1EEE6]/25 font-light tracking-wide">
              &copy; {new Date().getFullYear()} Gargoyle. All rights reserved.
            </p>
            <p className="text-[12px] text-[#F1EEE6]/25 font-light tracking-wide">
              Based in India
            </p>
          </div>
        </div>
      </footer>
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
    <div className="group relative p-8 md:p-10 rounded-3xl border border-[#F1EEE6]/[0.05] hover:border-[#F1EEE6]/[0.1] bg-[#0A0A0A] transition-all duration-700 overflow-hidden">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className="relative z-10">
        <div className="text-[#F1EEE6] mb-7 opacity-40 group-hover:opacity-90 transition-all duration-700">
          {icon}
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-normal mb-3 text-white tracking-normal">{title}</h3>
        <p className="text-[16px] text-[#737373] font-light leading-[1.7] tracking-wide mb-8">{desc}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="text-[10px] font-medium tracking-[0.1em] uppercase text-[#525252] border border-[#1a1a1a] rounded-full px-3 py-1.5 group-hover:border-[#333] group-hover:text-[#737373] transition-all duration-500"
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
    <div className="flex items-center gap-5 py-5 border-b border-[#2A2D30]/10 last:border-0 group">
      <div className="w-1 h-1 rounded-full bg-[#2A2D30]/30 flex-shrink-0 group-hover:bg-[#2A2D30]/60 transition-colors duration-500" />
      <span className="text-[#2A2D30]/65 font-light tracking-wide text-[15px] group-hover:text-[#2A2D30]/90 transition-colors duration-500">
        {text}
      </span>
    </div>
  );
}

/* ── Dark Process Item ── */
function DarkProcessItem({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="group border-t border-[#F1EEE6]/[0.08] pt-8 flex flex-col">
      <div className="font-display text-[3.5rem] text-[#F1EEE6] mb-8 opacity-15 group-hover:opacity-80 transition-opacity duration-700 leading-none">
        {num}
      </div>
      <h3 className="text-[12px] font-semibold text-[#F1EEE6]/90 mb-3 uppercase tracking-[0.25em]">{title}</h3>
      <p className="text-[#737373] font-light leading-[1.7] tracking-wide text-[16px]">{desc}</p>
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
    <div className="group relative p-10 md:p-12 rounded-3xl border border-[#2A2D30]/[0.06] hover:border-[#2A2D30]/[0.12] bg-[#E6E1D6]/40 text-center transition-all duration-700 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#2A2D30]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-8 text-[#2A2D30] opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:-translate-y-1">
          {icon}
        </div>
        <h3 className="font-display text-2xl md:text-3xl font-normal text-[#2A2D30] mb-4 tracking-normal">{title}</h3>
        <p className="text-[#2A2D30] font-light leading-[1.7] tracking-wide text-[16px] max-w-xs">{desc}</p>
      </div>
    </div>
  );
}
