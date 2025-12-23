import { Clock, Filter, Search, Square, TrendingUp, User } from "lucide-react";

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
    <main className="min-h-screen bg-background font-sans text-main">
      {/* Static, mobile-first admin dashboard UI built to gold/black/serif spec */}
      <div className="mx-auto max-w-md pb-10">
        <header className="border-border bg-surface/50 px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-[11px] font-sans uppercase tracking-[0.14em] text-muted">
                  Admin Dashboard
                </p>
                <p className="text-sm font-semibold text-primary">VIT CHENNAI</p>
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-green-500" />
          </div>
        </header>

        <div className="px-6 py-6">
          <h1 className="mb-6 text-3xl font-serif">
            Hello, <span className="border-b-2 border-primary">Admin</span>
          </h1>

          <div className="mb-6 grid grid-cols-2 gap-3">
            <div className="rounded-sm border border-border bg-surface p-4">
              <div className="mb-2 flex items-start justify-between">
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Submissions
                </span>
                <Square className="h-5 w-5 text-muted" />
              </div>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-semibold">142</p>
                <div className="mb-1 flex items-center gap-1 text-[11px] text-green-500">
                  <TrendingUp className="h-3 w-3" />
                  <span>12%</span>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-border bg-surface p-4">
              <div className="mb-2 flex items-start justify-between">
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Pending Grade
                </span>
                <Clock className="h-5 w-5 text-muted" />
              </div>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-semibold text-primary">28</p>
                <span className="mb-1 text-[11px] text-muted">urgent</span>
              </div>
            </div>
          </div>

          <div className="mb-6 rounded-sm border border-border bg-surface p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                Batch Status
              </span>
              <div className="text-right">
                <p className="text-2xl font-semibold">78%</p>
                <p className="text-xs text-muted">Graded</p>
              </div>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-sm border border-border bg-surface">
              <div className="h-full bg-primary" style={{ width: "78%" }} />
            </div>
          </div>

          <div className="mb-4 flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search team or ID..."
                className="w-full rounded-sm border border-border bg-surface py-3 pl-11 pr-4 text-sm text-main placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>
            <button
              type="button"
              /* placeholder: hook to open filters sheet/drawer */
              className="flex items-center justify-center rounded-sm border border-border bg-surface px-4 transition-transform duration-150 active:translate-y-[1px] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary/60"
            >
              <Filter className="h-5 w-5 text-muted" />
            </button>
          </div>

          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {filters.map((filter, idx) => (
              <button
                key={filter}
                type="button"
                /* placeholder: set active filter / fetch filtered teams */
                className={`whitespace-nowrap rounded-sm px-5 py-2 text-sm font-semibold transition-transform duration-150 active:translate-y-[1px] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary/60 ${
                  idx === 0
                    ? "bg-primary text-background"
                    : "border border-border bg-surface text-main"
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
                className="rounded-sm border border-border bg-surface p-4"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-serif font-semibold">
                      {team.name}
                    </h3>
                    {team.badge ? (
                      <span className="h-2 w-2 rounded-full bg-orange-500" />
                    ) : null}
                  </div>
                  <span
                    className={`rounded-sm px-3 py-1 text-xs font-semibold ${statusClasses[team.status]}`}
                  >
                    {team.status}
                  </span>
                </div>

                <p className="mb-3 text-xs text-muted">ID: {team.id}</p>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-muted">
                      Project: {team.project}
                    </span>
                  </div>
                  {team.score ? (
                    <div className="text-right">
                      <p className="text-[11px] text-muted">SCORE</p>
                      <p className="text-xl font-semibold text-green-500">
                        {team.score}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      /* placeholder: open grading flow for this team */
                      className="rounded-sm bg-primary px-6 py-2 text-sm font-semibold text-background transition-transform duration-150 active:translate-y-[1px] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary/70"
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
    </main>
    );
}
