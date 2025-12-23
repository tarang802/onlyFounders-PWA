/* Mobile-first submissions admin view with placeholder data and actions. */
"use client";

import { useState } from "react";
import { ExternalLink, Search, Settings, Upload, X } from "lucide-react";

type Team = {
  id: string;
  name: string;
  teamId: string;
  score: number | null;
  isFinalist: boolean;
  pptFile: string | null;
};

const initialTeams: Team[] = [
  {
    id: "1",
    name: "Nebula AI",
    teamId: "T-802",
    score: 92,
    isFinalist: true,
    pptFile: "nebula-ai-deck.pptx",
  },
  {
    id: "2",
    name: "ChaiFi",
    teamId: "T-411",
    score: 85,
    isFinalist: false,
    pptFile: null,
  },
  {
    id: "3",
    name: "AgroTech",
    teamId: "T-109",
    score: 78,
    isFinalist: false,
    pptFile: null,
  },
  {
    id: "4",
    name: "CodeWiz",
    teamId: "T-552",
    score: null,
    isFinalist: false,
    pptFile: null,
  },
  {
    id: "5",
    name: "FinFlow",
    teamId: "T-901",
    score: 89,
    isFinalist: false,
    pptFile: "finflow-deck.pptx",
  },
  {
    id: "6",
    name: "SustainBuild",
    teamId: "T-334",
    score: 65,
    isFinalist: false,
    pptFile: null,
  },
];

export default function AdminSubmissionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [teams, setTeams] = useState<Team[]>(initialTeams);

  const teamsEvaluated = teams.filter((t) => t.score !== null).length;
  const totalTeams = 45;
  const finalistsSelected = teams.filter((t) => t.isFinalist).length;
  const totalFinalists = 5;

  const handleToggleFinalist = (teamId: string) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId ? { ...team, isFinalist: !team.isFinalist } : team,
      ),
    );
  };

  const handlePPTUpload = (
    teamId: string,
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      setTeams((prev) =>
        prev.map((team) =>
          team.id === teamId ? { ...team, pptFile: file.name } : team,
        ),
      );
    }
  };

  const handleOpenPPT = (pptFile: string) => {
    // placeholder: wire to file viewer/downloader
    console.log(`Open PPT: ${pptFile}`);
  };

  const handleRemovePPT = (teamId: string) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId ? { ...team, pptFile: null } : team,
      ),
    );
  };

  const handleSettingsClick = () => {
    // placeholder: navigate to settings
    console.log("Settings clicked");
  };

  const filtered = teams.filter(
    (team) =>
      team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.teamId.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <main className="min-h-screen bg-background font-sans text-main">
      <div className="mx-auto max-w-5xl px-4 py-6 pb-10">
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-border bg-surface">
              <span className="text-lg font-serif font-semibold text-primary">
                IIT
              </span>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
                Hackathon Admin
              </p>
              <h1 className="text-xl font-serif font-semibold text-main">
                IIT Bombay
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSettingsClick}
            className="rounded-sm border border-border bg-surface p-3 transition-colors hover:bg-border active:translate-y-[1px] active:scale-[0.98]"
          >
            <Settings className="h-5 w-5 text-muted" />
          </button>
        </header>

        <section className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-sm border border-border bg-surface p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
              Teams Evaluated
            </p>
            <p className="text-4xl font-semibold text-main">
              {teamsEvaluated}
              <span className="text-2xl text-muted">/{totalTeams}</span>
            </p>
          </div>
          <div className="rounded-sm border border-border bg-surface p-5">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
              Finalists Selected
            </p>
            <p className="text-4xl font-semibold text-main">
              <span className="text-primary">{finalistsSelected}</span>
              <span className="text-2xl text-muted">/{totalFinalists}</span>
            </p>
          </div>
        </section>

        <section className="mb-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search team or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-sm border border-border bg-surface py-3 pl-11 pr-4 text-sm text-main placeholder:text-muted focus:border-primary focus:outline-none"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-sm border border-border bg-surface">
          <div className="grid grid-cols-[1.4fr_0.5fr_0.8fr_0.5fr] items-center border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <span>Team</span>
            <span>Score</span>
            <span>Deck</span>
            <span className="text-right">Finalist</span>
          </div>

          <div className="divide-y divide-border">
            {filtered.map((team) => (
              <article
                key={team.id}
                className="grid grid-cols-[1.4fr_0.5fr_0.8fr_0.5fr] items-center px-4 py-4 gap-4"
              >
                <div className="space-y-1">
                  <p className="text-lg font-serif font-semibold text-main">
                    {team.name}
                  </p>
                  <p className="text-xs text-muted">#{team.teamId}</p>
                </div>

                <div className="text-center">
                  <div
                    className={`inline-block min-w-[72px] rounded-sm border px-3 py-2 text-center text-lg font-semibold ${
                      team.score === null
                        ? "border-border text-muted"
                        : team.score >= 85
                          ? "border-primary text-primary"
                          : "border-border text-main"
                    }`}
                  >
                    {team.score ?? "-"}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {team.score !== null ? (
                    team.pptFile ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpenPPT(team.pptFile!)}
                          className="flex items-center gap-1 rounded-sm bg-primary px-3 py-2 text-xs font-semibold text-background transition-transform duration-150 active:translate-y-[1px] active:scale-[0.98]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>PPT</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemovePPT(team.id)}
                          className="rounded-sm border border-border bg-surface px-2 py-2 transition-colors hover:border-primary active:translate-y-[1px] active:scale-[0.98]"
                        >
                          <X className="h-4 w-4 text-muted" />
                        </button>
                      </>
                    ) : (
                      <label className="flex w-fit items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2 text-xs font-semibold text-muted transition-colors hover:border-primary hover:text-primary">
                        <Upload className="h-4 w-4" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept=".pptx,.ppt,.odp"
                          className="hidden"
                          onChange={(e) => handlePPTUpload(team.id, e)}
                        />
                      </label>
                    )
                  ) : (
                    <span className="text-xs text-muted">Pending</span>
                  )}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleToggleFinalist(team.id)}
                    className={`relative inline-flex h-9 w-16 items-center rounded-full transition-colors ${
                      team.isFinalist ? "bg-primary" : "bg-border"
                    }`}
                  >
                    <span
                      className={`inline-block h-7 w-7 rounded-full bg-background transition-transform ${
                        team.isFinalist ? "translate-x-7" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
