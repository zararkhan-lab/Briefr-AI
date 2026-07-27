'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { ArrowRight, Cpu, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const login = useStore((state) => state.login);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setIsLoading(true);
    // Simulate auth check
    setTimeout(() => {
      try {
        login(email);
        router.push('/dashboard');
      } catch (err: any) {
        setError('Authentication failed. Check your credentials.');
        setIsLoading(false);
      }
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
          Sign in to your account
        </h2>
        <p className="mt-3 text-sm text-[#666666]">
          Or{' '}
          <Link href="/signup" className="font-semibold text-[#FF6200] hover:text-[#FF8B3D] transition-colors">
            create a new 14-day free trial
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 border border-[#ECECEC] sm:rounded-3xl shadow-sm sm:px-10">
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
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-3 text-sm text-[#111111] placeholder-[#666666]/50 focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Password
                </label>
                <div className="text-xs">
                  <Link
                    href="/forgot-password"
                    className="font-semibold text-[#FF6200] hover:text-[#FF8B3D] transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full rounded-xl border border-[#ECECEC] bg-[#FAFAF8] px-4 py-3 text-sm text-[#111111] placeholder-[#666666]/50 focus:border-[#FF6200] focus:ring-1 focus:ring-[#FF6200] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 rounded border-[#ECECEC] text-[#FF6200] focus:ring-[#FF6200]"
                />
                <label htmlFor="remember-me" className="ml-2.5 block text-xs font-semibold text-[#666666]">
                  Keep me logged in for 30 days
                </label>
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
                  <>
                    <span>Sign In</span>
                    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick Mock Login Assistance */}
          <div className="mt-6 pt-6 border-t border-[#ECECEC]">
            <span className="text-[10px] uppercase font-bold text-[#666666] tracking-wider block mb-2">Demo Account</span>
            <button
              onClick={() => {
                setEmail('admin@briefr.ai');
                setPassword('password123');
              }}
              className="w-full py-2 border border-dashed border-[#FF6200]/30 rounded-xl text-[11px] font-bold text-[#FF6200] hover:bg-[#FF6200]/5 transition-colors"
            >
              Autofill Demo Credentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
