"use client";
import { useUserAuth } from "./contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { user, gitHubSignIn } = useUserAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6">
      <div className="max-w-md w-full text-center">
        <div className="bg-sky-100 text-sky-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
          <span className="text-3xl font-bold">A</span>
        </div>
        <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">
          AppliTrack
        </h1>
        <p className="text-slate-500 text-lg mb-10 leading-relaxed">
          The simple, secure way to manage your job search funnel. Build your future, one application at a time.
        </p>
        
        <button 
          onClick={gitHubSignIn}
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-3"
        >
          Get Started with GitHub
        </button>
        
        <p className="mt-8 text-sm text-slate-400">
          Secure authentication powered by Firebase
        </p>
      </div>
    </div>
  );
}