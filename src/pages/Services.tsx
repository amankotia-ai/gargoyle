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
    <div className="min-h-screen pt-32 pb-20 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="page-title text-center mb-24">
          <h1 className="text-6xl md:text-7xl font-semibold text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl text-neutral-400 font-light max-w-3xl mx-auto leading-relaxed">
            Comprehensive Apple HomeKit solutions tailored for your home. From consultation to installation and ongoing support.
          </p>
        </div>

        <div className="services-container space-y-8">
          <ServiceItem
            icon={<Sparkles className="w-10 h-10" />}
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
            icon={<Settings className="w-10 h-10" />}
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
            icon={<Home className="w-10 h-10" />}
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
            icon={<Shield className="w-10 h-10" />}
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
            icon={<Zap className="w-10 h-10" />}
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
            icon={<Headphones className="w-10 h-10" />}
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
      </div>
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
    <div className="service-item group p-10 bg-neutral-900 border border-neutral-800 rounded-3xl hover:border-neutral-700 transition-all duration-500">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 bg-neutral-800 rounded-2xl flex items-center justify-center text-white group-hover:bg-neutral-700 transition-colors duration-500">
            {icon}
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-3xl font-semibold text-white mb-4">{title}</h3>
          <p className="text-lg text-neutral-400 font-light leading-relaxed mb-6">
            {description}
          </p>

          <ul className="grid md:grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-neutral-300">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <span className="font-light">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
