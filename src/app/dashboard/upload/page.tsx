'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import {
  generateDocumentWithAI,
  extractLeadInsights,
  retrieveKnowledgeContext,
  PipelineStep
} from '@/services/aiPipeline';
import {
  UploadCloud,
  FileText,
  Mail,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Database,
  CheckCircle2,
  AlertCircle,
  Clock
} from 'lucide-react';

export default function UploadPage() {

  const router = useRouter();
  const addUpload = useStore((state) => state.addUpload);
  const updateUploadStatus = useStore((state) => state.updateUploadStatus);
  const addDocument = useStore((state) => state.addDocument);
  const knowledgeBase = useStore((state) => state.knowledgeBase);

  // Form states
  const [activeTab, setActiveTab] = useState<'file' | 'email' | 'transcript'>('file');
  const [manualEmail, setManualEmail] = useState('');
  const [manualTranscript, setManualTranscript] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; text: string }[]>([]);

  // Pipeline Processing states
  const [isProcessing, setIsProcessing] = useState(false);
  const [pipelineSteps, setPipelineSteps] = useState<PipelineStep[]>([]);
  const [processingFilename, setProcessingFilename] = useState('');

  // Dragging states
  const [isDragging, setIsDragging] = useState(false);

  const triggerPipeline = async (
    filename: string,
    rawContent: string,
    fileType: 'pdf' | 'docx' | 'txt' | 'email' | 'transcript',
    fileSize: number
  ) => {
    setIsProcessing(true);
    setProcessingFilename(filename);

    const uploadId = 'up-' + Math.random().toString(36).substr(2, 9);
    const docId = 'doc-' + Math.random().toString(36).substr(2, 9);

    addUpload({
      id: uploadId,
      filename,
      file_type: fileType,
      status: 'pending',
      raw_content: rawContent,
      original_size_bytes: fileSize,
      created_at: new Date().toISOString()
    });

    try {
      updateUploadStatus(uploadId, 'parsing');
      const insights = extractLeadInsights(filename, rawContent);

      await new Promise(r => setTimeout(r, 600));
      updateUploadStatus(uploadId, 'extracting');

      const retrievedContext = retrieveKnowledgeContext(rawContent, knowledgeBase);
      const selectedModel = localStorage.getItem('ollama-selected-model') || 'qwen2.5:14b';

      const documentResult = await generateDocumentWithAI(
        rawContent,
        insights,
        retrievedContext,
        selectedModel,
        (steps) => {
          setPipelineSteps(steps);
        }
      );

      updateUploadStatus(uploadId, 'completed', insights);

      addDocument({
        id: docId,
        lead_upload_id: uploadId,
        title: documentResult.title,
        content_markdown: documentResult.contentMarkdown,
        status: 'draft',
        version: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

      setTimeout(() => {
        router.push(`/dashboard/documents/${docId}`);
      }, 1000);

    } catch (err) {
      console.error(err);
      updateUploadStatus(uploadId, 'failed');
      setIsProcessing(false);
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualEmail.trim()) return;
    const firstLine = manualEmail.trim().split('\n')[0].substring(0, 30);
    const filename = `Email_Thread_${firstLine.replace(/[^a-z0-9]/gi, '_')}.txt`;
    triggerPipeline(filename, manualEmail, 'email', manualEmail.length);
  };

  const handleTranscriptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTranscript.trim()) return;
    const filename = `Call_Transcript_${new Date().toLocaleDateString().replace(/\//g, '_')}.txt`;
    triggerPipeline(filename, manualTranscript, 'transcript', manualTranscript.length);
  };

  const handleUnifiedSubmit = async () => {
    try {
      setIsProcessing(true);

      if (uploadedFiles.length === 0) {
        alert('Please upload a document first');
        return;
      }

      const response = await fetch('/api/run-python-pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filenames: uploadedFiles.map(f => f.name)
        })
      });

      const data = await response.json();
      console.log(data);

      if (!data.success) {
        alert(data.error || 'Pipeline failed');
        return;
      }

      router.push('/dashboard/proposal-review');

    } catch (error) {
      console.error(error);
      alert('Pipeline failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length === 0) return;

    for (const file of Array.from(files)) {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();

      if (!['pdf', 'docx', 'txt', 'png', 'jpg', 'jpeg'].includes(fileExtension || '')) {
        alert(`Skipping unsupported file: ${file.name}`);
        continue;
      }

      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload-document', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      setUploadedFiles(prev => [
        ...prev,
        { name: file.name, text: data.text || '' }
      ]);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-[#111111]">Lead Ingestion Engine</h1>
        <p className="text-sm text-[#666666] mt-1">Upload files or input client logs to run your corporate knowledge extraction pipelines.</p>
      </div>

      {isProcessing ? (
        <div className="bg-white border border-[#ECECEC] rounded-[32px] p-8 shadow-sm max-w-2xl mx-auto space-y-8 animate-fade-in-up">
          <div className="text-center pb-4 border-b border-[#ECECEC]">
            <span className="text-[10px] uppercase font-bold text-[#FF6200] tracking-wider animate-pulse flex justify-center items-center gap-1">
              <Sparkles size={11} className="animate-spin" /> Ingestion Pipeline Running
            </span>
            <h2 className="text-lg font-bold text-[#111111] mt-2 truncate">Processing {processingFilename}</h2>
            <p className="text-xs text-[#666666] mt-1">Querying internal knowledge vectors and generating bespoke documentation...</p>
          </div>

          <div className="space-y-6">
            {pipelineSteps.map((step, idx) => {
              const isRunning = step.status === 'running';
              const isCompleted = step.status === 'completed';

              return (
                <div key={step.name} className="flex gap-4 items-start">
                  <div className="relative flex flex-col items-center shrink-0">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center border text-[10px] font-bold ${
                        isCompleted
                          ? 'bg-[#22C55E]/10 border-[#22C55E] text-[#22C55E]'
                          : isRunning
                          ? 'bg-[#FF6200]/10 border-[#FF6200] text-[#FF6200] animate-pulse'
                          : 'bg-[#FAFAF8] border-[#ECECEC] text-[#666666]'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 size={13} /> : idx + 1}
                    </div>
                    {idx < 3 && (
                      <div
                        className={`w-0.5 h-10 border-l border-dashed my-1 ${
                          isCompleted ? 'border-[#22C55E]' : 'border-[#ECECEC]'
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 pt-0.5">
                    <h3
                      className={`text-xs font-bold ${
                        isCompleted ? 'text-[#22C55E]' : isRunning ? 'text-[#FF6200]' : 'text-[#666666]'
                      }`}
                    >
                      {step.name}
                    </h3>
                    <p className="text-[11px] text-[#666666] mt-0.5 leading-relaxed truncate">
                      {step.message}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-2 p-3 bg-[#FAFAF8] border border-[#ECECEC] rounded-xl text-[10px] font-bold text-[#666666]">
            <Clock size={12} className="stroke-[2.5]" />
            <span>Redirecting to document workspace upon compile completion...</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Ingestion panel */}
          <div className="lg:col-span-8 bg-white border border-[#ECECEC] rounded-[32px] p-8 shadow-sm">
            <div className="space-y-8">

              {/* DOCUMENTS */}
              <div>
                <h3 className="text-sm font-bold text-[#111111] mb-3">Documents</h3>

                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border border-dashed rounded-[24px] p-10 text-center ${
                    isDragging
                      ? 'border-[#FF6200] bg-[#FF6200]/5'
                      : 'border-[#ECECEC] bg-[#FAFAF8]'
                  }`}
                >
                  <UploadCloud size={24} className="mx-auto mb-3 text-[#FF6200]" />

                  <p className="text-sm font-medium">Upload PDF, DOCX, TXT or Image</p>
                  <p className="text-xs text-[#666666] mt-2">Add proposal documents, resumes or requirements</p>

                  {uploadedFiles.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                      {uploadedFiles.map((file, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#ECECEC] rounded-full text-xs font-medium text-[#111111]"
                        >
                          <span className="text-green-500">✓</span>
                          <span className="max-w-[160px] truncate">{file.name}</span>
                          <button
                          onClick={async () => {
                            // remove from server
                            await fetch('/api/delete-upload', {
                              method: 'DELETE',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ filename: file.name })
                            });
                            // remove from UI state
                            setUploadedFiles(prev => prev.filter((_, idx) => idx !== i));
                          }}
                          className="ml-1 text-[#999] hover:text-red-500 transition-colors font-bold"
                        >
                          ×
                        </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <label className="inline-block mt-4 px-4 py-2 bg-white border border-[#ECECEC] rounded-xl cursor-pointer">
                    Browse Files
                    <input
                      type="file"
                      accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
                      multiple
                      className="hidden"
                      onChange={async (e) => {
                        const files = e.target.files;
                        if (!files?.length) return;

                        for (const file of Array.from(files)) {
                          const formData = new FormData();
                          formData.append('file', file);

                          const response = await fetch('/api/upload-document', {
                            method: 'POST',
                            body: formData
                          });

                          const data = await response.json();

                          setUploadedFiles(prev => [
                            ...prev,
                            { name: file.name, text: data.text || '' }
                          ]);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <button
                onClick={async () => {
                  if (uploadedFiles.length === 0) {
                    alert('Please upload at least one document first');
                    return;
                  }

                  setIsProcessing(true);
                  setProcessingFilename(uploadedFiles.map(f => f.name).join(', '));

                  setPipelineSteps([
                    { name: 'File Extraction',     message: 'Reading uploaded documents...', status: 'running' },
                    { name: 'Content Analysis',    message: 'Extracting lead insights...',   status: 'idle' },
                    { name: 'Proposal Generation', message: 'Generating sections via LLM...', status: 'idle' },
                    { name: 'Document Build',      message: 'Compiling final .docx...',      status: 'idle' },
                  ]);

                  // start pipeline — returns immediately
                  const startRes = await fetch('/api/run-python-pipeline', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                  });

                  if (!startRes.ok) {
                    alert('Failed to start pipeline');
                    setIsProcessing(false);
                    return;
                  }

                  // poll every 4 seconds until complete
                  const poll = setInterval(async () => {
                    try {
                      const statusRes = await fetch('/api/pipeline-status');
                      const statusData = await statusRes.json();

                      if (statusData.status === 'complete') {
                        clearInterval(poll);

                        setPipelineSteps([
                          { name: 'File Extraction',     message: 'Documents extracted successfully', status: 'completed' },
                          { name: 'Content Analysis',    message: 'Lead insights extracted',          status: 'completed' },
                          { name: 'Proposal Generation', message: 'All sections generated',           status: 'completed' },
                          { name: 'Document Build',      message: 'final_proposal.docx ready',        status: 'completed' },
                        ]);

                        setTimeout(() => {
                          router.push('/dashboard/proposal-review');
                        }, 1500);
                      }

                      if (statusData.status === 'failed') {
                        clearInterval(poll);
                        alert(`Pipeline failed: ${statusData.error}`);
                        setIsProcessing(false);
                      }

                    } catch (err) {
                      console.error('Polling error:', err);
                    }
                  }, 4000);
                }}
                className="w-full py-4 bg-[#FF6200] text-white rounded-xl font-bold hover:bg-[#FF8B3D]"
              >
                Generate Intelligence Report
              </button>

            </div>
          </div>

          {/* Right Info Box */}
          <div className="lg:col-span-4 bg-white border border-[#ECECEC] rounded-[32px] p-6 shadow-sm space-y-6">
            <h3 className="text-xs font-bold text-[#111111] border-b border-[#ECECEC] pb-3 uppercase tracking-wider">
              Ingestion Guidance
            </h3>

            <div className="space-y-4 text-xs leading-relaxed text-[#666666]">
              <div className="flex gap-3">
                <Database size={15} className="text-[#FF6200] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#111111]">Knowledge Retrieval (RAG)</h4>
                  <p className="mt-0.5">The pipeline cross-references terms against active Pricing, FAQs, or Sales SOPs inside the Knowledge Base automatically.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Sparkles size={15} className="text-[#FF6200] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#111111]">Local Ollama Ingestion</h4>
                  <p className="mt-0.5">Selected model runs on your machine. Turn on your Ollama server locally to process requests locally.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <AlertCircle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-[#111111]">Privacy Assured</h4>
                  <p className="mt-0.5">Files are processed in-memory or on local LLM endpoints. Corporate information remains secure.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}