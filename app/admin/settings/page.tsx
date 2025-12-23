"use client";

import { DeadlinesConfiguration } from "./DeadlinesConfiguration";
import AdminBottomNav from "../../components/AdminBottomNav";

export default function AdminSettingsPage() {
  return (
    <div className="min-h-screen pb-28 bg-[#0A0A0A]">
      <DeadlinesConfiguration />

      {/* Bottom Navigation */}
      <AdminBottomNav />
    </div>
  );
}
