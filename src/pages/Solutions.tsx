import { Helmet } from 'react-helmet-async';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import {
  Lightbulb,
  PanelsTopLeft,
  Camera,
  Lock,
  Music,
  Thermometer,
  Activity,
  Apple,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';

const services = [
  {
    icon: <Lightbulb strokeWidth={1.5} className="w-5 h-5" />,
    title: 'Smart Lighting & Automation',
    description:
      'Illuminate your home intelligently with adaptive, scene\u2011based lighting that responds to time of day, presence, and activity. We design layered lighting plans to create mood, improve comfort, and reduce energy usage. With Apple Home automations, lights can follow circadian rhythms, welcome you home, and secure the property while you are away\u2014all controlled with the Home app, Siri, or preset wall controls.',
    features: [
      'Three flexible automation approaches',
      'Adaptive Lighting and circadian schedules',
      'Presence and sunrise/sunset automations',
      'Scene presets for work, relax, entertain',
    ],
  },
  {
    icon: <PanelsTopLeft strokeWidth={1.5} className="w-5 h-5" />,
    title: 'Curtain Control',
    description:
      'Motorize shades, blinds, and drapery for effortless privacy, comfort, and light management. We specify quiet motors, low\u2011profile power options, and clean mounting solutions that blend with your d\u00e9cor. Tie window treatments to sunrise/sunset, temperature, and occupancy so rooms stay comfortable and protected from glare\u2014automatically or with a simple voice command.',
    features: [
      'Shades, blinds, and drapery motors',
      'Sunrise/sunset and light\u2011aware automations',
      'Quiet operation with manual override',
      'Battery, wired, and low\u2011voltage power options',
    ],
  },
  {
    icon: <Camera strokeWidth={1.5} className="w-5 h-5" />,
    title: 'Camera System',
    description:
      'Protect what matters with cameras that leverage HomeKit Secure Video for private, encrypted recording and smart notifications. We position cameras for meaningful coverage, configure activity zones and detection sensitivity, and integrate doorbells for instant awareness. Footage stays secure with end\u2011to\u2011end encryption, and you control exactly who can view and when.',
    features: [
      'HomeKit Secure Video with encryption',
      'Activity zones and person detection',
      'Doorbell integration and snapshots',
      'Privacy controls and shared access',
    ],
  },
  {
    icon: <Lock strokeWidth={1.5} className="w-5 h-5" />,
    title: 'Locking Systems',
    description:
      'Upgrade to smart locks for secure, convenient entry. We install and configure locks with HomeKit support, enabling keyless entry, auto\u2011lock, and temporary passcodes for guests and service providers. Create automations that disarm alarms, light entryways, and announce arrivals\u2014while maintaining an audit trail and robust, tamper\u2011resistant hardware.',
    features: [
      'Keyless entry with secure credentials',
      'Auto\u2011lock and geofenced unlock',
      'Temporary guest codes and schedules',
      'Door sensors and entryway lighting scenes',
    ],
  },
  {
    icon: <Music strokeWidth={1.5} className="w-5 h-5" />,
    title: 'Multi Zonal Audio Systems',
    description:
      'Enjoy synchronized, whole\u2011home music with AirPlay 2 and purpose\u2011built amplifiers and speakers. We design multi\u2011room audio that lets you group rooms, set independent volumes, and trigger playlists with scenes like Good Morning or Dinner. From in\u2011ceiling speakers to outdoor zones, we balance aesthetics, performance, and effortless control.',
    features: [
      'AirPlay 2 multi\u2011room grouping',
      'In\u2011ceiling, in\u2011wall, and outdoor zones',
      'Scenes and automations with music',
      'Amplifier and network design for reliability',
    ],
  },
  {
    icon: <Thermometer strokeWidth={1.5} className="w-5 h-5" />,
    title: 'Temperature Control',
    description:
      'Maintain perfect comfort and efficiency with smart thermostats and distributed sensors. We configure zoned control, schedules, and occupancy\u2011aware setpoints that adapt to your routine. Integrations with shades, fans, and HVAC equipment keep temperatures stable, reduce energy costs, and protect sensitive rooms like wine storage or nurseries.',
    features: [
      'Zoned HVAC with room sensors',
      'Schedules, eco modes, and geofencing',
      'Shade and fan coordination',
      'Alerts for abnormal temperature swings',
    ],
  },
  {
    icon: <Activity strokeWidth={1.5} className="w-5 h-5" />,
    title: 'Motion Sensors, Temperature Sensors',
    description:
      'Add context to your automations with precise motion, contact, and environmental sensing. We deploy sensors to enable hands\u2011free lighting, security alerts, and climate optimization. Data from temperature and humidity sensors drive comfort scenes, while activity sensors enhance safety in hallways, stairwells, and utility spaces.',
    features: [
      'Occupancy\u2011based lighting and energy savings',
      'Temperature and humidity\u2011driven automations',
      'Security alerts for motion and entry',
      'Discreet, battery\u2011efficient sensor placement',
    ],
  },
  {
    icon: <Apple strokeWidth={1.5} className="w-5 h-5" />,
    title: 'HomeKit Integration',
    description:
      'We unify your devices into a cohesive Apple Home experience\u2014bridging lighting, climate, security, and audio with reliable automations and a clean topology. Our engineers vet accessories for HomeKit and Matter compatibility, optimize your Wi\u2011Fi and Thread networks, and document scenes and routines so everything stays fast, secure, and easy to use across iPhone, iPad, Mac, and Apple TV.',
    features: [
      'HomeKit and Matter device onboarding',
      'Network and Thread mesh optimization',
      'Scene design and automation tuning',
      'Documentation and user training',
    ],
  },
];

const automationOptions = [
  {
    title: 'Smart Lights',
    description:
      'Maximum flexibility in customisation with colours, temperature, and brightness control. Optional manual switches available.',
    pros: [
      'Full color spectrum control',
      'Adjustable color temperature',
      'Fine-grained brightness control',
      'Optional manual switch integration',
    ],
    cons: ['Limited light design options'],
    bestFor: 'New builds seeking maximum customisation',
    pricing: 'Least expensive',
  },
  {
    title: 'Smart Switches',
    description:
      'Choose your own light fixtures while maintaining smart control. Functionality may vary based on switch capabilities.',
    pros: [
      'Freedom to select any light fixtures',
      'Familiar switch operation',
      'Works with existing wiring',
      'Various feature levels available',
    ],
    cons: ['Limited functionality in basic models', 'Fewer color/temperature options'],
    bestFor: 'Balance of design freedom and automation',
    pricing: 'Moderately expensive (cost increases with features like dimmer drivers)',
  },
  {
    title: 'Smart Relays',
    description:
      'Keep your existing lights and switches while adding full automation capabilities. Ideal for maintaining your design choices.',
    pros: [
      'Preserve existing lights and switches',
      'Full automation capabilities',
      'No visible changes to aesthetics',
      'Complete design freedom',
    ],
    cons: ['Higher installation complexity'],
    bestFor: 'Retrofitting projects or when preserving existing fixtures is essential',
    pricing: 'Most expensive for new builds, excellent for retrofitting',
  },
];

export default function Solutions() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.page-title',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', clearProps: 'all' }
      );

      gsap.fromTo(
        '.service-item',
        { y: 100, opacity: 0 },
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col font-sans overflow-x-hidden">
      <Helmet>
        <title>HomeKit Solutions — Lighting, Security, Climate | Gargoyle</title>
        <meta name="description" content="Apple HomeKit solutions for every room: smart lighting, security cameras, door locks, climate control, and whole-home automation. Designed and installed by Gargoyle in India." />
      </Helmet>
      {/* ── Hero Section (Light) ── */}
      <section className="bg-[#F1EEE6] pt-40 md:pt-48 pb-32 md:pb-48 px-6">
        <div className="max-w-7xl mx-auto text-center page-title">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/65 mb-6 block">
            Our Solutions
          </span>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal uppercase tracking-normal leading-[0.95] text-[#2A2D30] mb-8">
            Smart Home<br />Solutions
          </h1>
          <p className="text-[17px] text-[#2A2D30]/80 font-light tracking-wide leading-relaxed max-w-2xl mx-auto">
            Explore our comprehensive range of HomeKit-enabled products and systems designed to
            transform your living space into an intelligent, connected home.
          </p>
        </div>
      </section>

      {/* ── Services Grid (Dark) ── */}
      <section className="bg-black py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-item relative overflow-hidden rounded-3xl border border-[#F1EEE6]/[0.06] hover:border-[#F1EEE6]/[0.12] transition-all duration-700 group"
            >
              {/* hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#F1EEE6]/[0.04] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="relative p-10 md:p-12">
                {/* Top row: icon + arrow */}
                <div className="flex items-start justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#F1EEE6]/[0.04] border border-[#F1EEE6]/[0.08] flex items-center justify-center text-[#F1EEE6]">
                    {service.icon}
                  </div>
                  <ArrowRight
                    strokeWidth={1.5}
                    className="w-5 h-5 text-[#F1EEE6] opacity-0 -translate-x-2 group-hover:opacity-60 group-hover:translate-x-0 transition-all duration-500"
                  />
                </div>

                {/* Title */}
                <h3 className="font-display text-3xl md:text-4xl font-normal tracking-normal text-[#F1EEE6] mb-5">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-[15px] text-[#A3A3A3] font-light tracking-wide leading-relaxed max-w-3xl mb-8">
                  {service.description}
                </p>

                {/* Feature tags */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#F1EEE6]/50 font-light tracking-wide">
                  {service.features.map((feature, fi) => (
                    <span key={fi} className="flex items-center gap-3">
                      {fi > 0 && <span className="text-[#F1EEE6]/20">/</span>}
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Lighting Automation Options (Light) ── */}
      <section className="bg-[#E6E1D6] py-32 md:py-48 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="mb-20 max-w-2xl">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/55 mb-6 block">
              Lighting Automation
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-none text-[#2A2D30] mb-8">
              Three Ways<br />to Automate
            </h2>
            <p className="text-[17px] text-[#2A2D30]/80 font-light tracking-wide leading-relaxed">
              Choose the automation approach that best fits your needs and budget. Each option
              delivers full Apple Home integration with different trade-offs in flexibility,
              aesthetics, and cost.
            </p>
          </div>

          {/* Warning box */}
          <div className="relative overflow-hidden rounded-2xl border border-[#2A2D30]/[0.06] bg-[#F1EEE6]/60 mb-12">
            <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-amber-500/60 via-amber-500/20 to-transparent" />
            <div className="p-6 pl-7 flex items-start gap-4">
              <AlertTriangle strokeWidth={1.5} className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-amber-700 block mb-1">
                  Important
                </span>
                <p className="text-[14px] text-[#2A2D30]/70 font-light leading-relaxed">
                  Every project is unique. We recommend a consultation to determine which approach
                  -- or combination of approaches -- works best for your space, wiring, and goals.
                </p>
              </div>
            </div>
          </div>

          {/* Comparison cards grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {automationOptions.map((option, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[#2A2D30]/[0.06] p-8 bg-[#F1EEE6]/40"
              >
                <h3 className="font-display text-3xl font-normal text-[#2A2D30] tracking-normal mb-3">
                  {option.title}
                </h3>
                <p className="text-[15px] text-[#2A2D30]/80 font-light leading-relaxed tracking-wide mb-6">
                  {option.description}
                </p>

                {/* Pros */}
                <div className="mb-4">
                  <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 block mb-3">
                    Advantages
                  </span>
                  <ul className="space-y-2">
                    {option.pros.map((pro, pi) => (
                      <li key={pi} className="flex items-start gap-3 text-[14px] text-[#2A2D30]/80 font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]/60 mt-[7px] flex-shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cons */}
                <div className="mb-6">
                  <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/60 block mb-3">
                    Considerations
                  </span>
                  <ul className="space-y-2">
                    {option.cons.map((con, ci) => (
                      <li key={ci} className="flex items-start gap-3 text-[14px] text-[#2A2D30]/80 font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FB923C]/50 mt-[7px] flex-shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Best for + pricing */}
                <div className="pt-5 border-t border-[#2A2D30]/[0.08] space-y-2">
                  <p className="text-[13px] text-[#2A2D30]/70 font-light">
                    <span className="font-medium text-[#2A2D30]/90">Best for: </span>
                    {option.bestFor}
                  </p>
                  <p className="text-[13px] font-medium text-[#2A2D30]">{option.pricing}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section (Dark) ── */}
      <section className="bg-[#2A2D30] py-32 md:py-48 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal text-[#F1EEE6] mb-10 leading-[1.1]">
            Ready to Get<br />Started?
          </h2>
          <p className="text-[17px] text-[#F1EEE6]/80 font-light tracking-wide leading-relaxed max-w-xl mx-auto mb-14">
            Every home is different. Schedule a consultation and we will design a solution tailored
            to your space, lifestyle, and budget.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#F1EEE6] text-[#2A2D30] hover:bg-white hover:shadow-[0_4px_20px_-4px_rgba(241,238,230,0.4)] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full transition-all duration-500"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
