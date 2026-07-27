'use client';

import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { KBCategory, KBEntry } from '@/types';
import { Database, Plus, Search, Trash2, Edit3, ArrowRight, Tag, BookOpen, AlertCircle } from 'lucide-react';

export default function KnowledgeBasePage() {
  const kbEntries = useStore((state) => state.knowledgeBase);
  const addKBEntry = useStore((state) => state.addKBEntry);
  const deleteKBEntry = useStore((state) => state.deleteKBEntry);

  // States
  const [selectedCategory, setSelectedCategory] = useState<'All' | KBCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<KBCategory>('Company Information');
  const [newContent, setNewContent] = useState('');

  const categoriesList: KBCategory[] = [
    'Company Information',
    'Services',
    'Pricing',
    'FAQs',
    'SOPs',
    'Sales Guidelines',
    'Past Projects',
    'Internal Documentation'
  ];

  const filteredEntries = kbEntries.filter((entry) => {
    const matchesCategory = selectedCategory === 'All' || entry.category === selectedCategory;
    const matchesSearch =
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    addKBEntry({
      id: 'kb-' + Math.random().toString(36).substr(2, 9),
      category: newCategory,
      title: newTitle,
      content: newContent,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });

    // Reset Form
    setNewTitle('');
    setNewContent('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111]">Corporate Knowledge Base</h1>
          <p className="text-sm text-[#666666] mt-1">Manage SOPs, service pricing plans, FAQs, and files linked to vector search pipelines.</p>
        </div>
        
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="group inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#FF6200] text-white text-xs font-bold rounded-xl hover:bg-[#FF8B3D] transition-colors shadow-sm"
        >
          <Plus size={14} />
          <span>Add Knowledge Card</span>
        </button>
      </div>

      {isAdding && (
        /* Add Entry Drawer/Form */
        <div className="bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm max-w-xl animate-fade-in-up">
          <h2 className="text-sm font-bold text-[#111111] pb-3 border-b border-[#ECECEC] mb-4">Create Knowledge Entry</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#111111] tracking-wider mb-2">Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. SOC2 Compliance Certification details"
                  className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-2.5 text-xs text-[#111111] placeholder-[#666666]/50 focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-[#111111] tracking-wider mb-2">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as KBCategory)}
                  className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-2.5 text-xs text-[#111111] focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-[#111111] tracking-wider mb-2">Content</label>
              <textarea
                rows={6}
                required
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Paste the documentation text contents here. The pipeline uses this content to answer client questions."
                className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-3 text-xs text-[#111111] placeholder-[#666666]/50 focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors font-sans leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 border border-[#ECECEC] rounded-xl text-xs font-bold text-[#666666] hover:bg-[#FAFAF8] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#FF6200] hover:bg-[#FF8B3D] text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
              >
                Save Knowledge Card
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Filter & search view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left side filters (3 Cols) */}
        <div className="lg:col-span-3 bg-white border border-[#ECECEC] rounded-[24px] p-5 shadow-sm space-y-4">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-3.5 text-[#666666]/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search details..."
              className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] pl-9 pr-4 py-2.5 text-xs text-[#111111] placeholder-[#666666]/50 focus:border-[#FF6200] focus:outline-none transition-colors"
            />
          </div>

          <div className="border-t border-[#ECECEC] pt-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666] block mb-3">Categories</span>
            <div className="flex flex-col gap-1">
              <button
                onClick={() => setSelectedCategory('All')}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs font-bold rounded-xl transition-colors text-left ${
                  selectedCategory === 'All' ? 'bg-[#FF6200]/5 text-[#FF6200]' : 'text-[#666666] hover:bg-[#FAFAF8]'
                }`}
              >
                <span>All Documents</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FAFAF8] border border-[#ECECEC] text-[#666666]">{kbEntries.length}</span>
              </button>
              {categoriesList.map((cat) => {
                const count = kbEntries.filter((e) => e.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs font-bold rounded-xl transition-colors text-left ${
                      selectedCategory === cat ? 'bg-[#FF6200]/5 text-[#FF6200]' : 'text-[#666666] hover:bg-[#FAFAF8]'
                    }`}
                  >
                    <span className="truncate">{cat}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FAFAF8] border border-[#ECECEC] text-[#666666]">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right side entries list (9 Cols) */}
        <div className="lg:col-span-9 space-y-6">
          {filteredEntries.length === 0 ? (
            <div className="bg-white border border-[#ECECEC] rounded-[32px] py-16 text-center flex flex-col items-center justify-center shadow-sm">
              <Database size={42} className="text-[#666666]/30 mb-3" />
              <h3 className="text-sm font-bold text-[#111111]">No entries match your search</h3>
              <p className="text-xs text-[#666666] mt-1">Refine your category filters or keyword searches.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="bg-white border border-[#ECECEC] rounded-[24px] p-6 shadow-sm hover:shadow-md transition-shadow duration-300 relative group"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-[#ECECEC] mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] px-2.5 py-0.5 rounded-full bg-[#FAFAF8] border border-[#ECECEC] text-[#111111] font-bold uppercase flex items-center gap-1.5">
                        <Tag size={11} className="text-[#FF6200]" />
                        {entry.category}
                      </span>
                    </div>
                    
                    <button
                      onClick={() => deleteKBEntry(entry.id)}
                      className="p-1.5 text-[#666666] hover:text-[#EF4444] rounded-lg hover:bg-[#EF4444]/5 transition-colors opacity-0 group-hover:opacity-100 duration-200"
                      title="Delete Entry"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <h3 className="text-sm font-bold text-[#111111] mb-2">{entry.title}</h3>
                  <pre className="text-xs text-[#666666] font-sans leading-relaxed whitespace-pre-wrap">
                    {entry.content}
                  </pre>
                  
                  {/* Footer status */}
                  <div className="flex items-center justify-between border-t border-[#ECECEC] pt-3.5 mt-4 text-[9px] font-mono text-[#666666]">
                    <span>Index status: Vector Synthesized (1536d)</span>
                    <span>Last updated: {new Date(entry.updated_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
