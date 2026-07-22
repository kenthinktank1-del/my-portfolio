'use client';

import { useEffect, useState } from 'react';
import { fallbackPortfolioData, getPortfolioData, type PortfolioData } from '@/lib/content';

export default function AdminPage() {
  const [data, setData] = useState<PortfolioData>(fallbackPortfolioData);
  const [status, setStatus] = useState('Ready');

  useEffect(() => {
    getPortfolioData().then((portfolio) => setData(portfolio));
  }, []);

  const saveToLocalStorage = () => {
    localStorage.setItem('portfolio-admin-data', JSON.stringify(data));
    setStatus('Saved locally. Connect Supabase for remote persistence.');
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <h1 className="text-3xl font-semibold text-white">Admin Dashboard</h1>
        <p className="mt-4 text-slate-400">Manage portfolio content without editing source code. Connect Supabase to sync data remotely.</p>
        <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-200">{status}</div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Profile</h2>
            <label className="mt-4 block text-sm text-slate-400">
              Name
              <input className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-slate-100" value={data.profile.name} onChange={(event) => setData({ ...data, profile: { ...data.profile, name: event.target.value } })} />
            </label>
            <label className="mt-4 block text-sm text-slate-400">
              Intro
              <textarea className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-slate-100" rows={3} value={data.profile.intro} onChange={(event) => setData({ ...data, profile: { ...data.profile, intro: event.target.value } })} />
            </label>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Resume & Media</h2>
            <label className="mt-4 block text-sm text-slate-400">
              Resume URL
              <input className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-slate-100" value={data.profile.resumeUrl} onChange={(event) => setData({ ...data, profile: { ...data.profile, resumeUrl: event.target.value } })} />
            </label>
            <label className="mt-4 block text-sm text-slate-400">
              Profile Image URL
              <input className="mt-2 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2 text-slate-100" value={data.profile.image} onChange={(event) => setData({ ...data, profile: { ...data.profile, image: event.target.value } })} />
            </label>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={saveToLocalStorage} className="rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950">Save Changes</button>
          <a href="/" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-medium text-slate-200">View Website</a>
        </div>
      </div>
    </main>
  );
}
