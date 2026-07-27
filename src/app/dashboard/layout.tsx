'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import {
  Cpu,
  LayoutDashboard,
  UploadCloud,
  FileText,
  Database,
  Settings,
  User,
  LogOut,
  Sparkles,
  ChevronLeft,
  Menu
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentUser = useStore((state) => state.currentUser);
  const logout = useStore((state) => state.logout);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [selectedModel, setSelectedModel] = useState('qwen2.5:14b');

  useEffect(() => {
    // Check local storage for model configuration
    const savedModel = localStorage.getItem('ollama-selected-model');
    if (savedModel) {
      setSelectedModel(savedModel);
    } else {
      localStorage.setItem('ollama-selected-model', 'qwen2.5:14b');
    }
  }, []);

  const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedModel(val);
    localStorage.setItem('ollama-selected-model', val);
    // Log audit action
    useStore.getState().addAuditLog('Change LLM Model', 'settings', 'usr-admin', { model: val });
  };

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Upload Lead', href: '/dashboard/upload', icon: UploadCloud },
    { name: 'Generated Documents', href: '/dashboard/documents', icon: FileText },
    { name: 'Knowledge Base', href: '/dashboard/knowledge-base', icon: Database },
    { name: 'Workspace Settings', href: '/dashboard/settings', icon: Settings },
    { name: 'User Profile', href: '/dashboard/profile', icon: User },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen flex bg-[#FAFAF8] text-[#111111] overflow-hidden">
      
      {/* 1. Sidebar Panel */}
      <aside
        className={`bg-white border-r border-[#ECECEC] flex flex-col justify-between transition-all duration-300 z-30 shrink-0 ${
          isSidebarCollapsed ? 'w-20' : 'w-[260px]'
        }`}
      >
        <div>
          {/* Sidebar Header / Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-[#ECECEC]">
            <Link href="/dashboard" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FF6200] flex items-center justify-center text-white shrink-0">
                <Cpu size={16} />
              </div>
              {!isSidebarCollapsed && (
                <span className="font-serif text-lg font-bold tracking-tight text-[#111111]">
                  Briefr
                  <span className="text-[#FF6200] font-sans text-[10px] align-super ml-0.5 font-bold uppercase">Workspace</span>
                </span>
              )}
            </Link>
            {!isSidebarCollapsed && (
              <button
                onClick={() => setIsSidebarCollapsed(true)}
                className="p-1 rounded-md text-[#666666] hover:text-[#111111] hover:bg-[#FAFAF8] transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
            )}
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-[#FF6200]/5 text-[#FF6200]'
                      : 'text-[#666666] hover:text-[#111111] hover:bg-[#FAFAF8]'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-[#FF6200]' : 'text-[#666666]'} />
                  {!isSidebarCollapsed && <span>{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Card & Logout (Bottom) */}
        <div className="p-4 border-t border-[#ECECEC] space-y-2">
          {currentUser && !isSidebarCollapsed && (
            <div className="flex items-center gap-3 p-2 bg-[#FAFAF8] border border-[#ECECEC] rounded-2xl">
              <img
                src={currentUser.avatar_url}
                alt={currentUser.full_name}
                className="w-9 h-9 rounded-full object-cover border border-[#ECECEC]"
              />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-[#111111] truncate">{currentUser.full_name}</div>
                <div className="text-[10px] text-[#666666] font-semibold truncate capitalize">{currentUser.role}</div>
              </div>
            </div>
          )}

          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-[#EF4444] rounded-xl hover:bg-[#EF4444]/5 transition-all duration-200 ${
              isSidebarCollapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut size={16} />
            {!isSidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* 2. Main Content Canvas */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar Header */}
        <header className="h-16 bg-white border-b border-[#ECECEC] flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-4">
            {isSidebarCollapsed && (
              <button
                onClick={() => setIsSidebarCollapsed(false)}
                className="p-1 rounded-md text-[#666666] hover:text-[#111111] hover:bg-[#FAFAF8] transition-colors"
              >
                <Menu size={18} />
              </button>
            )}
            <div className="text-xs font-bold text-[#666666] flex items-center gap-1.5">
              <span>Workspace</span>
              <span className="text-[#ECECEC]">/</span>
              <span className="text-[#111111] font-extrabold capitalize">{pathname.split('/').pop() || 'Overview'}</span>
            </div>
          </div>

          {/* Model Selector Dropdown & System Status */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 border border-[#ECECEC] bg-[#FAFAF8] px-3.5 py-1.5 rounded-xl">
              <Sparkles size={14} className="text-[#FF6200]" />
              <span className="text-[10px] font-bold text-[#666666]">Active LLM:</span>
              <select
                value={selectedModel}
                onChange={handleModelChange}
                className="bg-transparent text-[10px] font-bold text-[#111111] border-none focus:outline-none p-0 cursor-pointer"
              >
                <option value="qwen2.5:14b">Ollama  qwen2.5:14b (3B)</option>
                <option value="llama3.2">Ollama Llama 3 (8B)</option>
                <option value="mistral">Ollama Mistral (7B)</option>
                <option value="phi3">Ollama Phi 3 (3.8B)</option>
                <option value="gemma">Ollama Gemma (9B)</option>
              </select>
            </div>
          </div>
        </header>

        {/* Scrollable Workspace Container */}
        <main className="flex-1 overflow-y-auto p-8 max-w-[1280px] w-full mx-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
