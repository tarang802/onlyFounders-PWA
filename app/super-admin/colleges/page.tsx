"use client";

import { useState } from "react";
import { Search, Plus, TrendingUp, Users, ChevronRight, Building2, Edit2, Trash2, UserPlus, X } from "lucide-react";
import Link from "next/link";
import SuperAdminBottomNav from "../../components/SuperAdminBottomNav";

type CollegeStatus = "Active" | "Onboarding" | "Pending";

type College = {
  id: string;
  name: string;
  users: number;
  teams: number;
  location: string;
  status: CollegeStatus;
  admin: string;
};

const initialColleges: College[] = [
  { id: "1", name: "IIT Bombay", users: 1204, teams: 89, location: "Mumbai, MH", status: "Active", admin: "Dr. Sharma" },
  { id: "2", name: "IIT Delhi", users: 980, teams: 72, location: "New Delhi", status: "Active", admin: "Prof. Gupta" },
  { id: "3", name: "BITS Pilani", users: 756, teams: 54, location: "Pilani, RJ", status: "Active", admin: "Dr. Bansal" },
  { id: "4", name: "VIT Vellore", users: 1102, teams: 81, location: "Vellore, TN", status: "Active", admin: "Dr. Kumar" },
  { id: "5", name: "IIT Madras", users: 45, teams: 3, location: "Chennai, TN", status: "Onboarding", admin: "Prof. Iyer" },
  { id: "6", name: "Anna University", users: 0, teams: 0, location: "Chennai, TN", status: "Pending", admin: "Pending" },
];

const statusStyles: Record<CollegeStatus, string> = {
  Active: "bg-green-500/20 text-green-400 border-green-500/30",
  Onboarding: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Pending: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

export default function SuperAdminCollegesPage() {
  const [colleges, setColleges] = useState<College[]>(initialColleges);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<CollegeStatus | "All">("All");
  const [editingCollege, setEditingCollege] = useState<College | null>(null);
  const [editForm, setEditForm] = useState({ name: "", location: "", status: "Active" as CollegeStatus });

  const totalUsers = colleges.reduce((sum, c) => sum + c.users, 0);
  const activeColleges = colleges.filter((c) => c.status === "Active").length;

  const filteredColleges = colleges.filter(
    (college) =>
      (filterStatus === "All" || college.status === filterStatus) &&
      (college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        college.admin.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this college? This action cannot be undone.")) {
      setColleges((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleEdit = (college: College) => {
    setEditingCollege(college);
    setEditForm({
      name: college.name,
      location: college.location,
      status: college.status,
    });
  };

  const handleSaveEdit = () => {
    if (!editingCollege) return;
    if (!editForm.name) {
      alert("College name is required");
      return;
    }

    setColleges((prev) =>
      prev.map((c) =>
        c.id === editingCollege.id
          ? { ...c, name: editForm.name, location: editForm.location, status: editForm.status }
          : c
      )
    );
    setEditingCollege(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pb-28 relative overflow-hidden">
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
            <Building2 className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-white">
              Manage Colleges
            </h1>
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em]">
              Super Admin Portal
            </p>
          </div>
        </div>
        <Link
          href="/super-admin/colleges/create"
          className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-black font-semibold px-4 py-2 rounded-lg transition-all text-sm"
        >
          <Plus className="w-4 h-4" />
          Add
        </Link>
      </header>

      <div className="relative z-10 px-6 py-6 max-w-4xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-[#121212] border border-[#262626] rounded-xl p-5 hover:border-primary/30 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Total Colleges</p>
              <Building2 className="w-5 h-5 text-gray-600" />
            </div>
            <p className="text-3xl font-bold text-white">{colleges.length}</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-500">{activeColleges} active</span>
            </div>
          </div>

          <div className="bg-[#121212] border border-[#262626] rounded-xl p-5 hover:border-primary/30 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500">Total Students</p>
              <Users className="w-5 h-5 text-gray-600" />
            </div>
            <p className="text-3xl font-bold text-white">{totalUsers.toLocaleString()}</p>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-500">+5.2%</span>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              placeholder="Search colleges, admins..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#121212] border border-[#262626] rounded-lg px-12 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(["All", "Active", "Onboarding", "Pending"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${filterStatus === status
                  ? "bg-primary text-black"
                  : "bg-[#121212] border border-[#262626] text-gray-400 hover:border-primary hover:text-primary"
                }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* College List */}
        <div className="space-y-3">
          {filteredColleges.map((college) => (
            <div
              key={college.id}
              className="bg-[#121212] border border-[#262626] rounded-xl p-4 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-serif text-sm">
                    {college.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{college.name}</p>
                    <p className="text-xs text-gray-500">{college.location} • Admin: {college.admin}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider border ${statusStyles[college.status]}`}>
                  {college.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <span className="text-white font-semibold">{college.users.toLocaleString()}</span>
                    <span className="text-gray-500 ml-1">students</span>
                  </div>
                  <div>
                    <span className="text-white font-semibold">{college.teams}</span>
                    <span className="text-gray-500 ml-1">teams</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/super-admin/colleges/${college.id}/admins`}
                    className="p-2 text-gray-500 hover:text-primary transition-colors"
                    title="Manage Admins"
                  >
                    <UserPlus className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleEdit(college)}
                    className="p-2 text-gray-500 hover:text-primary transition-colors"
                    title="Edit College"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(college.id)}
                    className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                    title="Delete College"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredColleges.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            No colleges found matching your criteria.
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editingCollege && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div className="bg-[#121212] border border-[#262626] rounded-xl p-6 w-full max-w-md relative">
            <button
              onClick={() => setEditingCollege(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="font-serif text-xl font-bold text-white mb-6">Edit College</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                  College Name *
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#262626] text-white py-3 px-4 focus:outline-none focus:border-primary transition-colors text-sm rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  className="w-full bg-[#0A0A0A] border border-[#262626] text-white py-3 px-4 focus:outline-none focus:border-primary transition-colors text-sm rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                  Status
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Active", "Onboarding", "Pending"] as CollegeStatus[]).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setEditForm({ ...editForm, status })}
                      className={`py-2 px-3 rounded-lg text-sm font-semibold transition-all ${editForm.status === status
                          ? status === "Active"
                            ? "bg-green-500/20 text-green-400 border border-green-500"
                            : status === "Onboarding"
                              ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500"
                              : "bg-gray-500/20 text-gray-400 border border-gray-500"
                          : "bg-[#0A0A0A] border border-[#262626] text-gray-500 hover:border-gray-500"
                        }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setEditingCollege(null)}
                  className="flex-1 border border-[#262626] text-gray-400 font-semibold py-3 rounded-lg hover:border-gray-500 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-primary hover:bg-primary-hover text-black font-semibold py-3 rounded-lg transition-colors text-sm"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <SuperAdminBottomNav />
    </div>
  );
}
