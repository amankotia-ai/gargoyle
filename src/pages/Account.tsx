import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { LogIn, LogOut, User, Send, Wrench, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

type ServiceRequest = {
  id: string;
  subject: string;
  details: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: number;
};

function StatusBadge({ status }: { status: ServiceRequest['status'] }) {
  const dotColor =
    status === 'open'
      ? 'bg-amber-500'
      : status === 'in_progress'
        ? 'bg-[#2A2D30]/40'
        : 'bg-emerald-500';

  const label = status === 'in_progress' ? 'In Progress' : status === 'open' ? 'Open' : 'Resolved';

  return (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[9px] font-semibold tracking-[0.2em] uppercase bg-[#2A2D30]/[0.03] text-[#2A2D30]/70 ring-1 ring-[#2A2D30]/[0.06]">
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
      {label}
    </span>
  );
}

function ServiceRequestItem({ request }: { request: ServiceRequest }) {
  return (
    <div className="p-5 rounded-2xl border border-[#2A2D30]/[0.06] hover:border-[#2A2D30]/15 transition-all duration-300">
      <div className="flex items-start justify-between gap-4 mb-2">
        <h4 className="text-[15px] font-medium text-[#2A2D30]/90">{request.subject}</h4>
        <StatusBadge status={request.status} />
      </div>
      <p className="text-[12px] text-[#2A2D30]/45 tracking-wide mb-3">
        {new Date(request.createdAt).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        })}
      </p>
      <p className="text-[15px] text-[#2A2D30]/70 font-light leading-relaxed">{request.details}</p>
    </div>
  );
}

export default function Account() {
  const [isAuthed, setIsAuthed] = useState<boolean>(() => {
    return localStorage.getItem('gargoyle_authed') === '1';
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [requests, setRequests] = useState<ServiceRequest[]>(() => {
    try {
      const saved = localStorage.getItem('gargoyle_requests');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page-title', { y: 60, opacity: 0, duration: 1, ease: 'power4.out' });
      gsap.from('.account-card', { y: 80, opacity: 0, duration: 1, ease: 'power4.out', delay: 0.2 });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    localStorage.setItem('gargoyle_requests', JSON.stringify(requests));
  }, [requests]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setIsAuthed(true);
      localStorage.setItem('gargoyle_authed', '1');
    }
  };

  const handleLogout = () => {
    setIsAuthed(false);
    localStorage.removeItem('gargoyle_authed');
  };

  const submitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !details) return;
    const req: ServiceRequest = {
      id: Math.random().toString(36).slice(2),
      subject,
      details,
      status: 'open',
      createdAt: Date.now(),
    };
    setRequests((prev) => [req, ...prev]);
    setSubject('');
    setDetails('');
  };

  const openRequests = useMemo(() => requests.filter((r) => r.status !== 'resolved'), [requests]);

  return (
    <div className="min-h-screen">
      {/* ─── Hero Section (Dark) ─── */}
      <section className="bg-black py-32 md:py-48 px-6">
        <div className="max-w-5xl mx-auto text-center page-title">
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#F1EEE6]/65 mb-6">
            Your Account
          </p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal uppercase tracking-normal leading-[0.95] text-white mb-8">
            Your<br />Account
          </h1>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#A3A3A3] max-w-2xl mx-auto">
            Manage service requests, access troubleshooting guidance, and keep your smart home running seamlessly.
          </p>
        </div>
      </section>

      {/* ─── Login / Dashboard Section (Light) ─── */}
      <section className="bg-[#F1EEE6] py-32 md:py-48 px-6">
        <div className="max-w-5xl mx-auto">
          {!isAuthed ? (
            /* ── Login Card ── */
            <div className="account-card max-w-xl mx-auto border border-[#2A2D30]/[0.06] rounded-2xl p-10 md:p-14">
              <div className="flex items-center gap-3 mb-10">
                <User className="w-5 h-5 text-[#2A2D30]/60" />
                <h2 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/70">
                  Sign In
                </h2>
              </div>

              <form onSubmit={handleLogin} className="space-y-8">
                <div>
                  <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/55 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#2A2D30]/[0.08] text-[#2A2D30]/90 font-light text-[16px] placeholder-[#2A2D30]/20 focus:outline-none focus:border-[#2A2D30]/25 transition-all duration-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/55 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#2A2D30]/[0.08] text-[#2A2D30]/90 font-light text-[16px] placeholder-[#2A2D30]/20 focus:outline-none focus:border-[#2A2D30]/25 transition-all duration-500"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#2A2D30] text-[#F1EEE6] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full flex items-center justify-center gap-2.5 hover:opacity-90 transition-opacity duration-300 mt-4"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
              </form>
            </div>
          ) : (
            /* ── Authenticated Dashboard ── */
            <div className="space-y-12">
              {/* Welcome Bar */}
              <div className="account-card flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#2A2D30]/[0.06] flex items-center justify-center">
                    <User className="w-4 h-4 text-[#2A2D30]/60" />
                  </div>
                  <span className="text-[15px] font-light text-[#2A2D30]/80">Welcome back</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-transparent text-[#2A2D30]/70 hover:text-[#2A2D30] hover:bg-[#2A2D30]/[0.04] px-5 py-2.5 text-[10px] font-medium tracking-[0.15em] uppercase rounded-full flex items-center gap-2 transition-all duration-300"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>

              {/* Two-Column Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {/* Left: Raise a Service Request */}
                <div className="account-card border border-[#2A2D30]/[0.06] rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <Wrench className="w-4 h-4 text-[#2A2D30]/60" />
                    <h3 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/70">
                      Raise a Service Request
                    </h3>
                  </div>

                  <form onSubmit={submitRequest} className="space-y-8">
                    <div>
                      <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/55 mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                        className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#2A2D30]/[0.08] text-[#2A2D30]/90 font-light text-[16px] placeholder-[#2A2D30]/20 focus:outline-none focus:border-[#2A2D30]/25 transition-all duration-500"
                        placeholder="e.g., Living room lights not responding"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-medium tracking-[0.25em] uppercase text-[#2A2D30]/55 mb-2">
                        Details
                      </label>
                      <textarea
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        required
                        rows={4}
                        className="w-full px-0 py-4 bg-transparent border-0 border-b border-[#2A2D30]/[0.08] text-[#2A2D30]/90 font-light text-[16px] placeholder-[#2A2D30]/20 focus:outline-none focus:border-[#2A2D30]/25 transition-all duration-500 resize-none"
                        placeholder="Describe the issue, affected rooms/devices, and when it started."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#2A2D30] text-[#F1EEE6] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full flex items-center justify-center gap-2.5 hover:opacity-90 transition-opacity duration-300 group"
                    >
                      <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
                      Submit Request
                    </button>
                  </form>
                </div>

                {/* Right: Troubleshooting */}
                <div className="account-card border border-[#2A2D30]/[0.06] rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <CheckCircle2 className="w-4 h-4 text-[#2A2D30]/60" />
                    <h3 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/70">
                      Troubleshooting
                    </h3>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-3 group">
                      <CheckCircle2 className="w-5 h-5 text-[#2A2D30]/60 flex-shrink-0 mt-0.5" />
                      <span className="text-[15px] text-[#2A2D30]/80 font-light">
                        Ensure your iPhone and Home Hub are on the same network.
                      </span>
                    </div>

                    <div className="flex items-start gap-3 group">
                      <CheckCircle2 className="w-5 h-5 text-[#2A2D30]/60 flex-shrink-0 mt-0.5" />
                      <span className="text-[15px] text-[#2A2D30]/80 font-light">
                        Power-cycle affected devices and your Wi-Fi router.
                      </span>
                    </div>

                    <div className="flex items-start gap-3 group">
                      <CheckCircle2 className="w-5 h-5 text-[#2A2D30]/60 flex-shrink-0 mt-0.5" />
                      <span className="text-[15px] text-[#2A2D30]/80 font-light">
                        Check the Home app for accessory updates and warnings.
                      </span>
                    </div>

                    <div className="flex items-start gap-3 group">
                      <CheckCircle2 className="w-5 h-5 text-[#2A2D30]/60 flex-shrink-0 mt-0.5" />
                      <span className="text-[15px] text-[#2A2D30]/80 font-light">
                        Re-run automation scenes to verify triggers and schedules.
                      </span>
                    </div>

                    <div className="flex items-start gap-3 group">
                      <AlertTriangle className="w-5 h-5 text-[#2A2D30]/60 flex-shrink-0 mt-0.5" />
                      <span className="text-[15px] text-[#2A2D30]/80 font-light">
                        If issues persist, submit a request and our team will reach out.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Your Requests */}
              <div className="account-card">
                <h3 className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#2A2D30]/70 mb-6">
                  Your Requests
                </h3>

                {requests.length === 0 ? (
                  <p className="text-[15px] text-[#2A2D30]/50 font-light">No requests yet.</p>
                ) : (
                  <div className="space-y-4">
                    {requests.map((r) => (
                      <ServiceRequestItem key={r.id} request={r} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA Section (Dark) ─── */}
      <section className="bg-[#2A2D30] py-32 md:py-48 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-5xl md:text-7xl font-normal uppercase tracking-normal leading-[1.1] text-[#F1EEE6] mb-10">
            Need Immediate<br />Help?
          </h2>
          <p className="text-[17px] font-light tracking-wide leading-relaxed text-[#F1EEE6]/80 mb-14 max-w-xl mx-auto">
            Our support team is available to assist with urgent issues. Get in touch and we will respond as quickly as possible.
          </p>
          <Link
            to="/contact"
            className="inline-flex bg-[#F1EEE6] text-[#2A2D30] px-7 py-3.5 text-[11px] font-medium tracking-[0.15em] uppercase rounded-full hover:opacity-90 transition-opacity duration-300"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
