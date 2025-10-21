import { useEffect } from 'react';
import { gsap } from 'gsap';
import { Lightbulb, Plug, PanelsTopLeft, Camera, Lock, Music, Thermometer, Activity, Apple } from 'lucide-react';

export default function Solutions() {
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
            Smart Home Solutions
          </h1>
          <p className="text-xl text-neutral-400 font-light max-w-3xl mx-auto leading-relaxed">
            Explore our comprehensive range of HomeKit-enabled products and systems designed to transform your living space into an intelligent, connected home.
          </p>
        </div>

        <div className="services-container space-y-8">
          <ServiceItem
            icon={<Lightbulb className="w-10 h-10" />}
            title="Smart Lighting & Automation"
            description="Illuminate your home intelligently with adaptive, scene‑based lighting that responds to time of day, presence, and activity. We design layered lighting plans to create mood, improve comfort, and reduce energy usage. With Apple Home automations, lights can follow circadian rhythms, welcome you home, and secure the property while you are away—all controlled with the Home app, Siri, or preset wall controls. Choose the automation approach that best fits your needs and budget:"
            features={[
              'Three flexible automation approaches to suit any project',
              'Adaptive Lighting and circadian schedules',
              'Presence and sunrise/sunset automations',
              'Scene presets for work, relax, entertain',
            ]}
            automationOptions={[
              {
                title: 'Smart Lights',
                description: 'Maximum flexibility in customisation with colours, temperature, and brightness control. Optional manual switches available.',
                pros: ['Full color spectrum control', 'Adjustable color temperature', 'Fine-grained brightness control', 'Optional manual switch integration'],
                cons: ['Limited light design options'],
                bestFor: 'New builds seeking maximum customisation',
                pricing: 'Least expensive'
              },
              {
                title: 'Smart Switches',
                description: 'Choose your own light fixtures while maintaining smart control. Functionality may vary based on switch capabilities.',
                pros: ['Freedom to select any light fixtures', 'Familiar switch operation', 'Works with existing wiring', 'Various feature levels available'],
                cons: ['Limited functionality in basic models', 'Fewer color/temperature options'],
                bestFor: 'Balance of design freedom and automation',
                pricing: 'Moderately expensive (cost increases with features like dimmer drivers)'
              },
              {
                title: 'Smart Relays',
                description: 'Keep your existing lights and switches while adding full automation capabilities. Ideal for maintaining your design choices.',
                pros: ['Preserve existing lights and switches', 'Full automation capabilities', 'No visible changes to aesthetics', 'Complete design freedom'],
                cons: ['Higher installation complexity'],
                bestFor: 'Retrofitting projects or when preserving existing fixtures is essential',
                pricing: 'Most expensive for new builds, excellent for retrofitting'
              }
            ]}
          />

          <ServiceItem
            icon={<PanelsTopLeft className="w-10 h-10" />}
            title="Curtain Control"
            description="Motorize shades, blinds, and drapery for effortless privacy, comfort, and light management. We specify quiet motors, low‑profile power options, and clean mounting solutions that blend with your décor. Tie window treatments to sunrise/sunset, temperature, and occupancy so rooms stay comfortable and protected from glare—automatically or with a simple voice command."
            features={[
              'Shades, blinds, and drapery motors',
              'Sunrise/sunset and light‑aware automations',
              'Quiet operation with manual override',
              'Battery, wired, and low‑voltage power options',
            ]}
          />

          <ServiceItem
            icon={<Camera className="w-10 h-10" />}
            title="Camera System"
            description="Protect what matters with cameras that leverage HomeKit Secure Video for private, encrypted recording and smart notifications. We position cameras for meaningful coverage, configure activity zones and detection sensitivity, and integrate doorbells for instant awareness. Footage stays secure with end‑to‑end encryption, and you control exactly who can view and when."
            features={[
              'HomeKit Secure Video with encryption',
              'Activity zones and person detection',
              'Doorbell integration and snapshots',
              'Privacy controls and shared access',
            ]}
          />

          <ServiceItem
            icon={<Lock className="w-10 h-10" />}
            title="Locking Systems"
            description="Upgrade to smart locks for secure, convenient entry. We install and configure locks with HomeKit support, enabling keyless entry, auto‑lock, and temporary passcodes for guests and service providers. Create automations that disarm alarms, light entryways, and announce arrivals—while maintaining an audit trail and robust, tamper‑resistant hardware."
            features={[
              'Keyless entry with secure credentials',
              'Auto‑lock and geofenced unlock',
              'Temporary guest codes and schedules',
              'Door sensors and entryway lighting scenes',
            ]}
          />

          <ServiceItem
            icon={<Music className="w-10 h-10" />}
            title="Multi Zonal Audio Systems"
            description="Enjoy synchronized, whole‑home music with AirPlay 2 and purpose‑built amplifiers and speakers. We design multi‑room audio that lets you group rooms, set independent volumes, and trigger playlists with scenes like Good Morning or Dinner. From in‑ceiling speakers to outdoor zones, we balance aesthetics, performance, and effortless control."
            features={[
              'AirPlay 2 multi‑room grouping',
              'In‑ceiling, in‑wall, and outdoor zones',
              'Scenes and automations with music',
              'Amplifier and network design for reliability',
            ]}
          />

          <ServiceItem
            icon={<Thermometer className="w-10 h-10" />}
            title="Temperature Control"
            description="Maintain perfect comfort and efficiency with smart thermostats and distributed sensors. We configure zoned control, schedules, and occupancy‑aware setpoints that adapt to your routine. Integrations with shades, fans, and HVAC equipment keep temperatures stable, reduce energy costs, and protect sensitive rooms like wine storage or nurseries."
            features={[
              'Zoned HVAC with room sensors',
              'Schedules, eco modes, and geofencing',
              'Shade and fan coordination',
              'Alerts for abnormal temperature swings',
            ]}
          />

          <ServiceItem
            icon={<Activity className="w-10 h-10" />}
            title="Motion Sensors, Temperature Sensors"
            description="Add context to your automations with precise motion, contact, and environmental sensing. We deploy sensors to enable hands‑free lighting, security alerts, and climate optimization. Data from temperature and humidity sensors drive comfort scenes, while activity sensors enhance safety in hallways, stairwells, and utility spaces."
            features={[
              'Occupancy‑based lighting and energy savings',
              'Temperature and humidity‑driven automations',
              'Security alerts for motion and entry',
              'Discreet, battery‑efficient sensor placement',
            ]}
          />

          <ServiceItem
            icon={<Apple className="w-10 h-10" />}
            title="HomeKit Integration"
            description="We unify your devices into a cohesive Apple Home experience—bridging lighting, climate, security, and audio with reliable automations and a clean topology. Our engineers vet accessories for HomeKit and Matter compatibility, optimize your Wi‑Fi and Thread networks, and document scenes and routines so everything stays fast, secure, and easy to use across iPhone, iPad, Mac, and Apple TV."
            features={[
              'HomeKit and Matter device onboarding',
              'Network and Thread mesh optimization',
              'Scene design and automation tuning',
              'Documentation and user training',
            ]}
          />
        </div>
      </div>
    </div>
  );
}

type AutomationOption = {
  title: string;
  description: string;
  pros: string[];
  cons: string[];
  bestFor: string;
  pricing: string;
};

function ServiceItem({
  icon,
  title,
  description,
  features,
  automationOptions,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  automationOptions?: AutomationOption[];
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

          <ul className="grid md:grid-cols-2 gap-3 mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3 text-neutral-300">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <span className="font-light">{feature}</span>
              </li>
            ))}
          </ul>

          {automationOptions && automationOptions.length > 0 && (
            <div className="space-y-6 mt-8">
              <h4 className="text-2xl font-semibold text-white mb-4">Three Ways to Automate Your Lighting:</h4>
              <div className="grid md:grid-cols-3 gap-6">
                {automationOptions.map((option, index) => (
                  <div key={index} className="p-6 bg-neutral-800/50 border border-neutral-700 rounded-2xl hover:border-neutral-600 transition-all duration-300">
                    <h5 className="text-xl font-semibold text-white mb-2">{option.title}</h5>
                    <p className="text-sm text-neutral-400 mb-4 leading-relaxed">{option.description}</p>
                    
                    <div className="space-y-3 mb-4">
                      <div>
                        <div className="text-xs font-semibold text-green-400 mb-1">ADVANTAGES</div>
                        <ul className="space-y-1">
                          {option.pros.map((pro, i) => (
                            <li key={i} className="text-xs text-neutral-300 flex items-start gap-2">
                              <span className="text-green-400 mt-0.5">✓</span>
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <div className="text-xs font-semibold text-orange-400 mb-1">CONSIDERATIONS</div>
                        <ul className="space-y-1">
                          {option.cons.map((con, i) => (
                            <li key={i} className="text-xs text-neutral-300 flex items-start gap-2">
                              <span className="text-orange-400 mt-0.5">•</span>
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-700 space-y-2">
                      <div className="text-xs text-neutral-500">
                        <span className="font-semibold text-neutral-400">Best for: </span>{option.bestFor}
                      </div>
                      <div className="text-xs font-semibold text-white">
                        {option.pricing}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



