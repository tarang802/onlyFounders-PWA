"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Users, Plus, ArrowRight, TrendingUp, Search } from "lucide-react";
import SuperAdminBottomNav from "../../components/SuperAdminBottomNav";

type College = {
    id: string;
    name: string;
    location: string;
    students: number;
    teams: number;
    status: "Active" | "Onboarding" | "Pending";
};

const colleges: College[] = [
    { id: "1", name: "IIT Bombay", location: "Mumbai, MH", students: 1204, teams: 89, status: "Active" },
    { id: "2", name: "IIT Delhi", location: "New Delhi", students: 980, teams: 72, status: "Active" },
    { id: "3", name: "BITS Pilani", location: "Pilani, RJ", students: 756, teams: 54, status: "Active" },
    { id: "4", name: "VIT Vellore", location: "Vellore, TN", students: 1102, teams: 81, status: "Active" },
    { id: "5", name: "IIT Madras", location: "Chennai, TN", students: 45, teams: 3, status: "Onboarding" },
];

export default function SuperAdminDashboard() {
    const [searchQuery, setSearchQuery] = useState("");

    const totalColleges = colleges.length;
    const activeColleges = colleges.filter((c) => c.status === "Active").length;
    const totalStudents = colleges.reduce((sum, c) => sum + c.students, 0);
    const totalTeams = colleges.reduce((sum, c) => sum + c.teams, 0);

    const filteredColleges = colleges.filter(
        (college) =>
            college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            college.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen pb-28 bg-[#0A0A0A] text-white relative overflow-hidden">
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
                        <span className="text-primary text-[10px] font-bold">SA</span>
                    </div>
                    <div>
                        <h1 className="font-serif text-lg font-bold text-white">
                            Only<span className="text-primary">Founders</span>
                        </h1>
                        <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em]">
                            Super Admin Portal
                        </p>
                    </div>
                </div>
            </header>

            <div className="relative z-10 px-6 py-6 max-w-4xl mx-auto">
                {/* Welcome */}
                <section className="mb-8">
                    <h2 className="text-3xl font-serif font-bold text-white mb-2">
                        Welcome, <span className="text-primary">Super Admin</span>
                    </h2>
                    <p className="text-sm text-gray-400">
                        Manage colleges, onboard institutions, and oversee the network.
                    </p>
                </section>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    <div className="bg-[#121212] border border-[#262626] rounded-lg p-4 text-center hover:border-primary/30 transition-colors">
                        <p className="text-2xl font-bold text-white mb-1">{totalColleges}</p>
                        <p className="text-[9px] text-gray-500 uppercase tracking-widest">Colleges</p>
                    </div>
                    <div className="bg-[#121212] border border-primary/30 rounded-lg p-4 text-center">
                        <p className="text-2xl font-bold text-primary mb-1">{activeColleges}</p>
                        <p className="text-[9px] text-gray-500 uppercase tracking-widest">Active</p>
                    </div>
                    <div className="bg-[#121212] border border-[#262626] rounded-lg p-4 text-center hover:border-primary/30 transition-colors">
                        <p className="text-2xl font-bold text-white mb-1">{totalStudents.toLocaleString()}</p>
                        <p className="text-[9px] text-gray-500 uppercase tracking-widest">Students</p>
                    </div>
                    <div className="bg-[#121212] border border-[#262626] rounded-lg p-4 text-center hover:border-primary/30 transition-colors">
                        <p className="text-2xl font-bold text-white mb-1">{totalTeams}</p>
                        <p className="text-[9px] text-gray-500 uppercase tracking-widest">Teams</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <Link
                        href="/super-admin/colleges"
                        className="bg-[#121212] border border-[#262626] rounded-xl p-5 hover:border-primary/50 transition-all group"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                                <Building2 className="w-5 h-5 text-primary" />
                            </div>
                            <h3 className="font-serif font-semibold text-white">Manage Colleges</h3>
                        </div>
                        <p className="text-xs text-gray-500 mb-4">View and edit all institutions</p>
                        <span className="text-primary text-xs uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                            View All <ArrowRight className="w-3 h-3" />
                        </span>
                    </Link>

                    <Link
                        href="/super-admin/colleges/create"
                        className="bg-[#121212] border border-[#262626] rounded-xl p-5 hover:border-green-500/50 transition-all group"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                                <Plus className="w-5 h-5 text-green-500" />
                            </div>
                            <h3 className="font-serif font-semibold text-white">Onboard College</h3>
                        </div>
                        <p className="text-xs text-gray-500 mb-4">Add new institution to network</p>
                        <span className="text-green-500 text-xs uppercase tracking-widest flex items-center gap-1 group-hover:gap-2 transition-all">
                            Create New <ArrowRight className="w-3 h-3" />
                        </span>
                    </Link>
                </div>

                {/* Recent Colleges */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-serif text-xl font-bold text-white">Recent Colleges</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-[#121212] border border-[#262626] rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary transition-colors w-40"
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        {filteredColleges.slice(0, 5).map((college) => (
                            <div
                                key={college.id}
                                className="bg-[#121212] border border-[#262626] rounded-xl p-4 flex items-center justify-between hover:border-primary/30 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-serif text-sm">
                                        {college.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white">{college.name}</p>
                                        <p className="text-xs text-gray-500">{college.location}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="text-right">
                                        <p className="text-sm font-semibold text-white">{college.students}</p>
                                        <p className="text-[9px] text-gray-500 uppercase">Students</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-semibold text-white">{college.teams}</p>
                                        <p className="text-[9px] text-gray-500 uppercase">Teams</p>
                                    </div>
                                    <span
                                        className={`px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider ${college.status === "Active"
                                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                                : college.status === "Onboarding"
                                                    ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                                                    : "bg-gray-500/20 text-gray-400 border border-gray-500/30"
                                            }`}
                                    >
                                        {college.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredColleges.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                            No colleges found matching your search.
                        </div>
                    )}
                </section>
            </div>

            {/* Bottom Navigation */}
            <SuperAdminBottomNav />
        </div>
    );
}
