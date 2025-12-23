"use client";

import { useState } from "react";
import { ArrowRight, Link as LinkIcon, Check, AlertCircle, Loader2, FileText, Users, GraduationCap } from "lucide-react";
import StudentBottomNav from "../components/StudentBottomNav";

// Simulated user/team data (would come from auth context or API in real app)
const userData = {
    name: "Rohan",
    college: "IIT Bombay",
    teamName: "Quantum Ventures",
    teamCode: "QNT-V42",
    memberId: "OF-IITB-24-8821",
};

export default function SubmissionPage() {
    const [formData, setFormData] = useState({
        projectTitle: "",
        idea: "",
        driveLink: "",
        publicAccess: false,
    });
    const [linkStatus, setLinkStatus] = useState<"idle" | "checking" | "valid" | "invalid">("idle");
    const [linkError, setLinkError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (field: string, value: string | boolean) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (field === "driveLink" && typeof value === "string") {
            validateDriveLink(value);
        }
    };

    const validateDriveLink = (url: string) => {
        if (!url) {
            setLinkStatus("idle");
            setLinkError("");
            return;
        }

        setLinkStatus("checking");
        setLinkError("");

        setTimeout(() => {
            const drivePatterns = [
                /^https:\/\/drive\.google\.com\//,
                /^https:\/\/docs\.google\.com\//,
                /^https:\/\/sheets\.google\.com\//,
                /^https:\/\/slides\.google\.com\//,
            ];

            const isValidDriveUrl = drivePatterns.some(pattern => pattern.test(url));

            if (!isValidDriveUrl) {
                setLinkStatus("invalid");
                setLinkError("Please enter a valid Google Drive link");
                return;
            }

            const publicIndicators = [/sharing/i, /usp=sharing/, /\/view/, /\/edit/, /\/preview/, /open\?id=/];
            const appearsPublic = publicIndicators.some(pattern => pattern.test(url));

            if (appearsPublic) {
                setLinkStatus("valid");
                setLinkError("");
            } else {
                setLinkStatus("invalid");
                setLinkError("Ensure link is set to 'Anyone with the link'");
            }
        }, 800);
    };

    const wordCount = formData.idea.trim().split(/\s+/).filter(Boolean).length;

    const handleSubmit = () => {
        if (!formData.projectTitle || !formData.idea || !formData.driveLink) {
            alert("Please fill in all required fields");
            return;
        }
        if (linkStatus !== "valid") {
            alert("Please provide a valid public Google Drive link");
            return;
        }
        if (!formData.publicAccess) {
            alert("Please confirm public access");
            return;
        }

        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1500);
    };

    if (isSubmitted) {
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
                    <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10 max-w-md mx-auto flex flex-col items-center justify-center min-h-[80vh] text-center">
                    <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(34,197,94,0.2)]">
                        <Check className="w-10 h-10 text-green-500" />
                    </div>

                    <h1 className="text-3xl font-serif font-bold text-white mb-3">
                        Submitted <span className="text-primary italic">Successfully</span>
                    </h1>

                    <p className="text-gray-400 text-sm mb-8 max-w-xs">
                        Your application has been received. We&apos;ll notify you about the next steps.
                    </p>

                    <button
                        onClick={() => window.location.href = "/dashboard"}
                        className="px-8 py-3 border border-[#262626] text-gray-400 font-semibold rounded-xl hover:border-primary hover:text-primary transition-colors text-sm uppercase tracking-wider"
                    >
                        Back to Dashboard
                    </button>
                </div>

                <StudentBottomNav />
            </main>
        );
    }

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
                {/* Header */}
                <header className="mb-6">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold">
                        Submit Application
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(255,215,0,0.1)]">
                            <FileText className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-serif font-bold text-white">
                                Pitch <span className="italic text-gray-300">Submission</span>
                            </h1>
                            <p className="text-sm text-gray-500">OnlyFounders Hackathon</p>
                        </div>
                    </div>
                </header>

                {/* Team Info Card - Pre-filled from user data */}
                <div className="bg-[#121212] border border-[#262626] rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                                <Users className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-white font-semibold">{userData.teamName}</p>
                                <p className="text-xs text-gray-500 flex items-center gap-1">
                                    <GraduationCap className="w-3 h-3" />
                                    {userData.college}
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-[9px] text-gray-600 uppercase tracking-widest">Team Code</p>
                            <p className="font-mono text-sm text-primary">{userData.teamCode}</p>
                        </div>
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-[#121212] border border-[#262626] rounded-xl overflow-hidden">
                    <div className="h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

                    <div className="p-5 space-y-6">
                        {/* Project Title */}
                        <div>
                            <label className="block text-[9px] text-gray-500 uppercase tracking-widest mb-2 font-bold">
                                Project Title *
                            </label>
                            <input
                                type="text"
                                value={formData.projectTitle}
                                onChange={(e) => handleChange("projectTitle", e.target.value)}
                                placeholder="Name your startup"
                                className="w-full py-3 px-4 bg-[#0A0A0A] border border-[#262626] rounded-lg text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>

                        {/* The Big Idea */}
                        <div>
                            <label className="block text-[9px] text-gray-500 uppercase tracking-widest mb-2 font-bold">
                                The Big Idea *
                            </label>
                            <textarea
                                value={formData.idea}
                                onChange={(e) => handleChange("idea", e.target.value)}
                                placeholder="Describe your innovative solution..."
                                rows={4}
                                className="w-full py-3 px-4 bg-[#0A0A0A] border border-[#262626] rounded-lg text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary transition-colors resize-none"
                            />
                            <p className={`mt-1 text-[9px] text-right uppercase tracking-widest ${wordCount > 150 ? "text-red-500" : "text-gray-600"}`}>
                                {wordCount}/150 words
                            </p>
                        </div>

                        {/* Pitch Deck Link */}
                        <div>
                            <label className="block text-[9px] text-gray-500 uppercase tracking-widest mb-2 font-bold">
                                Pitch Deck (Drive Link) *
                            </label>
                            <div className="relative">
                                <input
                                    type="url"
                                    value={formData.driveLink}
                                    onChange={(e) => handleChange("driveLink", e.target.value)}
                                    placeholder="https://drive.google.com/..."
                                    className="w-full py-3 px-4 pr-10 bg-[#0A0A0A] border border-[#262626] rounded-lg text-white text-sm placeholder-gray-600 focus:outline-none focus:border-primary transition-colors"
                                />
                                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                    {linkStatus === "idle" && <LinkIcon className="w-4 h-4 text-gray-500" />}
                                    {linkStatus === "checking" && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
                                    {linkStatus === "valid" && <Check className="w-4 h-4 text-green-500" />}
                                    {linkStatus === "invalid" && <AlertCircle className="w-4 h-4 text-red-500" />}
                                </div>
                            </div>
                            {linkError && <p className="text-xs text-red-400 mt-2">{linkError}</p>}
                            {linkStatus === "valid" && <p className="text-xs text-green-400 mt-2">✓ Valid public link</p>}
                        </div>

                        {/* Public Access */}
                        <div className="p-4 rounded-xl border border-[#262626] bg-[#0A0A0A] hover:border-primary/30 transition-all">
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={formData.publicAccess}
                                    onChange={(e) => handleChange("publicAccess", e.target.checked)}
                                    className="mt-1 w-4 h-4 rounded border-gray-600 bg-transparent checked:bg-primary checked:border-primary focus:ring-0 focus:ring-offset-0 accent-primary cursor-pointer"
                                />
                                <div>
                                    <span className="block text-sm font-semibold text-white">I confirm public access</span>
                                    <span className="text-xs text-gray-500 mt-1 block leading-relaxed">
                                        The Drive link is accessible to anyone with the link for judging purposes.
                                    </span>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="group w-full mt-6 py-4 bg-primary hover:bg-primary-hover text-black font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(255,215,0,0.15)] hover:shadow-[0_0_30px_rgba(255,215,0,0.25)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <>
                            <span className="uppercase tracking-widest text-sm">Submit Application</span>
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>

                {/* Footer */}
                <footer className="mt-10 text-center">
                    <div className="flex items-center justify-center gap-3 text-[10px] text-gray-600 tracking-widest">
                        <span className="w-12 h-px bg-[#262626]" />
                        <span>© 2026 ONLYFOUNDERS</span>
                        <span className="w-12 h-px bg-[#262626]" />
                    </div>
                </footer>
            </div>

            <StudentBottomNav />
        </main>
    );
}
