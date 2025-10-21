import { useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { LogIn, LogOut, User, Send, FileText, Wrench, CheckCircle2, AlertTriangle } from 'lucide-react';

type ServiceRequest = {
  id: string;
  subject: string;
  details: string;
  status: 'open' | 'in_progress' | 'resolved';
  createdAt: number;
};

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
    // Mock auth — in real app integrate Supabase/Auth provider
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
    <div className="min-h-screen pt-32 pb-20 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="page-title text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-semibold text-white mb-6">Your Account</h1>
          <p className="text-xl text-neutral-400 font-light max-w-3xl mx-auto leading-relaxed">
            Log in to raise service requests and access troubleshooting guidance.
          </p>
        </div>

        {!isAuthed ? (
          <div className="account-card p-8 bg-neutral-900 border border-neutral-800 rounded-3xl max-w-xl mx-auto">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="flex items-center gap-3 text-white">
                <User className="w-6 h-6" />
                <div className="text-lg font-medium">Sign in</div>
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300"
                  placeholder="••••••••"
                />
              </div>
              <button type="submit" className="w-full px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-2">
                <LogIn className="w-5 h-5" /> Sign in
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="account-card p-8 bg-neutral-900 border border-neutral-800 rounded-3xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-white">
                  <User className="w-6 h-6" />
                  <div className="font-medium">Welcome back</div>
                </div>
                <button onClick={handleLogout} className="px-4 py-2 bg-neutral-800 text-white rounded-full hover:bg-neutral-700 transition-colors duration-300 flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Sign out
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="account-card p-8 bg-neutral-900 border border-neutral-800 rounded-3xl">
                <div className="flex items-center gap-3 text-white mb-6">
                  <Wrench className="w-5 h-5" />
                  <div className="font-medium">Raise a Service Request</div>
                </div>
                <form onSubmit={submitRequest} className="space-y-6">
                  <div>
                    <label className="block text-sm text-neutral-400 mb-2">Subject</label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                      className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300"
                      placeholder="e.g., Living room lights not responding"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-neutral-400 mb-2">Details</label>
                    <textarea
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      required
                      rows={5}
                      className="w-full px-6 py-4 bg-neutral-900 border border-neutral-800 rounded-2xl text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors duration-300 resize-none"
                      placeholder="Describe the issue, affected rooms/devices, and when it started."
                    />
                  </div>
                  <button type="submit" className="w-full px-8 py-4 bg.white text-black rounded-full font-medium text-lg hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-2 group">
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" /> Submit Request
                  </button>
                </form>
              </div>

              <div className="account-card p-8 bg-neutral-900 border border-neutral-800 rounded-3xl">
                <div className="flex items-center gap-3 text-white mb-6">
                  <FileText className="w-5 h-5" />
                  <div className="font-medium">Troubleshooting</div>
                </div>
                <ul className="space-y-4 text-neutral-300 text-sm">
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" /> Ensure your iPhone and Home Hub are on the same network.</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" /> Power‑cycle affected devices and your Wi‑Fi router.</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" /> Check the Home app for accessory updates and warnings.</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="w-5 h-5 text-white flex-shrink-0" /> Re‑run automation scenes to verify triggers and schedules.</li>
                  <li className="flex items-start gap-3"><AlertTriangle className="w-5 h-5 text-white flex-shrink-0" /> If issues persist, submit a request and our team will reach out.</li>
                </ul>
              </div>
            </div>

            <div className="account-card p-8 bg-neutral-900 border border-neutral-800 rounded-3xl">
              <div className="text-white font-medium mb-4">Your requests</div>
              {requests.length === 0 ? (
                <div className="text-neutral-500 text-sm">No requests yet.</div>
              ) : (
                <div className="space-y-3">
                  {requests.map((r) => (
                    <div key={r.id} className="p-4 bg-neutral-800/60 rounded-2xl border border-neutral-700">
                      <div className="flex items-center justify-between">
                        <div className="text-white font-medium">{r.subject}</div>
                        <span className="text-xs text-neutral-400">{new Date(r.createdAt).toLocaleString()}</span>
                      </div>
                      <div className="text-neutral-400 text-sm mt-1">{r.details}</div>
                      <div className="text-xs mt-2 text-neutral-500">Status: {r.status.replace('_', ' ')}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


