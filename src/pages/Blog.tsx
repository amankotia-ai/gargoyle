import { Helmet } from 'react-helmet-async';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, BookOpen } from 'lucide-react';

const posts = [
  {
    slug: 'what-a-smart-home-costs-in-india',
    title: 'What does a smart home actually cost in India?',
    description:
      'An honest breakdown of what an Apple HomeKit smart home costs in India: the four parts of the price, what moves the number, and how to get a real figure for your home.',
    tag: 'Pricing',
    readingTime: '5 min read',
  },
  {
    slug: 'apple-homekit-vs-alexa-google-home-privacy',
    title: 'Apple HomeKit vs Alexa and Google Home: which smart home stays private?',
    description:
      'How Apple HomeKit, Amazon Alexa, and Google Home differ on privacy, reliability, and how your home is actually controlled. Why we build only for Apple Home.',
    tag: 'Privacy',
    readingTime: '2 min read',
  },
  {
    slug: 'smart-home-new-build-vs-retrofit',
    title: 'Build it in, or retrofit later? The smart-home timing question.',
    description:
      'Whether you are constructing a home or upgrading one you already love, here is how timing changes what is possible, what it costs, and the smartest way to phase an Apple HomeKit smart home.',
    tag: 'Planning',
    readingTime: '5 min read',
  },
  {
    slug: 'smart-home-power-cuts-weak-wifi-india',
    title: 'Will my smart home survive a power cut or weak Wi-Fi?',
    description:
      'Smart homes in India face power cuts and patchy Wi-Fi, especially in North Bengal. Here is how an Apple HomeKit home handles both, and why reliability was designed in, not bolted on.',
    tag: 'Reliability',
    readingTime: '4 min read',
  },
  {
    slug: 'homekit-smart-home-installation-india',
    title: 'HomeKit smart home installation in India: what to know before you automate.',
    description:
      'Before a HomeKit system can run your home, it has to be wired into it correctly. This guide covers what professional installation in India actually involves: the three phases of a proper install, which ecosystem decisions to make before devices are ordered, how Thread changes what modern installations look like, and what separates a specialist from a generalist who will be hard to reach six months later.',
    tag: 'Installation',
    readingTime: '6 min read',
  },
  {
    slug: 'what-happens-in-a-smart-home-consultation',
    title: 'What happens in a smart home consultation, and what it actually costs',
    description:
      'A plain account of a Gargoyle consultation visit: what our founder assesses in your home, what you learn about your own wiring and Wi-Fi, and why the visit, including in Siliguri, is always free.',
    tag: 'Consultation',
    readingTime: '4 min read',
  },
];

export default function Blog() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-title', {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        ease: 'power4.out',
      });

      gsap.from('.blog-stagger', {
        y: 30,
        autoAlpha: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.from('.blog-card', {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.3,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen text-[#2A2D30] selection:bg-[#2A2D30] selection:text-[#F1EEE6] flex flex-col font-sans"
    >
      <Helmet>
        <title>Smart Home Journal — Gargoyle HomeKit India</title>
        <meta name="description" content="Honest guides on Apple HomeKit: pricing, privacy, installation, and what a smart home actually costs in India. Written by the Gargoyle team." />
      </Helmet>
      {/* ── Hero (Light - #F1EEE6) ── */}
      <section className="w-full bg-[#F1EEE6] pt-44 md:pt-52 pb-24 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="blog-stagger text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/50 mb-8">
            The Gargoyle Journal
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
            <h1 className="blog-title font-display text-[4rem] md:text-[6.5rem] lg:text-[8rem] leading-[0.92] tracking-normal font-normal text-[#2A2D30]">
              HONEST<br />
              <span className="font-serif italic font-light pr-3 text-[3.5rem] md:text-[5.5rem] lg:text-[7rem]">answers.</span>
            </h1>
            <p className="blog-stagger text-[17px] text-[#2A2D30]/60 font-light max-w-sm leading-[1.7] tracking-wide md:pb-3">
              The questions we hear most often from homeowners considering smart automation.
              We answer them plainly.
            </p>
          </div>
        </div>
      </section>

      {/* ── Posts Grid (Dark - #000000) ── */}
      <section className="w-full bg-[#000000] py-24 md:py-36 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post, i) => (
              <BlogCard key={post.slug} post={post} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA (Light - #F1EEE6) ── */}
      <section className="w-full bg-[#F1EEE6] py-28 md:py-40 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/50 mb-8 block">
            Ready to begin?
          </span>
          <h2 className="font-display text-4xl md:text-6xl font-normal text-[#2A2D30] mb-8 tracking-normal leading-none">
            GET YOUR<br />OWN ESTIMATE
          </h2>
          <p className="text-[17px] text-[#2A2D30]/60 font-light leading-[1.7] mb-14 max-w-md mx-auto tracking-wide">
            The estimator builds an itemised figure from our actual price list. It takes a couple
            of minutes and asks for nothing in return.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/pricing"
              className="group bg-[#2A2D30] text-[#F1EEE6] px-8 py-4 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:bg-[#1a1c1e] hover:shadow-[0_4px_20px_-4px_rgba(42,45,48,0.35)] transition-all duration-500 inline-flex items-center justify-center gap-3"
            >
              Try the Estimator
              <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
            </Link>
            <Link
              to="/contact"
              className="bg-transparent text-[#2A2D30]/60 border border-[#2A2D30]/10 px-8 py-4 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:border-[#2A2D30]/30 hover:text-[#2A2D30]/80 transition-all duration-500 inline-flex items-center justify-center"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="w-full bg-[#000000] border-t border-[#F1EEE6]/[0.06] px-6 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 md:gap-8">
            <div className="max-w-xs">
              <Link to="/" className="flex items-center gap-3 mb-5">
                <img src="/logos/logo.svg" alt="Gargoyle logo" className="h-[20px] w-auto invert opacity-80" />
                <img src="/logos/text.svg" alt="Gargoyle" className="h-[10px] w-auto invert opacity-60" />
              </Link>
              <p className="text-[14px] text-[#F1EEE6]/40 font-light leading-relaxed tracking-wide">
                Apple HomeKit specialists. Designed, installed, and supported in India.
              </p>
            </div>
            <div className="flex gap-16">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/30 mb-5">Navigate</p>
                <div className="space-y-3">
                  {[
                    { to: '/', label: 'Home' },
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
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/30 mb-5">Connect</p>
                <div className="space-y-3">
                  <p className="text-[13px] text-[#F1EEE6]/50 font-light tracking-wide">hello@gargoyle.in</p>
                  <p className="text-[13px] text-[#F1EEE6]/50 font-light tracking-wide">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-[#F1EEE6]/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[12px] text-[#F1EEE6]/25 font-light tracking-wide">
              &copy; {new Date().getFullYear()} Gargoyle. All rights reserved.
            </p>
            <p className="text-[12px] text-[#F1EEE6]/25 font-light tracking-wide">Based in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ── Blog Card (Dark) ── */
function BlogCard({ post, index }: { post: (typeof posts)[number]; index: number }) {
  const isFeatured = index === 0;

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`blog-card group relative rounded-3xl border border-[#F1EEE6]/[0.05] hover:border-[#F1EEE6]/[0.12] bg-[#0A0A0A] transition-all duration-700 overflow-hidden flex flex-col ${
        isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      {/* Hover gradient */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <div className={`relative z-10 flex flex-col h-full p-8 md:p-10 ${isFeatured ? 'lg:p-14' : ''}`}>
        {/* Top row: tag + reading time */}
        <div className="flex items-center justify-between mb-10">
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A3A3A3] border border-[#2a2a2a] rounded-full px-3 py-1.5 group-hover:border-[#444] group-hover:text-[#C8C8C8] transition-all duration-500">
            {post.tag}
          </span>
          <span className="text-[11px] text-[#A3A3A3] font-light tracking-wide group-hover:text-[#C8C8C8] transition-colors duration-500">
            {post.readingTime}
          </span>
        </div>

        {/* Title */}
        <h2
          className={`font-display font-normal text-white tracking-normal mb-5 leading-[1.05] group-hover:text-[#F1EEE6] transition-colors duration-500 ${
            isFeatured ? 'text-3xl md:text-4xl lg:text-5xl' : 'text-2xl md:text-3xl'
          }`}
        >
          {post.title}
        </h2>

        {/* Description */}
        <p className="text-[14px] text-[#A3A3A3] font-light leading-[1.7] tracking-wide flex-1 mb-10">
          {post.description}
        </p>

        {/* Read link */}
        <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-[#A3A3A3] group-hover:text-[#F1EEE6]/70 transition-colors duration-500">
          <BookOpen strokeWidth={1.5} className="w-3.5 h-3.5" />
          <span>Read the guide</span>
          <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  );
}
