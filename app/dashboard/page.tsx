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
} from "lucide-react";

export default function DashboardPage() {
  
  const hasTeam = true;

  return (
    <main
      className={`min-h-screen px-4 py-6 ${
        hasTeam
          ? "bg-background"
          : "bg-gradient-to-b from-secondary/20 to-background"
      }`}
    >
      {/* Top Bar*/}
      {hasTeam && (
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <h1 className="font-serif text-lg font-semibold tracking-tight">
            Only<span className="text-primary">Founders</span>
          </h1>

          <div className="relative">
            <Bell size={20} className="text-muted" />
            <span className="absolute top-0 right-0 h-2 w-2 bg-red-600 rounded-full" />
          </div>
        </div>
      )}

      {/* Header */}
      <header className="mt-6 flex justify-between items-start">
        <div>
          <p className="text-[11px] tracking-[0.26em] uppercase text-primary/80 font-sans font-semibold">
            Student Dashboard
          </p>

          {hasTeam ? (
            <h1 className="mt-2 text-[32px] font-serif font-semibold leading-tight">
              Hello, <span className="italic font-medium">Rohan</span>
            </h1>
          ) : (
            <h1 className="mt-2 text-[34px] font-serif font-semibold leading-tight">
              Arjun Mehta
            </h1>
          )}

          <p className="mt-2 flex items-center gap-2 text-muted font-sans text-[15px] font-medium">
            {hasTeam && <GraduationCap size={16} className="text-primary" />}
            Indian Institute of Technology, Bombay
          </p>
        </div>

        <div className="h-14 w-14 rounded-full border border-border flex items-center justify-center text-primary font-serif">
          {hasTeam ? "R" : "AM"}
        </div>
      </header>

      {/* Has team=false */}
      {!hasTeam && (
        <>
          {/* Branding */}
            <section className="flex flex-col items-center text-center mt-14">
            {/* Logo Placeholder */}
            <div className="mt-12 mb-6 flex justify-center">
                <div className="h-20 w-20 rounded-2xl bg-surface border border-border flex items-center justify-center">
                <span className="text-xs text-muted font-sans">
                    ONLYFOUNDERS
                </span>
                </div>
            </div>

            <h2 className="text-[30px] font-serif font-semibold">
                <span className="italic font-medium">Only</span>{" "}
                <span className="text-primary font-bold tracking-[0.02em]">FOUNDERS</span>
            </h2>

            <p className="mt-2 text-[11px] tracking-[0.32em] uppercase text-muted font-sans font-semibold">
                Hackathon Portal
            </p>
            </section>


          <p className="mt-10 px-6 text-center text-muted font-sans leading-relaxed">
            Your portfolio is empty. Initialize your startup journey.
          </p>

          {/* Action Cards */}
          <section className="mt-10 flex flex-col gap-4">
            {/* Create Team */}
            <Link
              href="/team/create"
              className="group w-full bg-surface border border-border rounded-md p-5 flex items-center justify-between transition-all hover:border-primary"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center text-primary">
                  <Plus size={20} />
                </div>
                <div>
                  <h3 className="text-[20px] font-sans font-semibold">
                    Create Team
                  </h3>
                  <p className="mt-1 text-[14px] text-muted/70 font-sans font-medium">
                    Register a new startup idea
                  </p>
                </div>
              </div>
              <ArrowRight className="text-muted group-hover:text-primary" />
            </Link>

            {/* Join Team */}
            <Link
              href="/team/join"
              className="group w-full bg-surface border border-border rounded-md p-5 flex items-center justify-between transition-all hover:border-primary"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-background flex items-center justify-center text-primary">
                  <KeySquare size={20} />
                </div>
                <div>
                  <h3 className="text-[20px] font-sans font-semibold">
                    Join Team
                  </h3>
                  <p className="mt-1 text-[14px] text-muted/70 font-sans font-medium">
                    Enter access code
                  </p>
                </div>
              </div>
              <ArrowRight className="text-muted group-hover:text-primary" />
            </Link>
          </section>
        </>
      )}

      {/* has team=true */}
      {hasTeam && (
        <>
          {/* Membership Card */}
          <section className="mt-8 bg-surface border border-border rounded-md p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[11px] tracking-[0.28em] uppercase text-muted font-sans font-semibold">
                  Membership
                </p>
                <p className="mt-2 text-sm text-muted font-sans font-medium">
                  OF-IITB-24-8821
                </p>

                <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-muted font-sans font-semibold">
                  Team Name
                </p>
                <h3 className="text-[26px] font-serif font-semibold leading-tight">
                  Quantum{" "}
                  <span className="italic text-primary font-medium">Ventures</span>
                </h3>
              </div>

              <div className="flex flex-col items-end gap-3">
                <span className="px-3 py-1 text-xs border border-primary text-primary rounded-full">
                  ● APPROVED
                </span>
                <div className="h-10 w-10 rounded-lg bg-primary/30" />
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center text-xs text-muted">
              <div className="flex -space-x-2">
                <div className="h-7 w-7 rounded-full bg-muted" />
                <div className="h-7 w-7 rounded-full bg-muted" />
                <div className="h-7 w-7 rounded-full bg-muted" />
              </div>
              <span>VALID THRU 12/26</span>
            </div>
          </section>

          {/* Countdown */}
          <section className="mt-6 bg-surface border border-border rounded-md p-5 flex justify-between items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-muted">
                Hackathon Ends In
              </p>
              <p className="mt-3 text-[26px] font-serif font-semibold tracking-tight">
                02 <span className="text-sm font-sans font-semibold">D</span> 14{" "}
                <span className="text-sm font-sans font-semibold">H</span> 30{" "}
                <span className="text-sm font-sans font-semibold">M</span>
              </p>
            </div>
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
              <Hourglass className="text-primary" />
            </div>
          </section>

          {/* Action Cards */}
          <section className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-surface border border-border rounded-md p-4">
              <ClipboardList className="text-muted" />
              <h4 className="mt-4 font-sans font-semibold">
                Pending Tasks
              </h4>
              <p className="text-sm text-muted mt-1 font-sans font-medium">
                Submit Pitch Deck
              </p>
            </div>

            <div className="bg-surface border border-border rounded-md p-4 relative">
              <Megaphone className="text-muted" />
              <span className="absolute top-3 right-3 h-2 w-2 bg-red-600 rounded-full" />
              <h4 className="mt-4 font-sans font-semibold">
                Alerts
              </h4>
              <p className="text-sm text-red-500 mt-1 font-sans font-medium">
                Action Required
              </p>
            </div>
          </section>

          {/* Schedule */}
          <section className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-[26px] font-semibold leading-tight">Schedule</h3>
              <span className="text-primary text-sm uppercase tracking-[0.22em] font-sans font-semibold">
                View Full
              </span>
            </div>

            {[
              {
                title: "Ideation Phase",
                time: "10:00 AM - 01:00 PM",
              },
              {
                title: "Mentorship Round",
                time: "02:30 PM - 04:30 PM",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="mb-4 bg-surface border border-border rounded-md p-4 flex justify-between items-center"
              >
                <div className="flex gap-4">
                  <div className="text-center">
                    <p className="text-[11px] text-muted font-sans font-semibold tracking-[0.18em]">OCT</p>
                    <p className="text-lg font-serif font-semibold">24</p>
                  </div>
                  <div>
                    <p className="font-sans font-semibold">
                      {item.title}
                    </p>
                    <p className="text-sm text-muted mt-1 font-sans font-medium">
                      {item.time}
                    </p>
                  </div>
                </div>
                <ArrowRight className="text-muted" />
              </div>
            ))}
          </section>
        </>
      )}

      <footer className="mt-16 text-center text-xs text-muted font-sans">
        © 2026 ONLYFOUNDERS
      </footer>
    </main>
  );
}
