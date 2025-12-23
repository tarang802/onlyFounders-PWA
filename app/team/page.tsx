"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, ChevronDown, Users, KeySquare, Plus, Sparkles } from "lucide-react";
import StudentBottomNav from "../components/StudentBottomNav";

type TabType = "create" | "join";

export default function TeamPage() {
    const [activeTab, setActiveTab] = useState<TabType>("create");

    // Create Team State
    const [createForm, setCreateForm] = useState({
        teamName: "",
        institution: "",
        size: "4",
        track: "Open",
    });
    const [isCreated, setIsCreated] = useState(false);
    const [generatedCode, setGeneratedCode] = useState("");
    const [copied, setCopied] = useState(false);
    const [showInstitutions, setShowInstitutions] = useState(false);
    const [showSize, setShowSize] = useState(false);
    const [showTrack, setShowTrack] = useState(false);

    // Join Team State
    const [joinCode, setJoinCode] = useState(["", "", "", "", "", ""]);

    const institutions = ["IIT Bombay", "IIT Delhi", "IIT Madras", "BITS Pilani", "VIT Vellore", "Anna University"];
    const sizes = ["2", "3", "4", "5", "6"];
    const tracks = ["Open", "FinTech", "HealthTech", "EdTech", "AI/ML"];

    const handleCreateChange = (field: string, value: string) => {
        setCreateForm((prev) => ({ ...prev, [field]: value }));
    };

    const generateCode = () => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let code = "";
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code.slice(0, 3) + "-" + code.slice(3);
    };

    const handleCreateSubmit = () => {
        if (!createForm.teamName || !createForm.institution) {
            alert("Please fill in all required fields");
            return;
        }
        const code = generateCode();
        setGeneratedCode(code);
        setIsCreated(true);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedCode.replace("-", ""));
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleJoinCodeChange = (index: number, value: string) => {
        if (value.length > 1) return;
        const newCode = [...joinCode];
        newCode[index] = value.toUpperCase();
        setJoinCode(newCode);
        if (value && index < 5) {
            const nextInput = document.getElementById(`code-${index + 1}`);
            nextInput?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !joinCode[index] && index > 0) {
            const prevInput = document.getElementById(`code-${index - 1}`);
            prevInput?.focus();
        }
    };

    const handleJoinSubmit = () => {
        const fullCode = joinCode.join("");
        if (fullCode.length === 6) {
            console.log("Joining with code:", fullCode);
            alert("Joining team...");
        }
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center px-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div
                    className="absolute top-0 right-0 w-full h-2/3 bg-cover bg-center opacity-10 mix-blend-color-dodge"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=2444&auto=format&fit=crop')" }}
                />
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent z-10" />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#0A0A0A]/80 via-transparent to-[#0A0A0A] z-10" />
                <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            </div>

            {/* Logo */}
            <section className="mt-14 flex flex-col items-center relative z-20">
                <h1 className="font-serif text-3xl font-bold tracking-tight text-white mb-2">
                    <span className="font-serif italic font-light text-2xl text-gray-300">Only</span>
                    <span className="luxury-gradient-text uppercase tracking-widest ml-1">Founders</span>
                </h1>
            </section>

            {/* Heading */}
            <section className="mt-8 text-center relative z-20">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 border border-primary/30 mb-4 shadow-[0_0_30px_rgba(255,215,0,0.15)]">
                    <Users className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-white">
                    Your <span className="text-primary">Team</span>
                </h2>
                <p className="mt-3 text-gray-400 text-sm max-w-sm mx-auto">
                    Create a new team or join an existing one with an access code.
                </p>
            </section>

            {/* Tabs */}
            <div className="w-full max-w-md relative z-20 mt-8">
                <div className="flex bg-[#121212] border border-[#262626] rounded-xl p-1 mb-6">
                    <button
                        onClick={() => { setActiveTab("create"); setIsCreated(false); }}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === "create"
                                ? "bg-primary text-black"
                                : "text-gray-400 hover:text-white"
                            }`}
                    >
                        <Plus className="w-4 h-4" />
                        Create Team
                    </button>
                    <button
                        onClick={() => setActiveTab("join")}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === "join"
                                ? "bg-primary text-black"
                                : "text-gray-400 hover:text-white"
                            }`}
                    >
                        <KeySquare className="w-4 h-4" />
                        Join Team
                    </button>
                </div>

                {/* Create Team Tab */}
                {activeTab === "create" && !isCreated && (
                    <section className="glass-panel border border-[#2A2A2A] rounded-xl overflow-hidden animate-fade-in-up">
                        <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
                        <div className="p-6">
                            {/* Team Name */}
                            <div className="mb-5">
                                <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                                    Team Name *
                                </label>
                                <input
                                    type="text"
                                    placeholder="Name your squad"
                                    value={createForm.teamName}
                                    onChange={(e) => handleCreateChange("teamName", e.target.value)}
                                    className="w-full bg-[#0A0A0A] border-b-2 border-[#262626] text-white placeholder-gray-600 py-3 px-1 focus:outline-none focus:border-primary transition-colors text-sm"
                                />
                            </div>

                            {/* Institution */}
                            <div className="mb-5 relative">
                                <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">
                                    Institution *
                                </label>
                                <button
                                    type="button"
                                    onClick={() => { setShowInstitutions(!showInstitutions); setShowSize(false); setShowTrack(false); }}
                                    className="w-full bg-[#0A0A0A] border-b-2 border-[#262626] text-left py-3 px-1 flex items-center justify-between focus:outline-none hover:border-primary/50 transition-colors"
                                >
                                    <span className={createForm.institution ? "text-white text-sm" : "text-gray-600 text-sm"}>
                                        {createForm.institution || "Select your college"}
                                    </span>
                                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showInstitutions ? "rotate-180" : ""}`} />
                                </button>
                                {showInstitutions && (
                                    <div className="absolute top-full left-0 right-0 mt-1 bg-[#1A1A1A] border border-[#262626] rounded-lg shadow-xl max-h-48 overflow-y-auto z-30">
                                        {institutions.map((inst) => (
                                            <button key={inst} type="button" onClick={() => { handleCreateChange("institution", inst); setShowInstitutions(false); }}
                                                className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-[#262626] hover:text-primary transition-colors">
                                                {inst}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Size & Track */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="relative">
                                    <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">Size</label>
                                    <button type="button" onClick={() => { setShowSize(!showSize); setShowInstitutions(false); setShowTrack(false); }}
                                        className="w-full bg-[#0A0A0A] border-b-2 border-[#262626] text-left py-3 px-1 flex items-center justify-between focus:outline-none hover:border-primary/50 transition-colors">
                                        <span className="text-white text-sm">{createForm.size} members</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showSize ? "rotate-180" : ""}`} />
                                    </button>
                                    {showSize && (
                                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#1A1A1A] border border-[#262626] rounded-lg shadow-xl z-30">
                                            {sizes.map((size) => (
                                                <button key={size} type="button" onClick={() => { handleCreateChange("size", size); setShowSize(false); }}
                                                    className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-[#262626] hover:text-primary transition-colors">
                                                    {size} members
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div className="relative">
                                    <label className="block text-[10px] text-gray-500 uppercase tracking-widest mb-2">Track</label>
                                    <button type="button" onClick={() => { setShowTrack(!showTrack); setShowInstitutions(false); setShowSize(false); }}
                                        className="w-full bg-[#0A0A0A] border-b-2 border-[#262626] text-left py-3 px-1 flex items-center justify-between focus:outline-none hover:border-primary/50 transition-colors">
                                        <span className="text-white text-sm">{createForm.track}</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showTrack ? "rotate-180" : ""}`} />
                                    </button>
                                    {showTrack && (
                                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#1A1A1A] border border-[#262626] rounded-lg shadow-xl z-30">
                                            {tracks.map((track) => (
                                                <button key={track} type="button" onClick={() => { handleCreateChange("track", track); setShowTrack(false); }}
                                                    className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-[#262626] hover:text-primary transition-colors">
                                                    {track}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button onClick={handleCreateSubmit}
                                className="group relative w-full overflow-hidden bg-primary hover:bg-primary-hover text-black font-semibold py-4 transition-all duration-300 transform hover:scale-[1.02] shadow-[0_0_20px_rgba(255,215,0,0.15)] hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]">
                                <span className="relative z-10 flex items-center justify-center tracking-widest uppercase text-sm">
                                    Generate Code
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                        </div>
                    </section>
                )}

                {/* Create Success */}
                {activeTab === "create" && isCreated && (
                    <section className="glass-panel border border-[#2A2A2A] rounded-xl overflow-hidden animate-fade-in-up">
                        <div className="h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent" />
                        <div className="p-8 text-center">
                            <div className="mx-auto w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                                <Check className="w-8 h-8 text-green-500" />
                            </div>
                            <h2 className="font-serif text-2xl font-bold text-white mb-2">Squad Formed!</h2>
                            <p className="text-gray-500 text-sm mb-8">Share this access code with your team members.</p>
                            <button onClick={handleCopy}
                                className="w-full border-2 border-primary/30 bg-[#0A0A0A] rounded-lg p-5 mb-4 flex items-center justify-center gap-4 hover:border-primary/50 transition-colors group">
                                <span className="font-mono text-4xl font-bold text-primary tracking-[0.2em]">{generatedCode}</span>
                                {copied ? <Check className="w-6 h-6 text-green-500" /> : <Copy className="w-6 h-6 text-gray-500 group-hover:text-primary transition-colors" />}
                            </button>
                            <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-8">{copied ? "✓ Copied!" : "Tap to copy code"}</p>
                            <button onClick={() => window.location.href = "/dashboard"}
                                className="w-full border border-[#262626] text-gray-400 font-semibold py-4 rounded-lg hover:border-primary hover:text-primary transition-colors text-sm uppercase tracking-wider">
                                Continue to Dashboard
                            </button>
                        </div>
                    </section>
                )}

                {/* Join Team Tab */}
                {activeTab === "join" && (
                    <section className="glass-panel border border-[#2A2A2A] rounded-xl overflow-hidden animate-fade-in-up">
                        <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
                        <div className="px-6 py-8">
                            <p className="text-center text-gray-400 text-sm mb-6">
                                Enter the 6-character access code from your squad leader.
                            </p>

                            <div className="flex justify-between gap-2 mb-8">
                                {joinCode.map((char, i) => (
                                    <input
                                        key={i}
                                        id={`code-${i}`}
                                        type="text"
                                        maxLength={1}
                                        value={char}
                                        onChange={(e) => handleJoinCodeChange(i, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(i, e)}
                                        className="w-12 h-14 bg-[#0A0A0A] border-b-2 border-[#2A2A2A] text-center text-xl font-semibold text-white focus:outline-none focus:border-primary transition-colors"
                                    />
                                ))}
                            </div>

                            <button onClick={handleJoinSubmit}
                                className="group relative w-full overflow-hidden bg-primary hover:bg-primary-hover text-black font-semibold py-4 transition-all duration-300 transform hover:scale-[1.02] shadow-[0_0_20px_rgba(255,215,0,0.15)] hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]">
                                <span className="relative z-10 flex items-center justify-center tracking-widest uppercase text-sm">
                                    Join Team
                                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                        </div>
                    </section>
                )}
            </div>

            {/* Footer */}
            <footer className="mt-auto w-full max-w-md pt-10 pb-28 flex items-center gap-3 text-xs text-gray-600 relative z-20">
                <span className="flex-1 border-t border-[#2A2A2A]" />
                <span className="tracking-widest">© 2026 ONLYFOUNDERS</span>
                <span className="flex-1 border-t border-[#2A2A2A]" />
            </footer>

            <StudentBottomNav />
        </div>
    );
}
