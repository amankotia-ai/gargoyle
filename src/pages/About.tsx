import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Award, Users, Target, Heart } from 'lucide-react';

export default function About() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-title', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
      });

      gsap.from('.content-section', {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.3,
      });

      gsap.from('.value-card', {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.6,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="page-title text-center mb-24">
          <h1 className="text-6xl md:text-7xl font-semibold text-white mb-6">
            About Gargoyle
          </h1>
          <p className="text-xl text-neutral-400 font-light max-w-3xl mx-auto leading-relaxed">
            Pioneering smart home automation in India with Apple HomeKit technology.
          </p>
        </div>

        <div className="space-y-20">
          <div className="content-section">
            <h2 className="text-4xl font-semibold text-white mb-6">Our Story</h2>
            <div className="space-y-6 text-lg text-neutral-300 font-light leading-relaxed">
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
            <h2 className="text-4xl font-semibold text-white mb-6">Why HomeKit Exclusive?</h2>
            <div className="space-y-6 text-lg text-neutral-300 font-light leading-relaxed">
              <p>
                Apple HomeKit isn't just another smart home platform—it's a commitment to privacy, security, and seamless integration. By focusing exclusively on HomeKit, we deliver unparalleled expertise and reliability.
              </p>
              <p>
                Every device we install works natively with Siri, the Home app, and your entire Apple ecosystem. No hubs, no complex apps, no compromises. Just elegant automation that works exactly as Apple intended.
              </p>
            </div>
          </div>

          <div className="content-section">
            <h2 className="text-4xl font-semibold text-white mb-12 text-center">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <ValueCard
                icon={<Award className="w-8 h-8" />}
                title="Excellence"
                description="We maintain the highest standards in every installation, ensuring each system performs flawlessly."
              />
              <ValueCard
                icon={<Users className="w-8 h-8" />}
                title="Client-First"
                description="Your lifestyle and preferences guide every decision we make, from design to implementation."
              />
              <ValueCard
                icon={<Target className="w-8 h-8" />}
                title="Precision"
                description="Meticulous attention to detail in planning, installation, and ongoing support."
              />
              <ValueCard
                icon={<Heart className="w-8 h-8" />}
                title="Privacy"
                description="We share Apple's commitment to privacy, with end-to-end encryption and local processing."
              />
            </div>
          </div>

          <div className="content-section bg-neutral-900 border border-neutral-800 rounded-3xl p-12">
            <h2 className="text-4xl font-semibold text-white mb-6 text-center">Based in India</h2>
            <p className="text-lg text-neutral-300 font-light leading-relaxed text-center max-w-3xl mx-auto">
              We understand the unique requirements of Indian homes—from electrical systems to climate control needs. Our team is locally based, providing rapid support and service across the country.
            </p>
          </div>
        </div>
      </div>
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
    <div className="value-card p-8 bg-neutral-900 border border-neutral-800 rounded-3xl hover:border-neutral-700 transition-all duration-500">
      <div className="mb-4 text-white">{icon}</div>
      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-neutral-400 font-light leading-relaxed">{description}</p>
    </div>
  );
}
