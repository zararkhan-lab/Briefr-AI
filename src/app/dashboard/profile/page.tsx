'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { User, ShieldCheck, Mail, Lock, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ProfilePage() {
  const currentUser = useStore((state) => state.currentUser);
  const addAuditLog = useStore((state) => state.addAuditLog);

  // Form states
  const [name, setName] = useState(currentUser?.full_name || 'Zarar Khan');
  const [email, setEmail] = useState(currentUser?.email || 'admin@Briefr.ai');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    if (currentUser) {
      // Simulate update details
      currentUser.full_name = name;
      currentUser.email = email;
      
      addAuditLog('Update User Details', 'users', currentUser.id, { name, email });
      setIsSaved(true);
      setFeedback('Profile details updated successfully.');
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) return;

    // Simulate password update
    if (currentUser) {
      addAuditLog('Change User Password', 'users', currentUser.id);
      setIsSaved(true);
      setFeedback('Password changed successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  if (!currentUser) return null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111]">User Account</h1>
        <p className="text-sm text-[#666666] mt-1">Manage personal parameters, upload avatars, and configure login security credentials.</p>
      </div>

      {feedback && (
        <div className="p-4 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 text-xs font-semibold text-[#22C55E] max-w-2xl flex items-center gap-2">
          <CheckCircle2 size={15} />
          <span>{feedback}</span>
        </div>
      )}

      {/* Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form: Details (8 Cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Account detail card */}
          <div className="bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm">
            <h2 className="text-sm font-bold text-[#111111] pb-3 border-b border-[#ECECEC] mb-6 flex items-center gap-2">
              <Mail size={16} className="text-[#FF6200]" />
              <span>Personal Details</span>
            </h2>

            <form onSubmit={handleDetailsSubmit} className="space-y-6">
              {/* Avatar section */}
              <div className="flex items-center gap-5">
                <img
                  src={currentUser.avatar_url}
                  alt={name}
                  className="w-16 h-16 rounded-full object-cover border border-[#ECECEC] ring-2 ring-[#FF6200]/10"
                />
                <div>
                  <h4 className="text-xs font-bold text-[#111111] mb-1">Avatar Image</h4>
                  <p className="text-[10px] text-[#666666] mb-3">Syncs with corporate gravatar accounts</p>
                  <button type="button" className="px-3.5 py-1.5 border border-[#ECECEC] rounded-xl text-[10px] font-bold text-[#111111] hover:bg-[#FAFAF8] transition-colors">
                    Upload Photo
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#666666] tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-2.5 text-xs text-[#111111] focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#666666] tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-2.5 text-xs text-[#111111] focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#FF6200] hover:bg-[#FF8B3D] text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
              >
                Update Details
              </button>
            </form>
          </div>

          {/* Change password card */}
          <div className="bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm">
            <h2 className="text-sm font-bold text-[#111111] pb-3 border-b border-[#ECECEC] mb-6 flex items-center gap-2">
              <Lock size={16} className="text-[#FF6200]" />
              <span>Login Security</span>
            </h2>

            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#666666] tracking-wider mb-2">Current Password</label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-2.5 text-xs text-[#111111] focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-[#666666] tracking-wider mb-2">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-2.5 text-xs text-[#111111] focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-[#FF6200] hover:bg-[#FF8B3D] text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
              >
                Change Password
              </button>
            </form>
          </div>

        </div>

        {/* Right Info: Permissions (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#ECECEC] rounded-[24px] p-5 shadow-sm space-y-6">
          <h2 className="text-xs font-bold text-[#111111] border-b border-[#ECECEC] pb-3 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={14} className="text-[#FF6200]" />
            <span>Profile Details</span>
          </h2>

          <div className="space-y-4 text-xs leading-relaxed text-[#666666]">
            <div>
              <span className="text-[10px] font-bold text-[#111111] block mb-1">ACCOUNT TYPE</span>
              <span className="font-serif text-sm font-bold text-[#FF6200] flex items-center gap-1">
                <Sparkles size={13} /> Admin Workspace
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#111111] block mb-1">SECURITY CLAIMS</span>
              <p className="mt-0.5">Your email has been validated. Token refresh: active. Session expiration: 30 days.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
