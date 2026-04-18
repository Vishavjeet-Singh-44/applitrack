"use client";
import JobItemCard from "./JobItemCard";

export default function JobList({ applications, onUpdateStatus, onDelete }) {
  if (applications.length === 0) {
    return (
      <div className="text-center py-10 text-slate-400 italic">
        No applications found. Add your first one above!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {applications.map((job) => (
        <JobItemCard 
          key={job.id} 
          job={job} 
          onUpdateStatus={onUpdateStatus} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}