"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Plus,
  KeySquare,
  ArrowRight,
  Bell,
  GraduationCap,
  Hourglass,
  ClipboardList,
  Megaphone,
  Copy,
  Check,
  Users,
  Calendar,
  Sparkles,
  X,
  AlertTriangle,
  Clock,
  FileText,
  ChevronRight,
} from "lucide-react";
import StudentBottomNav from "../components/StudentBottomNav";

type Alert = {
  id: string;
  title: string;
  description: string;
  type: "urgent" | "warning" | "info";
  time: string;
  read: boolean;
};

type ScheduleItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  date: string;
  month: string;
  location: string;
  active: boolean;
};

type Task = {
  id: string;
  title: string;
  description: string;
  deadline: string;
  status: "pending" | "submitted" | "overdue";
};

export default function DashboardPage() {
  const hasTeam = true;
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState({ days: 2, hours: 14, minutes: 30, seconds: 45 });

  // Expanded states
  const [showAlerts, setShowAlerts] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [showTasks, setShowTasks] = useState(false);

  // Data
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: "1", title: "Pitch Deck Due Soon", description: "Your pitch deck submission is due in 24 hours. Make sure to upload before the deadline.", type: "urgent", time: "2 hours ago", read: false },
    { id: "2", title: "Mentorship Session", description: "You have been assigned a mentor. Schedule your first session.", type: "warning", time: "5 hours ago", read: false },
    { id: "3", title: "New Team Member", description: "Priya Sharma has joined your team.", type: "info", time: "1 day ago", read: true },
  ]);

  const scheduleItems: ScheduleItem[] = [
    { id: "1", title: "Ideation Phase", description: "Brainstorm and finalize your startup idea. Present to peers.", time: "10:00 AM - 01:00 PM", date: "24", month: "OCT", location: "Main Auditorium", active: true },
    { id: "2", title: "Mentorship Round", description: "One-on-one sessions with industry mentors.", time: "02:30 PM - 04:30 PM", date: "24", month: "OCT", location: "Conference Room B", active: false },
    { id: "3", title: "Technical Workshop", description: "Learn about MVP development and tech stack selection.", time: "05:00 PM - 07:00 PM", date: "24", month: "OCT", location: "Lab 201", active: false },
    { id: "4", title: "Final Pitch", description: "Present your pitch to the jury panel.", time: "10:00 AM - 02:00 PM", date: "25", month: "OCT", location: "Main Auditorium", active: false },
  ];

  const tasks: Task[] = [
    { id: "1", title: "Submit Pitch Deck", description: "Upload your startup pitch deck (PDF, max 10 slides)", deadline: "Dec 24, 11:59 PM", status: "pending" },
    { id: "2", title: "Team Photo", description: "Upload a team photo for the participant gallery", deadline: "Dec 25, 06:00 PM", status: "pending" },
    { id: "3", title: "Registration Form", description: "Complete all team member details", deadline: "Dec 22, 11:59 PM", status: "submitted" },
  ];

  const unreadAlerts = alerts.filter(a => !a.read).length;

  // Live countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) { days = 0; hours = 0; minutes = 0; seconds = 0; }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText("QNT-V42");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const markAlertRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const markAllAlertsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] px-4 py-6 pb-28 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-full h-2/3 bg-cover bg-center opacity-10 mix-blend-color-dodge"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=2444&auto=format&fit=crop')" }}
        />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent z-10" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#0A0A0A]/80 via-transparent to-[#0A0A0A] z-10" />
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md mx-auto">
        {/* Top Bar */}
        {hasTeam && (
          <div className="flex items-center justify-between pb-4 border-b border-[#262626]">
            <h1 className="font-serif text-lg font-semibold tracking-tight">
              <span className="italic font-light text-gray-300">Only</span>
              <span className="text-primary">Founders</span>
            </h1>
            <button
              onClick={() => setShowAlerts(true)}
              className="relative p-2"
            >
              <Bell size={20} className="text-gray-500 hover:text-primary transition-colors cursor-pointer" />
              {unreadAlerts > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-red-600 rounded-full text-[9px] text-white flex items-center justify-center font-bold animate-pulse">
                  {unreadAlerts}
                </span>
              )}
            </button>
          </div>
        )}

        {/* Header */}
        <header className="mt-6 flex justify-between items-start">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold">
              Student Dashboard
            </p>
            {hasTeam ? (
              <h1 className="mt-2 text-3xl font-serif font-bold leading-tight text-white">
                Hello, <span className="italic font-medium text-gray-300">Rohan</span>
              </h1>
            ) : (
              <h1 className="mt-2 text-3xl font-serif font-bold leading-tight text-white">
                Arjun Mehta
              </h1>
            )}
            <p className="mt-2 flex items-center gap-2 text-gray-400 text-sm">
              {hasTeam && <GraduationCap size={16} className="text-primary" />}
              IIT Bombay
            </p>
          </div>
          <div className="h-14 w-14 rounded-full border-2 border-primary/30 bg-gradient-to-br from-primary/20 to-[#121212] flex items-center justify-center text-primary font-serif text-xl shadow-[0_0_20px_rgba(255,215,0,0.1)]">
            {hasTeam ? "R" : "AM"}
          </div>
        </header>

        {/* No Team State */}
        {!hasTeam && (
          <>
            <section className="flex flex-col items-center text-center mt-14">
              <div className="mt-12 mb-6 flex justify-center">
                <div className="h-20 w-20 rounded-2xl bg-[#121212] border border-[#262626] flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-primary" />
                </div>
              </div>

              <h2 className="text-3xl font-serif font-bold text-white">
                <span className="italic font-medium text-gray-300">Only</span>{" "}
                <span className="text-primary">FOUNDERS</span>
              </h2>

              <p className="mt-2 text-[10px] tracking-[0.3em] uppercase text-gray-500 font-bold">
                Hackathon Portal
              </p>
            </section>

            <p className="mt-10 px-6 text-center text-gray-400 leading-relaxed">
              Your portfolio is empty. Initialize your startup journey.
            </p>

            <section className="mt-10 flex flex-col gap-4">
              <Link
                href="/team/create"
                className="group w-full bg-[#121212] border border-[#262626] rounded-xl p-5 flex items-center justify-between transition-all hover:border-primary hover:shadow-[0_0_30px_rgba(255,215,0,0.1)]"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                    <Plus size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Create Team</h3>
                    <p className="mt-1 text-sm text-gray-500">Register a new startup idea</p>
                  </div>
                </div>
                <ArrowRight className="text-gray-500 group-hover:text-primary transition-colors" />
              </Link>

              <Link
                href="/team/join"
                className="group w-full bg-[#121212] border border-[#262626] rounded-xl p-5 flex items-center justify-between transition-all hover:border-primary hover:shadow-[0_0_30px_rgba(255,215,0,0.1)]"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                    <KeySquare size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Join Team</h3>
                    <p className="mt-1 text-sm text-gray-500">Enter access code</p>
                  </div>
                </div>
                <ArrowRight className="text-gray-500 group-hover:text-primary transition-colors" />
              </Link>
            </section>
          </>
        )}

        {/* Has Team State */}
        {hasTeam && (
          <>
            {/* Premium Membership Card */}
            <section className="mt-8 mb-8">
              <div className="relative w-full aspect-[1.586/1] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_40px_rgba(255,215,0,0.05)] transition-all duration-500 group hover:shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_60px_rgba(255,215,0,0.1)] hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#0d0d0d] to-[#050505]" />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(255,215,0,0.03)_50%,transparent_100%)] group-hover:animate-pulse" />
                <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")" }} />
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-full blur-2xl" />
                <div className="absolute -left-10 -bottom-10 w-24 h-24 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-2xl" />

                <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border border-primary/40 flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.2)]">
                        <span className="text-primary text-[9px] font-black">OF</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-bold tracking-[0.3em] text-gray-500 uppercase block">Member</span>
                        <span className="text-[7px] text-gray-600 tracking-widest">SINCE 2024</span>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-11 h-8 bg-gradient-to-tr from-[#b8860b] via-[#ffd700] to-[#daa520] rounded-md shadow-[0_2px_8px_rgba(218,165,32,0.3)]">
                        <div className="absolute inset-0.5 rounded-[4px] bg-gradient-to-br from-[#ffd700] via-[#f0c800] to-[#b8860b]" />
                        <div className="absolute top-[40%] left-0 w-full h-[1px] bg-black/15" />
                        <div className="absolute left-[30%] top-0 w-[1px] h-full bg-black/10" />
                        <div className="absolute right-[30%] top-0 w-[1px] h-full bg-black/10" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <p className="font-mono text-[11px] text-gray-500 tracking-[0.2em]">OF-IITB-24-8821</p>
                  </div>

                  <div className="mt-auto">
                    <div className="flex justify-between items-end pb-3 border-b border-white/5">
                      <div>
                        <p className="text-[7px] text-gray-600 uppercase tracking-[0.2em] mb-1">Team</p>
                        <h2 className="font-serif text-2xl text-white tracking-wide">
                          Quantum <span className="text-primary italic font-medium">Ventures</span>
                        </h2>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(255,215,0,0.8)] animate-pulse" />
                        <span className="text-[8px] font-bold text-primary uppercase tracking-widest">Active</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="w-7 h-7 rounded-full border-2 border-[#0d0d0d] bg-gradient-to-br from-gray-600 to-gray-800 overflow-hidden shadow-md">
                              <div className={`w-full h-full ${i === 2 ? "bg-gradient-to-br from-primary/60 to-yellow-700/60" : ""}`} />
                            </div>
                          ))}
                        </div>
                        <span className="text-[9px] text-gray-500 font-medium">+2</span>
                      </div>
                      <div className="text-right">
                        <p className="text-[7px] text-gray-600 uppercase tracking-widest">Valid Thru</p>
                        <p className="text-[10px] text-gray-400 font-mono tracking-wider">12/26</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team Code */}
              <button
                onClick={handleCopyCode}
                className="w-full mt-4 bg-[#121212] border border-[#262626] rounded-xl p-4 flex items-center justify-between hover:border-primary/50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] text-gray-500 uppercase tracking-widest">Team Code</p>
                    <p className="font-mono text-lg text-white tracking-widest">QNT-V42</p>
                  </div>
                </div>
                <div className={`p-2 rounded-lg transition-all ${copied ? "bg-green-500/20" : "bg-[#0A0A0A]"}`}>
                  {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />}
                </div>
              </button>
            </section>

            {/* Countdown */}
            <section className="bg-[#121212] border border-[#262626] rounded-xl p-5 flex justify-between items-center">
              <div>
                <p className="text-[9px] tracking-[0.2em] uppercase text-gray-500 font-bold">Hackathon Ends In</p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-white font-mono">{String(countdown.days).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500 mr-2">D</span>
                  <span className="text-3xl font-bold text-white font-mono">{String(countdown.hours).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500 mr-2">H</span>
                  <span className="text-3xl font-bold text-white font-mono">{String(countdown.minutes).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500 mr-2">M</span>
                  <span className="text-2xl font-bold text-primary font-mono">{String(countdown.seconds).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500">S</span>
                </div>
              </div>
              <div className="h-14 w-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.1)]">
                <Hourglass className="text-primary animate-pulse" />
              </div>
            </section>

            {/* Action Cards */}
            <section className="mt-6 grid grid-cols-2 gap-4">
              <button
                onClick={() => setShowTasks(true)}
                className="bg-[#121212] border border-[#262626] rounded-xl p-4 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(255,215,0,0.05)] transition-all group text-left"
              >
                <ClipboardList className="text-primary" />
                <h4 className="mt-4 font-semibold text-white">Pending Tasks</h4>
                <p className="text-sm text-gray-500 mt-1">{tasks.filter(t => t.status === "pending").length} remaining</p>
                <div className="mt-3 flex items-center gap-1 text-primary text-[9px] uppercase tracking-widest font-bold">
                  <span>View</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                onClick={() => setShowAlerts(true)}
                className="bg-[#121212] border border-[#262626] rounded-xl p-4 relative hover:border-red-500/50 transition-all text-left"
              >
                <Megaphone className="text-red-500" />
                {unreadAlerts > 0 && (
                  <span className="absolute top-3 right-3 h-5 w-5 bg-red-500 rounded-full text-[9px] text-white flex items-center justify-center font-bold animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                    {unreadAlerts}
                  </span>
                )}
                <h4 className="mt-4 font-semibold text-white">Alerts</h4>
                <p className="text-sm text-red-400 mt-1 font-medium">Action Required</p>
                <p className="mt-3 text-[9px] text-red-400 uppercase tracking-widest font-bold">{unreadAlerts} New</p>
              </button>
            </section>

            {/* Schedule */}
            <section className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-serif text-2xl font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Schedule
                </h3>
                <button
                  onClick={() => setShowSchedule(true)}
                  className="text-primary text-[9px] uppercase tracking-[0.2em] font-bold cursor-pointer hover:text-primary-hover transition-colors"
                >
                  View All
                </button>
              </div>

              {scheduleItems.slice(0, 2).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setShowSchedule(true)}
                  className={`w-full mb-3 bg-[#121212] border rounded-xl p-4 flex justify-between items-center transition-all cursor-pointer text-left ${item.active ? "border-primary/50 shadow-[0_0_15px_rgba(255,215,0,0.05)]" : "border-[#262626] hover:border-primary/30"
                    }`}
                >
                  <div className="flex gap-4 items-center">
                    <div className={`text-center px-3 py-2 rounded-lg ${item.active ? "bg-primary/20" : "bg-[#0A0A0A]"}`}>
                      <p className={`text-[9px] font-bold tracking-widest ${item.active ? "text-primary" : "text-gray-500"}`}>{item.month}</p>
                      <p className={`text-lg font-bold ${item.active ? "text-primary" : "text-white"}`}>{item.date}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="text-sm text-gray-500 mt-1">{item.time}</p>
                    </div>
                  </div>
                  {item.active && (
                    <span className="px-2 py-1 bg-primary/20 text-primary text-[8px] font-bold uppercase tracking-widest rounded-full">Live</span>
                  )}
                </button>
              ))}
            </section>
          </>
        )}

        <footer className="mt-12 text-center">
          <div className="flex items-center justify-center gap-3 text-[10px] text-gray-600 tracking-widest">
            <span className="w-12 h-px bg-[#262626]" />
            <span>© 2026 ONLYFOUNDERS</span>
            <span className="w-12 h-px bg-[#262626]" />
          </div>
        </footer>
      </div>

      {/* Alerts Modal */}
      {showAlerts && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#121212] border border-[#262626] rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#262626]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                  <Megaphone className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">Alerts</h2>
                  <p className="text-xs text-gray-500">{unreadAlerts} unread</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {unreadAlerts > 0 && (
                  <button onClick={markAllAlertsRead} className="text-xs text-primary hover:text-primary-hover transition-colors">
                    Mark all read
                  </button>
                )}
                <button onClick={() => setShowAlerts(false)} className="p-2 text-gray-500 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto max-h-[60vh] p-4 space-y-3">
              {alerts.map((alert) => (
                <button
                  key={alert.id}
                  onClick={() => markAlertRead(alert.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${!alert.read
                    ? alert.type === "urgent"
                      ? "bg-red-500/10 border-red-500/30"
                      : alert.type === "warning"
                        ? "bg-yellow-500/10 border-yellow-500/30"
                        : "bg-primary/10 border-primary/30"
                    : "bg-[#0A0A0A] border-[#262626]"
                    }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${alert.type === "urgent" ? "bg-red-500/20" : alert.type === "warning" ? "bg-yellow-500/20" : "bg-primary/20"
                      }`}>
                      {alert.type === "urgent" ? <AlertTriangle className="w-4 h-4 text-red-500" /> :
                        alert.type === "warning" ? <Clock className="w-4 h-4 text-yellow-500" /> :
                          <Bell className="w-4 h-4 text-primary" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`font-semibold ${!alert.read ? "text-white" : "text-gray-400"}`}>{alert.title}</p>
                        {!alert.read && <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />}
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{alert.description}</p>
                      <p className="text-[10px] text-gray-600 mt-2">{alert.time}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showSchedule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#121212] border border-[#262626] rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#262626]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">Full Schedule</h2>
                  <p className="text-xs text-gray-500">{scheduleItems.length} events</p>
                </div>
              </div>
              <button onClick={() => setShowSchedule(false)} className="p-2 text-gray-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[60vh] p-4 space-y-3">
              {scheduleItems.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border ${item.active ? "border-primary/50 bg-primary/5" : "border-[#262626] bg-[#0A0A0A]"
                    }`}
                >
                  <div className="flex gap-4">
                    <div className={`text-center px-3 py-2 rounded-lg flex-shrink-0 ${item.active ? "bg-primary/20" : "bg-[#121212]"}`}>
                      <p className={`text-[9px] font-bold tracking-widest ${item.active ? "text-primary" : "text-gray-500"}`}>{item.month}</p>
                      <p className={`text-xl font-bold ${item.active ? "text-primary" : "text-white"}`}>{item.date}</p>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-white">{item.title}</p>
                        {item.active && (
                          <span className="px-2 py-0.5 bg-primary/20 text-primary text-[8px] font-bold uppercase tracking-widest rounded-full animate-pulse">Live</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400 mt-1">{item.description}</p>
                      <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tasks Modal */}
      {showTasks && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#121212] border border-[#262626] rounded-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#262626]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-white">Tasks</h2>
                  <p className="text-xs text-gray-500">{tasks.filter(t => t.status === "pending").length} pending</p>
                </div>
              </div>
              <button onClick={() => setShowTasks(false)} className="p-2 text-gray-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto max-h-[60vh] p-4 space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-xl border ${task.status === "pending"
                    ? "border-yellow-500/30 bg-yellow-500/5"
                    : task.status === "submitted"
                      ? "border-green-500/30 bg-green-500/5"
                      : "border-red-500/30 bg-red-500/5"
                    }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${task.status === "pending" ? "bg-yellow-500/20" : task.status === "submitted" ? "bg-green-500/20" : "bg-red-500/20"
                        }`}>
                        <FileText className={`w-4 h-4 ${task.status === "pending" ? "text-yellow-500" : task.status === "submitted" ? "text-green-500" : "text-red-500"
                          }`} />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{task.title}</p>
                        <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                        <p className="text-[10px] text-gray-600 mt-2">Due: {task.deadline}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider ${task.status === "pending"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : task.status === "submitted"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                      }`}>
                      {task.status}
                    </span>
                  </div>
                  {task.status === "pending" && (
                    <Link
                      href="/submission"
                      className="mt-4 w-full block text-center py-2 border border-primary/30 text-primary text-sm font-semibold rounded-lg hover:bg-primary/10 transition-colors"
                    >
                      Submit Now
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <StudentBottomNav />
    </main>
  );
}
