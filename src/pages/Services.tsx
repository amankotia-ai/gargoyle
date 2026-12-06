import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Zap, Shield, Headphones, Home, Sparkles, Settings } from 'lucide-react';

export default function Services() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.page-title',
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power4.out',
          clearProps: 'all',
        }
      );

      gsap.fromTo('.service-item',
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power4.out',
          delay: 0.5,
          clearProps: 'all',
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen font-sans">
      <Helmet>
        <title>Smart Home Services — Consultation, Install & Support | Gargoyle</title>
        <meta name="description" content="Gargoyle's Apple HomeKit services: free home consultation, professional device installation, and lifelong smart home support. Transparent process, no lock-in." />
      </Helmet>
      {/* ── Hero Section (Light) ── */}
      <section className="bg-[#F1EEE6] pt-40 md:pt-48 pb-32 md:pb-48 px-6">
        <div className="max-w-7xl mx-auto text-center page-title">
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6">
            What We Do
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal uppercase tracking-normal leading-[0.95] text-[#2A2D30] mb-8">
            Our<br />Services
          </h1>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#2A2D30]/80 max-w-2xl mx-auto">
            Comprehensive Apple HomeKit solutions tailored for your home. From consultation to installation and ongoing support.
          </p>
        </div>
      </section>

      {/* ── Services Grid (Dark) ── */}
      <section className="bg-black py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <ServiceItem
            icon={<Sparkles strokeWidth={1.5} className="w-6 h-6" />}
            title="Smart Home Consultation"
            description="We begin with understanding your lifestyle, home architecture, and automation goals. Our experts design a comprehensive HomeKit ecosystem that integrates seamlessly with your space."
            features={[
              'In-home assessment and planning',
              'Custom automation design',
              'Device compatibility analysis',
              'Budget-optimized solutions',
            ]}
          />

          <ServiceItem
            icon={<Settings strokeWidth={1.5} className="w-6 h-6" />}
            title="Professional Installation"
            description="Our certified technicians handle every aspect of installation with precision. We ensure all devices are properly configured, tested, and integrated into your Apple Home ecosystem."
            features={[
              'Expert device installation',
              'Network optimization',
              'Scene and automation setup',
              'Quality assurance testing',
            ]}
          />

          <ServiceItem
            icon={<Home strokeWidth={1.5} className="w-6 h-6" />}
            title="Whole-Home Integration"
            description="Transform your entire home into an intelligent living space. From lighting and climate to security and entertainment, we integrate everything into one unified system."
            features={[
              'Multi-room lighting control',
              'Climate automation',
              'Security and access control',
              'Entertainment system integration',
            ]}
          />

          <ServiceItem
            icon={<Shield strokeWidth={1.5} className="w-6 h-6" />}
            title="Security Solutions"
            description="Advanced security systems that work exclusively with HomeKit Secure Video. Privacy-first monitoring with end-to-end encryption and local storage options."
            features={[
              'Smart locks and access control',
              'Motion and contact sensors',
              'Video doorbell integration',
              'Security camera installation',
            ]}
          />

          <ServiceItem
            icon={<Zap strokeWidth={1.5} className="w-6 h-6" />}
            title="Energy Management"
            description="Intelligent energy monitoring and optimization. Reduce consumption while maintaining comfort with automated climate control and smart power management."
            features={[
              'Smart thermostat installation',
              'Energy monitoring devices',
              'Automated scheduling',
              'Solar integration support',
            ]}
          />

          <ServiceItem
            icon={<Headphones strokeWidth={1.5} className="w-6 h-6" />}
            title="Ongoing Support"
            description="Dedicated support for all your HomeKit needs. We provide training, troubleshooting, system updates, and expansion services to keep your smart home running perfectly."
            features={[
              '24/7 technical support',
              'System updates and maintenance',
              'User training sessions',
              'Expansion and upgrades',
            ]}
          />
        </div>
      </section>
    </div>
  );
}

function ServiceItem({
  icon,
  title,
  description,
  features,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}) {
  return (
    <div className="service-item relative overflow-hidden rounded-3xl border border-[#F1EEE6]/[0.06] hover:border-[#F1EEE6]/[0.12] transition-all duration-700 group">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F1EEE6]/[0.04] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative p-10 md:p-12">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-[#F1EEE6]/[0.04] border border-[#F1EEE6]/[0.08] flex items-center justify-center text-[#F1EEE6]">
              {icon}
            </div>
          </div>

          <div className="flex-1">
            <h3 className="font-display text-3xl md:text-4xl font-normal tracking-normal text-[#F1EEE6] mb-5">
              {title}
            </h3>
            <p className="text-[15px] text-[#A3A3A3] font-light leading-relaxed tracking-wide max-w-3xl mb-8">
              {description}
            </p>

            <ul className="grid md:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-[#A3A3A3] font-light tracking-wide text-[14px]">
                  <div className="w-1.5 h-1.5 bg-[#F1EEE6]/40 rounded-full flex-shrink-0"></div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
