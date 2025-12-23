/* Mobile-first submissions admin view with placeholder data and actions. */
"use client";

import { useState } from "react";
import { Eye, Search, Filter, ChevronDown } from "lucide-react";
import AdminBottomNav from "../../components/AdminBottomNav";

type TeamStatus = "Select" | "Not Selected" | "Not View" | "Waiting";

type Team = {
  id: string;
  name: string;
  college: string;
  hasPPT: boolean;
  status: TeamStatus;
};

const initialTeams: Team[] = [
  { id: "1", name: "Team Enigma", college: "IIT Bombay", hasPPT: true, status: "Select" },
  { id: "2", name: "CodeCrafters", college: "BITS Pilani", hasPPT: true, status: "Not Selected" },
  { id: "3", name: "Project Nova", college: "SRM University", hasPPT: true, status: "Select" },
  { id: "4", name: "ByteBandits", college: "VIT Vellore", hasPPT: false, status: "Not View" },
  { id: "5", name: "Syntactic Sugar", college: "IIIT Hyderabad", hasPPT: true, status: "Waiting" },
  { id: "6", name: "Neural Net", college: "IIT Delhi", hasPPT: true, status: "Select" },
];

const statusOptions: TeamStatus[] = ["Select", "Not Selected", "Not View", "Waiting"];

const statusColors: Record<TeamStatus, string> = {
  "Select": "bg-green-500/20 text-green-400 border-green-500/30",
  "Not Selected": "bg-red-500/20 text-red-400 border-red-500/30",
  "Not View": "bg-gray-500/20 text-gray-400 border-gray-500/30",
  "Waiting": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
};

export default function AdminSubmissionsPage() {
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const totalTeams = teams.length;
  const pendingTeams = teams.filter((t) => t.status === "Waiting" || t.status === "Not View").length;
  const selectedTeams = teams.filter((t) => t.status === "Select").length;

  const updateStatus = (id: string, status: TeamStatus) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === id ? { ...team, status } : team
      )
    );
    setOpenDropdown(null);
  };

  const filteredTeams = teams.filter(
    (team) =>
      team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.college.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white pb-28 relative overflow-hidden">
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

      {/* Header */}
      <header className="relative z-10 px-6 py-5 flex items-center justify-between border-b border-[#262626]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <span className="text-primary text-[10px] font-bold">OF</span>
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-white">
              Only<span className="text-primary">Founders</span>
            </h1>
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em]">
              Admin Dashboard
            </p>
          </div>
        </div>
      </header>

      <div className="relative z-10 px-6 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="bg-[#121212] border border-[#262626] rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white mb-1">{totalTeams}</p>
            <p className="text-[9px] text-gray-500 uppercase tracking-widest">Total</p>
          </div>
          <div className="bg-[#121212] border border-primary/30 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-primary mb-1">{pendingTeams}</p>
            <p className="text-[9px] text-gray-500 uppercase tracking-widest">Pending</p>
          </div>
          <div className="bg-[#121212] border border-[#262626] rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-white mb-1">{selectedTeams}</p>
            <p className="text-[9px] text-gray-500 uppercase tracking-widest">Selected</p>
          </div>
        </div>

        {/* Executive View Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-bold text-white">Executive View</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 text-gray-500 hover:text-primary transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-primary transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search teams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#121212] border border-[#262626] rounded-lg px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        )}

        {/* Table Header */}
        <div className="bg-[#121212] border border-[#262626] rounded-t-lg px-4 py-3 flex items-center justify-between">
          <span className="text-[10px] text-gray-500 uppercase tracking-widest flex-1">
            Team / College
          </span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest w-12 text-center">
            PPT
          </span>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest w-28 text-right">
            Status
          </span>
        </div>

        {/* Team Rows */}
        <div className="border-x border-b border-[#262626] rounded-b-lg overflow-hidden">
          {filteredTeams.map((team, index) => (
            <div
              key={team.id}
              className={`px-4 py-4 flex items-center justify-between transition-colors ${index !== filteredTeams.length - 1 ? "border-b border-[#262626]" : ""
                } ${!team.hasPPT ? "border-l-2 border-l-red-500 bg-red-500/5" : ""}`}
            >
              <div className="flex-1">
                <h3 className="font-serif text-base font-semibold text-white">
                  {team.name}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-gray-500">{team.college}</p>
                  {!team.hasPPT && (
                    <span className="text-[8px] font-bold text-red-500 bg-red-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                      Missing Doc
                    </span>
                  )}
                </div>
              </div>

              {/* PPT Icon */}
              <div className="w-12 flex justify-center">
                {team.hasPPT ? (
                  <button className="p-2 text-gray-500 hover:text-primary transition-colors">
                    <Eye className="w-5 h-5" />
                  </button>
                ) : (
                  <span className="text-gray-700">—</span>
                )}
              </div>

              {/* Status Dropdown */}
              <div className="w-28 flex justify-end relative">
                <button
                  onClick={() => setOpenDropdown(openDropdown === team.id ? null : team.id)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded border text-[10px] font-semibold uppercase tracking-wider transition-colors ${statusColors[team.status]}`}
                >
                  {team.status}
                  <ChevronDown className={`w-3 h-3 transition-transform ${openDropdown === team.id ? "rotate-180" : ""}`} />
                </button>

                {openDropdown === team.id && (
                  <div className="absolute top-full right-0 mt-1 bg-[#1A1A1A] border border-[#262626] rounded-lg shadow-xl z-20 overflow-hidden min-w-[120px]">
                    {statusOptions.map((status) => (
                      <button
                        key={status}
                        onClick={() => updateStatus(team.id, status)}
                        className={`w-full text-left px-4 py-2 text-xs hover:bg-[#262626] transition-colors ${team.status === status ? "text-primary" : "text-gray-300"
                          }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTeams.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No teams found matching your search.
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <AdminBottomNav />
    </main>
  );
}
