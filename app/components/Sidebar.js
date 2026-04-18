"use client";

export default function Sidebar({ activeTab, setActiveTab, onSignOut, user }) {
  const menuItems = [
    { id: "home", label: "Overview", icon: "📊" },
    { id: "stats", label: "Full Pipeline", icon: "📁" },
    { id: "settings", label: "Account", icon: "⚙️" },
  ];

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen sticky top-0 shadow-2xl">
      <div className="p-8">
        <h1 className="text-2xl font-black italic text-white tracking-tighter">AppliTrack</h1>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">SaaS Management</p>
      </div>

      <nav className="flex-grow px-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
              activeTab === item.id 
                ? "bg-sky-600 text-white shadow-lg shadow-sky-900/20" 
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800 bg-slate-950/30">
        <div className="flex items-center gap-3 mb-6 px-2">
          <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-black text-sky-400">
            {user?.displayName?.charAt(0) || "U"}
          </div>
          <div className="truncate">
            <p className="text-xs font-black text-white truncate">{user?.displayName || "User"}</p>
            <p className="text-[10px] text-slate-500 truncate font-medium">{user?.email}</p>
          </div>
        </div>
        <button 
          onClick={onSignOut}
          className="w-full py-3 bg-slate-800/50 hover:bg-rose-900/20 hover:text-rose-400 text-slate-500 text-xs font-black rounded-xl transition-all uppercase tracking-widest"
        >
          Logout
        </button>
      </div>
    </div>
  );
}