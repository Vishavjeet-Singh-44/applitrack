"use client";

export default function JobItemCard({ job, onUpdateStatus, onDelete }) {
  const getStatusStyles = (status) => {
    switch (status) {
      case "Offer": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "Rejected": return "bg-rose-500/10 text-rose-400 border-rose-500/30";
      case "Interview": return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      default: return "bg-sky-500/10 text-sky-400 border-sky-500/30";
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl hover:border-slate-600 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-bold text-slate-100 text-lg group-hover:text-white transition-colors">{job.company}</h4>
          <p className="text-slate-400 text-sm font-medium">{job.role}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${getStatusStyles(job.status)}`}>
          {job.status}
        </span>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="opacity-50">📅 Applied:</span>
          <span className="text-slate-300">{job.date || "Not set"}</span>
        </div>
        {job.url && (
          <a href={job.url} target="_blank" className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 transition-colors">
            View Job Posting <span className="text-[10px]">↗</span>
          </a>
        )}
      </div>

      <div className="flex gap-2 pt-4 border-t border-slate-800">
        <select 
          value={job.status} 
          onChange={(e) => onUpdateStatus(job.id, e.target.value)}
          className="bg-slate-950 border border-slate-800 text-slate-300 text-xs p-2 rounded-lg flex-grow outline-none focus:border-sky-500 transition-colors cursor-pointer"
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        
        <button 
          onClick={() => window.confirm(`Delete ${job.company}?`) && onDelete(job.id)}
          className="p-2 bg-slate-950 border border-slate-800 text-slate-500 hover:text-rose-400 hover:border-rose-900/50 rounded-lg transition-all"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}