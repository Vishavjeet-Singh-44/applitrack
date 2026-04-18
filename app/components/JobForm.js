"use client";
import { useState } from "react";

export default function JobForm({ onAddJob, onCancel }) {
  const [formData, setFormData] = useState({ company: "", role: "", date: "", url: "", notes: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.role) return alert("Required fields missing!");
    onAddJob({ ...formData, status: "Applied" });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-300">
      <h2 className="text-2xl font-black text-white mb-6 tracking-tight">Add New Application</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          placeholder="Company name (e.g. Google)" 
          className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-white outline-none focus:border-sky-500"
          onChange={e => setFormData({...formData, company: e.target.value})} required 
        />
        <input 
          placeholder="Job Title (e.g. Front-end intern)" 
          className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-white outline-none focus:border-sky-500"
          onChange={e => setFormData({...formData, role: e.target.value})} required 
        />
        <div className="grid grid-cols-2 gap-4">
          <input 
            type="date" 
            className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-white outline-none"
            onChange={e => setFormData({...formData, date: e.target.value})}
          />
          <input 
            placeholder="Job URL" 
            className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-white outline-none"
            onChange={e => setFormData({...formData, url: e.target.value})}
          />
        </div>
        <textarea 
          placeholder="Notes (Interviewer names, focus areas...)" 
          rows="4"
          className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl text-white outline-none"
          onChange={e => setFormData({...formData, notes: e.target.value})}
        />
        <div className="flex gap-3">
          <button type="button" onClick={onCancel} className="flex-1 py-4 bg-slate-800 text-slate-400 font-bold rounded-2xl">Cancel</button>
          <button type="submit" className="flex-[2] py-4 bg-sky-600 text-white font-bold rounded-2xl shadow-lg shadow-sky-900/40">Submit</button>
        </div>
      </form>
    </div>
  );
}