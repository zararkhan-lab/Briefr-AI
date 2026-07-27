'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Cpu, Loader2 } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please provide your email address.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      
      {/* Back button home */}
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-[#FF6200] flex items-center justify-center text-white">
            <Cpu size={15} />
          </div>
          <span className="font-serif text-lg font-bold text-[#111111] group-hover:text-[#FF6200] transition-colors">
            Briefr
          </span>
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
          Reset your password
        </h2>
        <p className="mt-3 text-sm text-[#666666]">
          Provide your work email and we will send a password reset code.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 border border-[#ECECEC] sm:rounded-3xl shadow-sm sm:px-10">
          {isSent ? (
            <div className="text-center space-y-4">
              <div className="p-3.5 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/20 text-xs font-semibold text-[#22C55E]">
                Recovery email sent! Please check your inbox for instructions.
              </div>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6200] hover:text-[#FF8B3D] transition-colors pt-2"
              >
                <ArrowLeft size={13} />
                <span>Return to sign in</span>
              </Link>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {error && (
                <div className="p-3.5 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/20 text-xs font-semibold text-[#EF4444]">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Email Address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-3 text-sm text-[#111111] placeholder-[#666666]/50 focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative flex w-full justify-center items-center gap-1.5 py-3.5 px-4 bg-[#FF6200] text-white text-sm font-bold rounded-2xl hover:bg-[#FF8B3D] focus:outline-none focus:ring-2 focus:ring-[#FF6200] focus:ring-offset-2 transition-colors disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <span>Send Recovery Link</span>
                  )}
                </button>
              </div>

              <div className="text-center pt-2">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#666666] hover:text-[#111111] transition-colors"
                >
                  <ArrowLeft size={13} />
                  <span>Back to login</span>
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
