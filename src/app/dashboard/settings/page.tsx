'use client';

import { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { Settings, ShieldCheck, Key, Server, Cpu, Plus, Trash2, Eye } from 'lucide-react';

interface APIKey {
  id: string;
  name: string;
  keyPrefix: string;
  created: string;
}

export default function SettingsPage() {
  const auditLogs = useStore((state) => state.auditLogs);
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434');
  const [ollamaStatus, setOllamaStatus] = useState<'checking' | 'active' | 'offline'>('checking');
  
  // API Keys state
  const [apiKeys, setApiKeys] = useState<APIKey[]>([
    { id: 'key-1', name: 'Lead Ingestion Hook Key', keyPrefix: 'li_live_9281...', created: '2026-05-12' },
    { id: 'key-2', name: 'Zapier Automation Key', keyPrefix: 'li_live_0381...', created: '2026-06-02' }
  ]);
  const [newKeyName, setNewKeyName] = useState('');
  const [isAddingKey, setIsAddingKey] = useState(false);

  useEffect(() => {
    // Load saved Ollama URL
    const savedUrl = localStorage.getItem('ollama-host-url') || 'http://localhost:11434';
    setOllamaUrl(savedUrl);

    // Check Ollama status
    checkOllama(savedUrl);
  }, []);

  const checkOllama = async (url: string) => {
    setOllamaStatus('checking');
    try {
      const response = await fetch(`${url}/api/tags`);
      if (response.ok) {
        setOllamaStatus('active');
      } else {
        setOllamaStatus('offline');
      }
    } catch {
      setOllamaStatus('offline');
    }
  };

  const handleUrlChange = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('ollama-host-url', ollamaUrl);
    useStore.getState().addAuditLog('Update Ollama Host URL', 'settings', 'usr-admin', { url: ollamaUrl });
    checkOllama(ollamaUrl);
  };

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const newKey: APIKey = {
      id: 'key-' + Math.random().toString(36).substr(2, 9),
      name: newKeyName,
      keyPrefix: 'li_live_' + Math.random().toString(36).substr(2, 6) + '...',
      created: new Date().toISOString().split('T')[0]
    };

    setApiKeys([...apiKeys, newKey]);
    useStore.getState().addAuditLog('Create API Key', 'settings', newKey.id, { name: newKeyName });
    setNewKeyName('');
    setIsAddingKey(false);
  };

  const handleDeleteKey = (id: string) => {
    setApiKeys(apiKeys.filter((k) => k.id !== id));
    useStore.getState().addAuditLog('Revoke API Key', 'settings', id);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111]">Workspace Settings</h1>
        <p className="text-sm text-[#666666] mt-1">Configure Ollama LLM connections, RBAC rules, audit logs, and workspace credentials.</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Configuration widgets (8 Cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section 1: Ollama Configuration */}
          <div className="bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm">
            <h2 className="text-sm font-bold text-[#111111] pb-3 border-b border-[#ECECEC] mb-4 flex items-center gap-2">
              <Server size={16} className="text-[#FF6200]" />
              <span>Local Ollama LLM Connection</span>
            </h2>
            
            <form onSubmit={handleUrlChange} className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-[10px] uppercase font-bold text-[#666666] tracking-wider mb-2">Ollama Endpoint Host</label>
                  <input
                    type="url"
                    value={ollamaUrl}
                    onChange={(e) => setOllamaUrl(e.target.value)}
                    placeholder="http://localhost:11434"
                    className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-2.5 text-xs text-[#111111] focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors font-mono"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#FF6200] hover:bg-[#FF8B3D] text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
                  >
                    Save & Test Host
                  </button>
                </div>
              </div>

              {/* Status Display */}
              <div className="flex items-center gap-2.5 p-3.5 bg-[#FAFAF8] border border-[#ECECEC] rounded-xl text-xs font-semibold">
                <span className="text-[10px] text-[#666666]">CONNECTION STATUS:</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${
                    ollamaStatus === 'active'
                      ? 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20'
                      : ollamaStatus === 'offline'
                      ? 'text-[#EF4444] bg-[#EF4444]/10 border-[#EF4444]/20'
                      : 'text-amber-500 bg-amber-500/10 border-amber-500/20 animate-pulse'
                  }`}
                >
                  {ollamaStatus === 'active' ? 'Connected (Llama 3 available)' : ollamaStatus === 'offline' ? 'Offline (Mock fallback active)' : 'Testing host...'}
                </span>
              </div>
            </form>
          </div>

          {/* Section 2: API Keys Management */}
          <div className="bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#ECECEC] mb-4">
              <h2 className="text-sm font-bold text-[#111111] flex items-center gap-2">
                <Key size={16} className="text-[#FF6200]" />
                <span>Workspace API Access Keys</span>
              </h2>
              <button
                onClick={() => setIsAddingKey(!isAddingKey)}
                className="flex items-center gap-1 text-[11px] font-bold text-[#FF6200] hover:text-[#FF8B3D] transition-colors"
              >
                <Plus size={12} />
                <span>Create Key</span>
              </button>
            </div>

            {isAddingKey && (
              <form onSubmit={handleCreateKey} className="flex gap-4 mb-6 p-4 bg-[#FAFAF8] border border-dashed border-[#FF6200]/30 rounded-xl">
                <div className="flex-1">
                  <input
                    type="text"
                    required
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                    placeholder="e.g. Inbound integration pipeline"
                    className="block w-full rounded-xl border border-[#ECECEC] bg-white px-4 py-2.5 text-xs text-[#111111] focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#FF6200] hover:bg-[#FF8B3D] text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
                >
                  Generate Key
                </button>
              </form>
            )}

            {/* List */}
            <div className="space-y-4">
              {apiKeys.map((k) => (
                <div key={k.id} className="flex items-center justify-between p-4 bg-[#FAFAF8] border border-[#ECECEC] rounded-xl text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8.5 h-8.5 rounded-lg bg-white border border-[#ECECEC] flex items-center justify-center text-[#FF6200] shadow-sm">
                      <Key size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111111]">{k.name}</h4>
                      <span className="text-[10px] font-mono text-[#666666] mt-0.5 block">{k.keyPrefix}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[9px] text-[#666666] font-mono">Created: {k.created}</span>
                    <button
                      onClick={() => handleDeleteKey(k.id)}
                      className="p-1.5 text-[#666666] hover:text-[#EF4444] rounded-lg hover:bg-[#EF4444]/5 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: RBAC & Audit summary (4 Cols) */}
        <div className="lg:col-span-4 bg-white border border-[#ECECEC] rounded-[24px] p-5 shadow-sm space-y-6">
          <h2 className="text-xs font-bold text-[#111111] border-b border-[#ECECEC] pb-3 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={14} className="text-[#FF6200]" />
            <span>Workspace Security</span>
          </h2>

          <div className="space-y-4 text-xs leading-relaxed text-[#666666]">
            <div>
              <h4 className="font-bold text-[#111111]">Role-Based Permissions (RBAC)</h4>
              <p className="mt-0.5">Admins can ingest leads, write documents, write knowledge cards, and manage API keys. Members have read-only view access across the workspace logs.</p>
            </div>
            <div>
              <h4 className="font-bold text-[#111111]">Row Level Security (RLS)</h4>
              <p className="mt-0.5">PostgreSQL database tables carry policies verifying owner IDs, preventing unauthorized access across accounts.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
