import { Helmet } from 'react-helmet-async';
import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';

interface PostSection {
  heading: string;
  body: string;
  callout?: string;
}

interface Post {
  slug: string;
  title: string;
  tag: string;
  readingTime: string;
  intro: string;
  sections: PostSection[];
}

const posts: Post[] = [
  {
    slug: 'what-a-smart-home-costs-in-india',
    title: 'What does a smart home actually cost in India?',
    tag: 'Pricing',
    readingTime: '5 min read',
    intro:
      'Smart home pricing confuses most people not because it is complicated, but because most quotes bundle everything together without explanation. Pull the number apart and it makes sense immediately. There are four parts to the cost, and each one is controllable.',
    sections: [
      {
        heading: 'Part one: the devices',
        body: 'Devices are what most people think of when they imagine a smart home. Switches, dimmers, sensors, smart locks, cameras, and speakers. For an Apple HomeKit home, every device must be HomeKit-certified, which narrows the field but protects you: certified devices meet Apple\'s security and interoperability standards.\n\nFor a three-bedroom apartment in India, a reasonable device scope covers all light switches (typically 20 to 35 switches depending on the home), two or three smart locks, a handful of motion and door sensors, and two or three cameras. That device list runs between Rs 1.2 lakh and Rs 2.8 lakh depending on the brands you choose.',
        callout:
          'The price range is wide because device quality varies enormously. A certified HomeKit switch can cost Rs 2,500 or Rs 9,000. Both work; they differ in build quality, warranty support, and longevity.',
      },
      {
        heading: 'Part two: the hub and network',
        body: 'HomeKit needs a hub to function when you are away from home. An Apple TV (4K), a HomePod, or an iPad left at home all serve as hubs at no additional cost if you already own one. If you do not, an Apple TV 4K is the most reliable choice and costs around Rs 18,000.\n\nThe network matters as much as the hub. HomeKit is Wi-Fi and Thread based; patchy coverage creates unreliable automations. A proper mesh network for a medium-sized Indian home typically costs Rs 15,000 to Rs 35,000 and is worth every rupee. We include a network audit in every consultation.',
      },
      {
        heading: 'Part three: professional installation',
        body: 'This is the part that surprises people most. A HomeKit smart home is not a plug-and-play project. Switches need rewiring, sensors need positioning, the hub needs configuration, and automations need careful scene design.\n\nProfessional installation for a three-bedroom home runs between Rs 40,000 and Rs 80,000 depending on the scope, home age, and whether any additional conduit work is needed. For new construction, integration is simpler and faster. For older homes with older wiring, the work is more involved.\n\nThis cost includes installation, wiring, configuration, scene setup, and a full handover session where we walk you through every automation.',
        callout:
          'Do not skip professional installation to save money. Incorrectly wired switches are a fire risk. Poorly designed automations are a frustration that erodes trust in the whole system.',
      },
      {
        heading: 'Part four: ongoing support',
        body: 'HomeKit homes need occasional maintenance: iOS updates sometimes change behavior, new devices need onboarding, and automations sometimes need adjustment as your household routine changes.\n\nGargoyle offers annual support plans starting at Rs 8,000 per year. This covers remote support, one annual on-site check, and priority response when something needs attention. It is optional but recommended, particularly in the first two years.',
      },
      {
        heading: 'What a real estimate looks like',
        body: 'For a three-bedroom apartment in Siliguri or a similar Indian city, a complete Gargoyle installation typically falls between Rs 2 lakh and Rs 4.5 lakh all-in. Larger homes or higher device specifications push toward the upper range. Smaller scopes bring it down.\n\nThe best way to get a real number for your home is to use the estimator on our pricing page. It builds an itemised figure from our actual price list and takes about two minutes. It asks for nothing in return.',
      },
    ],
  },
  {
    slug: 'apple-homekit-vs-alexa-google-home-privacy',
    title: 'Apple HomeKit vs Alexa and Google Home: which smart home stays private?',
    tag: 'Privacy',
    readingTime: '2 min read',
    intro:
      'Three platforms claim to make your home smarter. Their approach to your privacy differs fundamentally. This is not a feature comparison. It is a question of where your home\'s data lives and what happens when a company\'s priorities shift.',
    sections: [
      {
        heading: 'How Amazon Alexa handles your home',
        body: 'Alexa is cloud-first. Every command passes through Amazon\'s servers. Amazon is an advertising and data company, and your home behaviour feeds that profile. Third-party Alexa Skills introduce additional data flows that are often poorly disclosed, and Amazon has shared voice recordings with law enforcement under legal order.',
        callout:
          'Alexa works well as a convenience device. It is not designed with your privacy as a first principle.',
      },
      {
        heading: 'How Google Home handles your home',
        body: 'Google Home is also cloud-dependent, and Google\'s core business is advertising. The Home app sends device state and usage patterns to Google\'s servers. The Nest acquisition gave Google access to detailed in-home behaviour data. Matter support hints at local processing, but the platform remains cloud-centric by design.',
      },
      {
        heading: 'How Apple HomeKit handles your home',
        body: 'HomeKit automation logic runs locally on your hub, not Apple\'s cloud. When remote access is needed, commands are end-to-end encrypted so Apple cannot read their contents. Apple\'s business model is hardware and services, not advertising, so there is no financial incentive to analyse your home behaviour. Every certified accessory must implement end-to-end encryption.',
        callout:
          'Privacy by default is an architecture decision, not a marketing claim. HomeKit\'s local-first approach reflects how the platform was built.',
      },
      {
        heading: 'Why we build only for Apple Home',
        body: 'We chose HomeKit because its privacy properties are structural, not voluntary. Apple cannot decide to monetise your home data without fundamentally breaking how HomeKit works. For Indian homeowners, this matters for an additional reason. Smart home data reveals occupancy patterns, routines, and security habits. That is information worth protecting carefully.',
      },
    ],
  },
  {
    slug: 'smart-home-new-build-vs-retrofit',
    title: 'Build it in, or retrofit later? The smart-home timing question.',
    tag: 'Planning',
    readingTime: '5 min read',
    intro:
      'The right time to wire a smart home is during construction. The second best time is now. The difference between the two is not as large as most people assume, but understanding it helps you plan the right scope for your situation.',
    sections: [
      {
        heading: 'What changes during construction',
        body: 'When walls are open, the main advantage is conduit. Properly run conduit allows future cable upgrades without breaking walls. In a new build, a smart home integrator can specify neutral wires at every switch location (essential for most smart switches), dedicated circuits where needed, and structured cabling for cameras and network infrastructure.\n\nNew construction also allows for in-wall speaker runs, clean cable management, and proper placement of network equipment inside utility spaces rather than in visible locations.\n\nThe cost difference in a new build is modest because the labour for walls and conduit is already budgeted. You are paying for upgraded materials and planning, not additional demolition.',
        callout:
          'The single most important thing to specify in a new build: neutral wires at every switch location. Without them, your switch options are limited and often require workarounds.',
      },
      {
        heading: 'What retrofit actually involves',
        body: 'Retrofit means working with the home you have. Most smart home work in India is retrofit, and it works well. Modern HomeKit switches are designed for retrofit: many work without neutral wires (using a small bypass capacitor), and wireless sensors, locks, and cameras require no in-wall cabling at all.\n\nThe real variables in retrofit are: the age and condition of existing wiring, whether your home has a single-gang or multi-gang box per location (this affects which switches fit), and whether any additional circuit work is needed for high-load devices.\n\nA good integrator assesses your existing wiring before quoting. Do not accept a quote from someone who has not seen your distribution board.',
      },
      {
        heading: 'How to phase it sensibly',
        body: 'Whether you are in a new build or retrofit, a phased approach is usually the right one. Phase one: lighting and the hub. This gives you the most daily value immediately, establishes the network, and lets you live with the system before expanding.\n\nPhase two: security. Locks, door and motion sensors, and cameras. This layer works with the lighting automations you have already built.\n\nPhase three: climate and speciality. AC control, curtain motors, additional sensors. These add refinement to a system you already trust.\n\nEach phase is complete in itself. You are not waiting for a finished system before you get value.',
        callout:
          'A smart home is not a project you complete. It is a system that grows with you. Design for the first phase to feel finished, not like a foundation waiting to be built on.',
      },
    ],
  },
  {
    slug: 'smart-home-power-cuts-weak-wifi-india',
    title: 'Will my smart home survive a power cut or weak Wi-Fi?',
    tag: 'Reliability',
    readingTime: '4 min read',
    intro:
      'North Bengal has power cuts. Much of India has inconsistent Wi-Fi. A smart home that requires mains power and a perfect internet connection is not a smart home for India. HomeKit was designed with local resilience in mind. Here is how it holds up.',
    sections: [
      {
        heading: 'What happens during a power cut',
        body: 'When mains power is interrupted, smart switches lose power and revert to a safe state. For lighting, this means lights go off (the expected behaviour during a cut). For locks, HomeKit-certified locks are designed to fail-secure: they do not open when power is lost.\n\nWhen power returns, switches reconnect to the hub and resume normal operation automatically. Automations that were scheduled during the outage do not backfill, but the next scheduled trigger runs normally.\n\nFor households with a UPS or inverter (common in India), the hub and network equipment should be on protected circuits. This keeps automations running through short cuts and ensures your lock and camera systems remain active.',
        callout:
          'We recommend putting your router, mesh nodes, and HomeKit hub on a small UPS. The cost is around Rs 3,500 and it keeps your home\'s intelligence running through most everyday cuts.',
      },
      {
        heading: 'How HomeKit handles internet loss',
        body: 'This is where HomeKit\'s local-first architecture matters most. Core automations, including time-based scenes, motion triggers, and occupancy rules, run on the hub device locally. They do not require an internet connection.\n\nRemote access (controlling your home from outside your network) requires internet. But if you are at home and your ISP is down, your automations continue running, your app works on the local network, and Siri commands work on devices connected to your home Wi-Fi.',
      },
      {
        heading: 'Building for Wi-Fi resilience',
        body: 'Patchy Wi-Fi is the more common day-to-day problem. A switch at the edge of your network that occasionally drops connection creates ghost automation failures: the switch does not respond to a scene, or reports an incorrect state in the Home app.\n\nThe solution is a properly designed mesh network with adequate coverage for every switch location. We include a Wi-Fi survey in every installation. Thread-based accessories (the newer HomeKit standard) connect directly to each other in a mesh, further reducing Wi-Fi dependency.\n\nA well-designed HomeKit installation in an Indian home with a small UPS and a proper mesh network is more reliable than most people expect.',
      },
    ],
  },
  {
    slug: 'homekit-smart-home-installation-india',
    title: 'HomeKit smart home installation in India: what to know before you automate.',
    tag: 'Installation',
    readingTime: '6 min read',
    intro:
      'A HomeKit smart home is a building project before it is a technology project. The devices are the visible part. The installation is what makes them work reliably for years, or not. Understanding what professional installation involves helps you ask the right questions, set realistic expectations, and choose an integrator who will still be reachable when you need them after the job is done.',
    sections: [
      {
        heading: 'What professional installation actually involves',
        body: 'A HomeKit installation has three distinct phases. The first is the survey: an integrator visits your home, assesses the existing wiring, maps the switch locations, evaluates the network, and builds a device list and scope document. This visit should take two to three hours and result in a detailed quote, not a ballpark figure.\n\nThe second phase is the installation itself. Switches are wired, sensors positioned, cameras mounted, and the hub configured. For a three-bedroom home, expect one to three days of on-site work depending on scope. Thread-based accessories, which now make up the majority of new HomeKit hardware, also require a Thread border router on the network, typically a HomePod or Apple TV with Thread support. Your integrator should confirm this is in scope before ordering anything.\n\nThe third phase is configuration and handover. Automations are built, scenes are set up, and you are walked through every feature. A good handover takes two to three hours. You should leave it feeling confident, not reliant.',
        callout:
          'If an integrator quotes you over the phone without a site visit, that is a warning sign. HomeKit installation depends entirely on the specifics of your home.',
      },
      {
        heading: 'The ecosystem decisions',
        body: 'Before installation, you need to make a few choices that affect the entire system.\n\nHub: the Apple TV 4K (with ethernet) remains the most reliable HomeKit hub and doubles as a media device. The HomePod (2nd generation) is an excellent alternative and adds a Thread border router to the home, which matters for newer accessories. You need at least one hub; most installations of medium size benefit from one of each.\n\nConnectivity protocol: HomeKit accessories now ship in two flavours. Older Wi-Fi based switches work fine and are widely available in India. Newer Thread-based accessories connect to each other in a mesh, reducing dependency on your Wi-Fi network and improving reliability in larger homes. If you are starting fresh in 2025 or 2026, Thread-first accessories are worth specifying where available.\n\nSwitch brand: several brands make HomeKit-certified switches for the Indian market. They vary in build quality, form factor (some fit Indian multi-gang boxes better than others), and whether they require a neutral wire. Your integrator should specify brands they have installed and supported across multiple iOS generations, not just ones they have read about.\n\nNetwork: your existing router may be sufficient for a small installation. For homes over 2,000 square feet or homes with thick walls, a mesh upgrade is worth discussing before devices are ordered.',
      },
      {
        heading: 'Timeline: what to expect',
        body: 'Week one: initial consultation and site survey. The survey is the step most homeowners underestimate. Your integrator should walk every room, check the distribution board, document every switch location, and assess Thread border router placement before a quote is built. You receive a detailed scope document within 48 hours.\n\nWeek two or three: devices are ordered. Most HomeKit accessories are available through authorized retailers in India; some premium accessories and Thread-based hardware carry a seven to ten day lead time.\n\nInstallation week: one to three days on site, depending on scope. You should be home for the first day so placement decisions can be made together, and for the last day for handover.\n\nHandover: a two to three hour session at the end of installation. We do not leave until you are comfortable with every scene, automation, and the Home app on your devices.',
      },
      {
        heading: 'What a modern HomeKit home includes that older installs did not',
        body: 'HomeKit has matured considerably. Installations done today look different from those done three or four years ago, and that matters when you are evaluating an integrator\'s experience.\n\nThread is now standard for new accessories. A properly configured Thread network means fewer missed automations and more resilient device connectivity across your home. Integrators who are not familiar with Thread border router placement and mesh topology are working with an outdated mental model.\n\nThe Apple Home app has improved substantially. Adaptive lighting, which shifts colour temperature based on time of day, now works reliably across a wide range of certified bulbs and switches. Climate integrations with Indian AC brands have expanded. And automation logic has become more capable: you can trigger scenes based on who is home, not just whether anyone is.\n\nIf you received a quote or consulted an integrator more than eighteen months ago, it is worth a fresh conversation. The device options, pricing, and what is possible have all shifted.',
        callout:
          'Thread-based accessories require a Thread border router on the network. An Apple TV 4K or HomePod with Thread support fills this role automatically. An integrator who does not mention this in the scoping phase has not done enough recent installs.',
      },
      {
        heading: 'Choosing the right integrator',
        body: 'India has few HomeKit specialists relative to the platform\'s capabilities. The broader market has general electricians and AV installers who will take on the work. The difference matters: a general electrician can replace switches; a HomeKit specialist configures the software layer, designs automations, understands Thread topology, and knows how Apple\'s ecosystem behaves across iOS updates.\n\nWhen evaluating an integrator, ask for examples of completed installations from the past twelve months, ask specifically about their experience with Thread accessories and Indian electrical standards, and ask what happens when something stops working six months later.\n\nAn integrator who cannot answer the support question clearly is one who will be difficult to reach when you need them. Post-installation support is part of the product, not an afterthought.',
        callout:
          'The right integrator makes the system disappear into your home. The wrong one leaves you with a system you manage around rather than a home that works for you.',
      },
    ],
  },
  {
    slug: 'what-happens-in-a-smart-home-consultation',
    title: 'What happens in a smart home consultation, and what it actually costs',
    tag: 'Consultation',
    readingTime: '4 min read',
    intro:
      'People searching for what a smart home consultation costs in Siliguri are often surprised by the answer: nothing. Every Gargoyle visit, including the first one, is free. Here is what actually happens when our founder visits your home, what gets assessed, what you walk away with, and why there is no fee attached.',
    sections: [
      {
        heading: 'The visit itself',
        body: 'A Gargoyle consultation is a site visit, not a sales call. Our founder comes to your home directly, whether you are in central Siliguri or elsewhere in North Bengal, and spends roughly ninety minutes to two hours walking through it room by room.\n\nThere is no slide deck and no script. We ask how your household actually lives: who comes home first, which rooms get used after dark, whether the children\'s rooms need different scenes from the rest of the house, how often the power goes out where you are. Those answers shape the system more than any product brochure does.\n\nYou do not need to prepare anything in advance. If you already have a clear idea of what you want automated, that helps, but plenty of homeowners start with nothing more specific than wanting the home to feel less manual. That is a fine place to begin.',
        callout:
          'We do not bring a quote to the first visit. We bring a notebook.',
      },
      {
        heading: 'What gets assessed',
        body: 'The technical part of the visit is unglamorous and necessary. We open your distribution board and check the age and condition of the wiring. We look at whether your switch boxes are single or multi-gang, because that decides which HomeKit switches will physically fit. We check for neutral wires at each switch location, since that determines whether you need bypass-capacitor hardware.\n\nWe also walk the home for Wi-Fi coverage, room by room, noting where the signal drops and where a mesh node would help. North Bengal\'s combination of thick walls, monsoon humidity, and frequent power cuts means a network that looks fine on paper can still misbehave in practice, so we test it in person rather than guessing from a floor plan.\n\nNone of this asks anything of you beyond letting us look. We photograph the board, the switch locations, and any awkward spots, false ceilings, exposed conduit, older wiring, so the scope that follows is based on what is actually there.',
        callout:
          'If an integrator quotes you a number before seeing your distribution board, that number is a guess.',
      },
      {
        heading: 'What you walk away with',
        body: 'Within 48 hours of the visit, you receive a written scope: what we would automate, which devices we would use and why, and an itemised price range built from our actual price list, not a ballpark figure. If your budget does not stretch to the whole home at once, we say so plainly and suggest a sensible first phase rather than padding the proposal to look bigger than it is.\n\nYou also leave with a clearer picture of your own home: where the wiring is older than you thought, where the Wi-Fi is weaker than you assumed, what a realistic installation timeline looks like. Some homeowners tell us the visit was useful even when they decided not to proceed right away. That is fine. The information is yours either way.',
      },
      {
        heading: 'Why the consultation is free',
        body: 'We do not charge for the visit because charging for it would change what it is. A paid consultation creates pressure to justify the fee with a sale. A free one lets us tell you honestly if your home is a good fit for HomeKit, or if a phased approach makes more sense than what you first asked for.\n\nThe cost of the visit, the founder\'s time and the travel, is something we absorb as part of how we find the right clients. It is not recovered by inflating the installation price afterward; our pricing page shows the same itemised numbers we would quote anyone. If you compare our scope against a phone-only estimate from elsewhere, ours will usually look more detailed, and occasionally a little higher, because it is based on what your home actually needs rather than a generic package.\n\nIf you are in Siliguri or anywhere in North Bengal and want a straight answer about what HomeKit would look like, and cost, in your home, book a visit through the contact page. There is no obligation attached, and there never will be.',
      },
    ],
  },
];

const relatedMap: Record<string, string[]> = {
  'what-a-smart-home-costs-in-india': [
    'homekit-smart-home-installation-india',
    'smart-home-new-build-vs-retrofit',
  ],
  'apple-homekit-vs-alexa-google-home-privacy': [
    'what-a-smart-home-costs-in-india',
    'homekit-smart-home-installation-india',
  ],
  'smart-home-new-build-vs-retrofit': [
    'what-a-smart-home-costs-in-india',
    'smart-home-power-cuts-weak-wifi-india',
  ],
  'smart-home-power-cuts-weak-wifi-india': [
    'smart-home-new-build-vs-retrofit',
    'homekit-smart-home-installation-india',
  ],
  'homekit-smart-home-installation-india': [
    'what-a-smart-home-costs-in-india',
    'smart-home-new-build-vs-retrofit',
  ],
  'what-happens-in-a-smart-home-consultation': [
    'what-a-smart-home-costs-in-india',
    'homekit-smart-home-installation-india',
  ],
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const containerRef = useRef<HTMLDivElement>(null);

  const post = posts.find((p) => p.slug === slug);
  const related = post
    ? (relatedMap[post.slug] ?? [])
        .map((s) => posts.find((p) => p.slug === s))
        .filter(Boolean) as Post[]
    : [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.post-title', {
        y: 60,
        autoAlpha: 0,
        duration: 1,
        ease: 'power4.out',
      });

      gsap.from('.post-meta', {
        y: 20,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.from('.post-body', {
        y: 30,
        autoAlpha: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.35,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F1EEE6] flex flex-col items-center justify-center px-6">
        <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/40 mb-6">
          Not found
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-normal text-[#2A2D30] mb-10 text-center">
          ARTICLE NOT FOUND
        </h1>
        <Link
          to="/blog"
          className="group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-[#2A2D30]/60 hover:text-[#2A2D30] transition-colors duration-300"
        >
          <ArrowLeft strokeWidth={2} className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform duration-300" />
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="min-h-screen text-[#2A2D30] selection:bg-[#2A2D30] selection:text-[#F1EEE6] flex flex-col font-sans"
    >
      <Helmet>
        <title>{post.title} | Gargoyle HomeKit India</title>
        <meta name="description" content={post.intro.slice(0, 160)} />
      </Helmet>
      {/* Hero */}
      <section className="w-full bg-[#F1EEE6] pt-44 md:pt-52 pb-20 md:pb-28 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/blog"
            className="post-meta group inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-[#2A2D30]/40 hover:text-[#2A2D30]/70 transition-colors duration-300 mb-12 block"
          >
            <ArrowLeft strokeWidth={2} className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform duration-300" />
            The Gargoyle Journal
          </Link>

          <div className="post-meta flex items-center gap-4 mb-10">
            <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2A2D30]/60 border border-[#2A2D30]/15 rounded-full px-3 py-1.5">
              {post.tag}
            </span>
            <span className="text-[11px] text-[#2A2D30]/40 font-light tracking-wide">
              {post.readingTime}
            </span>
          </div>

          <h1 className="post-title font-display text-[2.8rem] md:text-[4.5rem] lg:text-[5.5rem] leading-[0.95] tracking-normal font-normal text-[#2A2D30] mb-10">
            {post.title}
          </h1>

          <p className="post-meta text-[18px] text-[#2A2D30]/65 font-light leading-[1.75] tracking-wide max-w-2xl">
            {post.intro}
          </p>
        </div>
      </section>

      {/* Article Body */}
      <section className="w-full bg-[#F1EEE6] pb-28 md:pb-40 px-6">
        <div className="max-w-4xl mx-auto post-body">
          <div className="border-t border-[#2A2D30]/10 pt-16 space-y-20">
            {post.sections.map((section, i) => (
              <ArticleSection key={i} section={section} />
            ))}
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="w-full bg-[#000000] py-24 md:py-36 px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/40 mb-12">
              Continue reading
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="group relative rounded-3xl border border-[#F1EEE6]/[0.05] hover:border-[#F1EEE6]/[0.12] bg-[#0A0A0A] transition-all duration-700 overflow-hidden flex flex-col p-8 md:p-10"
                >
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-8">
                      <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A3A3A3] border border-[#2a2a2a] rounded-full px-3 py-1.5 group-hover:border-[#444] group-hover:text-[#C8C8C8] transition-all duration-500">
                        {rel.tag}
                      </span>
                      <span className="text-[11px] text-[#A3A3A3] font-light tracking-wide">
                        {rel.readingTime}
                      </span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-normal text-white tracking-normal mb-6 leading-[1.1] group-hover:text-[#F1EEE6] transition-colors duration-500 flex-1">
                      {rel.title}
                    </h3>
                    <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.15em] uppercase text-[#A3A3A3] group-hover:text-[#F1EEE6]/70 transition-colors duration-500">
                      <BookOpen strokeWidth={1.5} className="w-3.5 h-3.5" />
                      <span>Read the guide</span>
                      <ArrowRight strokeWidth={2} className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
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

      {/* Footer */}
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
                    { to: '/blog', label: 'Journal' },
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

function ArticleSection({ section }: { section: PostSection }) {
  return (
    <div>
      <h2 className="font-display text-2xl md:text-3xl font-normal text-[#2A2D30] tracking-normal mb-6 leading-[1.1]">
        {section.heading}
      </h2>
      {section.body.split('\n\n').map((para, i) => (
        <p
          key={i}
          className="text-[17px] text-[#2A2D30]/70 font-light leading-[1.8] tracking-wide mb-5 last:mb-0"
        >
          {para}
        </p>
      ))}
      {section.callout && (
        <div className="mt-8 border-l-2 border-[#2A2D30]/20 pl-6">
          <p className="text-[15px] text-[#2A2D30]/55 font-light leading-[1.75] tracking-wide italic font-serif">
            {section.callout}
          </p>
        </div>
      )}
    </div>
  );
}
