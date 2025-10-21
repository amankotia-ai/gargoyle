import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Home as HomeIcon, Smartphone, Lock, Lightbulb, Thermometer, Video, ArrowRight, Apple, Shield, Zap, CheckCircle2, Headphones } from 'lucide-react';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.2,
      });

      gsap.from('.hero-subtitle', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.5,
      });

      gsap.from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.8,
      });

      gsap.from('.feature-card', {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 1.1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen">
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 via-neutral-950 to-black"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="hero-title mb-6">
            <h1 className="text-6xl md:text-8xl font-semibold tracking-tight text-white mb-4">
              <img src="/logos/text.svg" alt="Gargoyle" className="h-16 md:h-12 w-auto mx-auto" />
            </h1>
            <div className="flex items-center justify-center gap-3 text-neutral-400">
              <HomeIcon className="w-8 h-8" />
              <span className="text-2xl md:text-3xl font-light">Home Automation</span>
            </div>
          </div>

          <p className="hero-subtitle text-xl md:text-2xl text-neutral-300 font-light leading-relaxed max-w-3xl mx-auto mb-12">
            Experience the future of living with Apple HomeKit integration. Intelligent automation designed for the modern Indian home.
          </p>

          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="group px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Explore Solutions
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-transparent border-2 border-neutral-600 text-white rounded-full font-medium text-lg hover:border-neutral-400 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-neutral-600 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-neutral-400 rounded-full animate-bounce"></div>
          </div>
        </div>
      </section>

      <section ref={featuresRef} className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-semibold text-white mb-6">
              Seamless Integration
            </h2>
            <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
              Control every aspect of your home through Apple HomeKit. Designed, installed, and supported in India.
            </p>
          </div>

          <div className="features-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Lightbulb className="w-8 h-8" />}
              title="Smart Lighting"
              description="Adaptive lighting that responds to your schedule, mood, and natural daylight patterns."
            />
            <FeatureCard
              icon={<Thermometer className="w-8 h-8" />}
              title="Climate Control"
              description="Intelligent temperature management optimized for Indian weather conditions."
            />
            <FeatureCard
              icon={<Lock className="w-8 h-8" />}
              title="Security Systems"
              description="Advanced security with smart locks, sensors, and real-time notifications."
            />
            <FeatureCard
              icon={<Video className="w-8 h-8" />}
              title="Video Surveillance"
              description="HomeKit Secure Video integration for privacy-first monitoring."
            />
            <FeatureCard
              icon={<Smartphone className="w-8 h-8" />}
              title="Voice Control"
              description="Control everything with Siri across all your Apple devices."
            />
            <FeatureCard
              icon={<HomeIcon className="w-8 h-8" />}
              title="Whole-Home Automation"
              description="Comprehensive automation scenes that adapt to your lifestyle."
            />
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full mb-6">
                <Apple className="w-5 h-5 text-white" />
                <span className="text-sm text-neutral-300">Powered by Apple HomeKit</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-semibold text-white mb-6">
                The Apple Ecosystem
              </h2>
              <p className="text-xl text-neutral-400 font-light leading-relaxed mb-8">
                HomeKit is Apple's framework for connected home automation. It provides end-to-end encryption, local processing, and seamless integration with all your Apple devices.
              </p>
              <div className="space-y-4">
                <BenefitItem text="Works with iPhone, iPad, Mac, Apple Watch, and HomePod" />
                <BenefitItem text="Control with Siri voice commands" />
                <BenefitItem text="End-to-end encrypted for privacy" />
                <BenefitItem text="Automation that learns your patterns" />
                <BenefitItem text="No third-party cloud dependencies" />
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-neutral-800 to-neutral-900 rounded-3xl border border-neutral-800 p-12 flex items-center justify-center">
                <Apple className="w-full h-full text-white opacity-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-semibold text-white mb-6">
              Our Process
            </h2>
            <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
              From consultation to completion, we ensure a seamless experience at every step.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProcessStep
              number="01"
              title="Consultation"
              description="We meet at your home to understand your needs, assess your space, and discuss possibilities."
            />
            <ProcessStep
              number="02"
              title="Design"
              description="Our team creates a custom automation blueprint tailored to your lifestyle and budget."
            />
            <ProcessStep
              number="03"
              title="Installation"
              description="Expert installation of all devices with meticulous attention to detail and quality."
            />
            <ProcessStep
              number="04"
              title="Training & Support"
              description="Comprehensive training and ongoing support to ensure you get the most from your smart home."
            />
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-semibold text-white mb-6">
              Why Choose Gargoyle
            </h2>
            <p className="text-xl text-neutral-400 font-light max-w-2xl mx-auto">
              The premier choice for HomeKit automation in India.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <WhyCard
              icon={<Shield className="w-10 h-10" />}
              title="HomeKit Certified"
              description="All our installations use only Apple-certified HomeKit devices for guaranteed compatibility and security."
            />
            <WhyCard
              icon={<Zap className="w-10 h-10" />}
              title="Expert Installation"
              description="Our certified technicians have years of experience with HomeKit ecosystems and Indian electrical systems."
            />
            <WhyCard
              icon={<Headphones className="w-10 h-10" />}
              title="Lifetime Support"
              description="Ongoing support, system updates, and expansion services for as long as you own your smart home."
            />
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-semibold text-white mb-8">
            Ready to Transform Your Home?
          </h2>
          <p className="text-xl text-neutral-400 font-light leading-relaxed mb-12">
            Join the future of home living with Apple HomeKit automation. Schedule your free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="group px-10 py-5 bg-white text-black rounded-full font-medium text-lg hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Schedule Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="px-10 py-5 bg-transparent border-2 border-neutral-600 text-white rounded-full font-medium text-lg hover:border-neutral-400 transition-all duration-300"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function BenefitItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0" />
      <span className="text-lg text-neutral-300 font-light">{text}</span>
    </div>
  );
}

function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="relative">
      <div className="text-7xl font-bold text-neutral-800 mb-4">{number}</div>
      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-neutral-400 font-light leading-relaxed">{description}</p>
    </div>
  );
}

function WhyCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-10 bg-neutral-900 border border-neutral-800 rounded-3xl hover:border-neutral-700 transition-all duration-500">
      <div className="mb-6 text-white">{icon}</div>
      <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-neutral-400 font-light leading-relaxed">{description}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="feature-card group p-8 bg-neutral-900 border border-neutral-800 rounded-3xl hover:border-neutral-700 transition-all duration-500 hover:transform hover:-translate-y-2">
      <div className="mb-5 text-white group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-neutral-400 font-light leading-relaxed">{description}</p>
    </div>
  );
}
