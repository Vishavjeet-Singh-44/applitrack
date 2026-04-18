"use client";
import { useEffect, useState } from "react";
import { useUserAuth } from "../contexts/AuthContext";
import { useRouter } from "next/navigation";
import {
  getApplications,
  addApplication,
  updateApplicationStatus,
  deleteApplication,
} from "../_services/applitrack-service"; 
import Sidebar from "../components/Sidebar";
import JobForm from "../components/JobForm";
import JobItemCard from "../components/JobItemCard";

export default function Dashboard() {
  const { user, firebaseSignOut } = useUserAuth();
  const router = useRouter();

  // UI & Data State
  const [activeTab, setActiveTab] = useState("home");
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Requirement: Protected Route Guard
  useEffect(() => {
    if (!user) {
      router.push("/");
      return;
    }

    const syncWithCloud = async () => {
      try {
        const data = await getApplications(user.uid);
        setApps(data || []);
      } catch (err) {
        console.error("Database sync error:", err);
      } finally {
        setLoading(false);
      }
    };

    syncWithCloud();
  }, [user, router]);

  // Requirement: Modular service interactions
  const refresh = async () => {
    const data = await getApplications(user.uid);
    setApps(data || []);
  };

  if (!user) return null;

  // Pro Dashboard Metrics
  const metrics = [
    { label: "Total Leads", val: apps.length, color: "text-white" },
    {
      label: "Interviews",
      val: apps.filter((a) => a.status === "Interview").length,
      color: "text-sky-400",
    },
    {
      label: "Offers",
      val: apps.filter((a) => a.status === "Offer").length,
      color: "text-emerald-400",
    },
    {
      label: "Funnel Rate",
      val: apps.length
        ? `${Math.round((apps.filter((a) => a.status !== "Applied").length / apps.length) * 100)}%`
        : "0%",
      color: "text-amber-400",
    },
  ];

  // Dynamic Goal Logic
  const weeklyTarget = 5;
  const currentProgress = apps.length;
  const goalPercentage = Math.min(Math.round((currentProgress / weeklyTarget) * 100), 100);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500/30">
      <Sidebar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSignOut={firebaseSignOut}
      />

      <main className="flex-grow p-12 max-w-6xl">
        {/* Metric Overview Bar */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          {metrics.map((m, i) => (
            <div
              key={i}
              className="bg-slate-900/40 border border-slate-800/50 p-6 rounded-[28px] shadow-sm backdrop-blur-sm"
            >
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-1">
                {m.label}
              </p>
              <p className={`text-3xl font-black tracking-tighter ${m.color}`}>
                {m.val}
              </p>
            </div>
          ))}
        </div>

        {activeTab === "home" && (
          <div className="space-y-10 animate-in fade-in duration-700">
            <header className="flex justify-between items-end">
              <div>
                <h2 className="text-4xl font-black text-white tracking-tight">
                  Executive Summary
                </h2>
                <p className="text-slate-500 font-medium">
                  Real-time tracking of your active job search funnel.
                </p>
              </div>
              <button
                onClick={() => setIsFormOpen(true)}
                className="bg-sky-600 hover:bg-sky-500 text-white px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-xl shadow-sky-900/30 active:scale-95"
              >
                + New Application
              </button>
            </header>

            {/* Modal Form */}
            {isFormOpen && (
              <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-6">
                <div className="max-w-xl w-full">
                  <JobForm
                    onAddJob={async (j) => {
                      await addApplication(user.uid, j);
                      refresh();
                      setIsFormOpen(false);
                    }}
                    onCancel={() => setIsFormOpen(false)}
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {loading ? (
                <div className="col-span-full py-20 text-center text-slate-700 font-black tracking-widest uppercase animate-pulse">
                  Synchronizing Data...
                </div>
              ) : (
                apps.slice(0, 4).map((app) => (
                  <JobItemCard
                    key={app.id}
                    job={app}
                    onUpdateStatus={async (id, s) => {
                      await updateApplicationStatus(user.uid, id, s);
                      refresh();
                    }}
                    onDelete={async (id) => {
                      await deleteApplication(user.uid, id);
                      refresh();
                    }}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "stats" && (
          <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
            <div>
              <h2 className="text-4xl font-black text-white tracking-tight italic">
                Insights Center
              </h2>
              <p className="text-slate-500 mt-1 font-medium">
                Visualizing your path from application to offer.
              </p>
            </div>

            {/* Funnel Distribution Chart */}
            <div className="bg-slate-900/40 border border-slate-800/60 p-8 rounded-[32px] shadow-2xl backdrop-blur-sm">
              <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-8">
                Conversion Funnel
              </h3>
              <div className="space-y-6">
                {[
                  {
                    label: "Total Outreach",
                    count: apps.length,
                    color: "bg-slate-700",
                    status: "Applied",
                  },
                  {
                    label: "Technical Interest",
                    count: apps.filter((a) => a.status === "Interview").length,
                    color: "bg-sky-500",
                    status: "Interview",
                  },
                  {
                    label: "Final Negotiations",
                    count: apps.filter((a) => a.status === "Offer").length,
                    color: "bg-emerald-500",
                    status: "Offer",
                  },
                ].map((bar, i) => {
                  const percentage = apps.length
                    ? (bar.count / apps.length) * 100
                    : 0;
                  return (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between items-end">
                        <span className="text-sm font-bold text-slate-300">
                          {bar.label}
                        </span>
                        <span className="text-xs font-black text-slate-500">
                          {bar.count} Units
                        </span>
                      </div>
                      <div className="h-4 w-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-800/50">
                        <div
                          className={`h-full ${bar.color} transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(0,0,0,0.5)]`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-8 text-[10px] text-slate-600 font-medium leading-relaxed italic">
                * Funnel data is synchronized in real-time with your private
                Cloud Firestore instance.
              </p>
            </div>

            {/* Health Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[32px]">
                <p className="text-sky-500 text-[10px] font-black uppercase tracking-widest mb-4">
                  Interview Rate
                </p>
                <div className="text-4xl font-black text-white">
                  {apps.length
                    ? Math.round(
                        (apps.filter((a) => a.status === "Interview").length /
                          apps.length) *
                          100,
                      )
                    : 0}
                  %
                </div>
              </div>
              <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[32px]">
                <p className="text-emerald-500 text-[10px] font-black uppercase tracking-widest mb-4">
                  Offer Conversion
                </p>
                <div className="text-4xl font-black text-white">
                  {apps.filter((a) => a.status === "Interview").length
                    ? Math.round(
                        (apps.filter((a) => a.status === "Offer").length /
                          apps.filter((a) => a.status === "Interview").length) *
                          100,
                      )
                    : 0}
                  %
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === "settings" && (
          <div className="space-y-10 animate-in slide-in-from-right-4 duration-500">
            <div>
              <h2 className="text-4xl font-black text-white tracking-tight italic">
                Identity Hub
              </h2>
              <p className="text-slate-500 mt-1 font-medium">
                Personalize your application environment.
              </p>
            </div>

            {/* Goal Tracker Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-sky-500 uppercase tracking-[0.3em] mb-6">
                  Weekly Application Goal
                </h3>
                <div className="flex items-center gap-8">
                  <div className="relative w-24 h-24">
                    <svg className="w-full h-full -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-slate-800"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeDasharray="251"
                        strokeDashoffset={251 - (251 * (goalPercentage / 100))}
                        className="text-sky-500 transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center font-black text-xl text-white">
                      {goalPercentage}%
                    </div>
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">
                      {goalPercentage >= 100 ? "Goal Met, Great Job!" : "Keep pushing forward!"}
                    </p>
                    <p className="text-slate-500 text-sm">
                      Target: {weeklyTarget} Applications / Week
                    </p>
                    <button className="mt-4 text-[10px] font-black uppercase text-sky-400 border border-sky-400/30 px-4 py-2 rounded-lg hover:bg-sky-400/10 transition-all">
                      Adjust Target
                    </button>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-[80px] rounded-full"></div>
            </div>

            {/* Identity Shortcuts: Networking Toolkit */}
            <div className="bg-slate-900/40 border border-slate-800 rounded-[32px] p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">
                  Networking Toolkit
                </h3>
                <span className="text-[10px] font-bold text-sky-500/50 uppercase">
                  Quick Copy
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { 
                    label: "Elevator Pitch", 
                    val: "I'm a Software Dev student at SAIT specializing in Next.js and Cloud systems.", 
                    icon: "⚡" 
                  },
                  { 
                    label: "LinkedIn Connect", 
                    val: "Hi! I saw your post about the role. I'd love to connect and learn more.", 
                    icon: "🤝" 
                  },
                ].map((tool, i) => (
                  <div 
                    key={i} 
                    className="bg-slate-950/50 border border-slate-800/50 p-5 rounded-2xl flex items-center justify-between group hover:border-sky-500/30 transition-all cursor-pointer"
                    onClick={() => { 
                      navigator.clipboard.writeText(tool.val); 
                      alert('Copied to clipboard!'); 
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xl grayscale group-hover:grayscale-0 transition-all">{tool.icon}</span>
                      <div>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{tool.label}</p>
                        <p className="text-xs text-slate-300 font-medium line-clamp-1 mt-1">{tool.val}</p>
                      </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 bg-sky-500/10 p-2 rounded-lg transition-opacity">
                      <span className="text-[10px] font-black text-sky-500">COPY</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Session Management */}
            <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-sky-500 font-black">
                  {user?.displayName?.charAt(0) || "U"}
                </div>
                <div>
                  <p className="text-sm font-bold text-white leading-none">
                    {user?.email}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest">
                    Auth Provider: GitHub
                  </p>
                </div>
              </div>
              <button
                onClick={firebaseSignOut}
                className="px-6 py-3 bg-rose-500/10 text-rose-500 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-rose-500 hover:text-white transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}