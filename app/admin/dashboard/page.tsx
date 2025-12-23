import { Clock, Filter, Search, Square, TrendingUp, User } from "lucide-react";
import AdminBottomNav from "../../components/AdminBottomNav";

type TeamStatus = "PENDING" | "GRADED";

type Team = {
  name: string;
  id: string;
  project: string;
  status: TeamStatus;
  score?: string;
  badge?: "orange";
};

const filters = ["All Teams", "Needs Grading", "Top 10", "Disqualified"];

const teams: Team[] = [
  {
    name: "Team Quantus",
    id: "VIT-C-8821",
    project: "DeFi Aggregator",
    status: "PENDING",
    badge: "orange",
  },
  {
    name: "Pixel Punks",
    id: "VIT-C-1029",
    project: "AR Campus Map",
    status: "GRADED",
    score: "98/100",
  },
  {
    name: "Neural Net",
    id: "VIT-C-4402",
    project: "Stealth Comms",
    status: "PENDING",
    badge: "orange",
  },
  {
    name: "Code Blox",
    id: "VIT-C-5511",
    project: "BlockChain ID",
    status: "GRADED",
    score: "72/100",
  },
  {
    name: "Synthetix",
    id: "VIT-C-9901",
    project: "AI Music Gen",
    status: "PENDING",
    badge: "orange",
  },
];

const statusClasses: Record<TeamStatus, string> = {
  PENDING: "bg-orange-500/10 text-orange-500 border border-orange-500/20",
  GRADED: "bg-green-500/10 text-green-500 border border-green-500/20",
};

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white relative overflow-hidden">
      {/* Background Effects - Landing Page Style */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-0 right-0 w-full h-2/3 bg-cover bg-center opacity-10 mix-blend-color-dodge"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=2444&auto=format&fit=crop')" }}
        />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent z-10" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#0A0A0A]/80 via-transparent to-[#0A0A0A] z-10" />
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-md pb-10 relative z-10">
        <header className="border-[#2A2A2A] bg-[#121212]/80 backdrop-blur-sm px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#0A0A0A]">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-gray-500">
                  Admin Dashboard
                </p>
                <p className="text-sm font-semibold text-primary">VIT CHENNAI</p>
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
          </div>
        </header>

        <div className="px-6 py-6">
          <h1 className="mb-6 text-3xl font-serif text-white">
            Hello, <span className="border-b-2 border-primary">Admin</span>
          </h1>

          <div className="mb-6 grid grid-cols-2 gap-3">
            <div className="rounded-sm border border-[#2A2A2A] bg-[#121212] p-4 hover:border-primary/30 transition-colors">
              <div className="mb-2 flex items-start justify-between">
                <span className="text-[11px] uppercase tracking-[0.14em] text-gray-500">
                  Submissions
                </span>
                <Square className="h-5 w-5 text-gray-600" />
              </div>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-semibold text-white">142</p>
                <div className="mb-1 flex items-center gap-1 text-[11px] text-green-500">
                  <TrendingUp className="h-3 w-3" />
                  <span>12%</span>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-[#2A2A2A] bg-[#121212] p-4 hover:border-primary/30 transition-colors">
              <div className="mb-2 flex items-start justify-between">
                <span className="text-[11px] uppercase tracking-[0.14em] text-gray-500">
                  Pending Grade
                </span>
                <Clock className="h-5 w-5 text-gray-600" />
              </div>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-semibold text-primary">28</p>
                <span className="mb-1 text-[11px] text-gray-500">urgent</span>
              </div>
            </div>
          </div>

          <div className="mb-6 rounded-sm border border-[#2A2A2A] bg-[#121212] p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-gray-500">
                Batch Status
              </span>
              <div className="text-right">
                <p className="text-2xl font-semibold text-white">78%</p>
                <p className="text-xs text-gray-500">Graded</p>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-sm border border-[#2A2A2A] bg-[#0A0A0A]">
              <div className="h-full bg-primary shadow-[0_0_10px_rgba(255,215,0,0.3)]" style={{ width: "78%" }} />
            </div>
          </div>

          <div className="mb-4 flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" />
              <input
                type="text"
                placeholder="Search team or ID..."
                className="w-full rounded-sm border border-[#2A2A2A] bg-[#121212] py-3 pl-11 pr-4 text-sm text-white placeholder:text-gray-600 focus:border-primary focus:outline-none transition-colors"
              />
            </div>
            <button
              type="button"
              className="flex items-center justify-center rounded-sm border border-[#2A2A2A] bg-[#121212] px-4 transition-all duration-150 hover:border-primary active:translate-y-[1px] active:scale-[0.98]"
            >
              <Filter className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          <div className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {filters.map((filter, idx) => (
              <button
                key={filter}
                type="button"
                className={`whitespace-nowrap rounded-sm px-5 py-2 text-sm font-semibold transition-all duration-150 active:translate-y-[1px] active:scale-[0.98] ${idx === 0
                  ? "bg-primary text-black shadow-[0_0_15px_rgba(255,215,0,0.2)]"
                  : "border border-[#2A2A2A] bg-[#121212] text-gray-400 hover:border-primary hover:text-primary"
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {teams.map((team) => (
              <article
                key={team.id}
                className="rounded-sm border border-[#2A2A2A] bg-[#121212] p-4 hover:border-primary/30 transition-colors"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-serif font-semibold text-white">
                      {team.name}
                    </h3>
                    {team.badge ? (
                      <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                    ) : null}
                  </div>
                  <span
                    className={`rounded-sm px-3 py-1 text-xs font-semibold ${statusClasses[team.status]}`}
                  >
                    {team.status}
                  </span>
                </div>

                <p className="mb-3 text-xs text-gray-500">ID: {team.id}</p>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#0A0A0A]">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-gray-500">
                      Project: {team.project}
                    </span>
                  </div>
                  {team.score ? (
                    <div className="text-right">
                      <p className="text-[11px] text-gray-500">SCORE</p>
                      <p className="text-xl font-semibold text-green-500">
                        {team.score}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="rounded-sm bg-primary px-6 py-2 text-sm font-semibold text-black transition-all duration-150 hover:bg-primary-hover active:translate-y-[1px] active:scale-[0.98] shadow-[0_0_15px_rgba(255,215,0,0.2)]"
                    >
                      Grade Now
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <AdminBottomNav />
    </main>
  );
}
