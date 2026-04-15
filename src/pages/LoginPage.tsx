// ============================================================================
// Login Page Component
// ============================================================================
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const from = (location.state as { from?: { pathname?: string } })?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { error } = await signIn(email, password);

    if (error) {
      toast.error(error.message || 'Failed to sign in');
      setIsLoading(false);
      return;
    }

    toast.success('Welcome back!');
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0D2818] pt-24 pb-16 flex items-center justify-center">
      <div className="w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1a3a25] rounded-2xl p-8 border border-[#2d5a2d]"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-bold text-[#F5F5DC] mb-2">Welcome Back</h1>
            <p className="text-[#8FBC8F]">Sign in to your Organic Harvest account</p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mb-6 rounded-xl border border-[#C9A227]/40 bg-[#C9A227]/10 p-4">
              <p className="text-[#F5F5DC] text-sm font-medium mb-2">Demo mode is active</p>
              <p className="text-[#8FBC8F] text-sm">Customer: demo@organicharvest.com / demo123</p>
              <p className="text-[#8FBC8F] text-sm">Admin: admin@organicharvest.com / admin123</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEmail('demo@organicharvest.com');
                    setPassword('demo123');
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#0D2818] border border-[#2d5a2d] text-[#F5F5DC] text-xs hover:border-[#C9A227] transition-colors"
                >
                  Use Customer Demo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEmail('admin@organicharvest.com');
                    setPassword('admin123');
                  }}
                  className="px-3 py-1.5 rounded-full bg-[#0D2818] border border-[#2d5a2d] text-[#F5F5DC] text-xs hover:border-[#C9A227] transition-colors"
                >
                  Use Admin Demo
                </button>
              </div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FBC8F]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg pl-12 pr-4 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] transition-colors"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#F5F5DC] text-sm font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8FBC8F]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#0D2818] border border-[#2d5a2d] rounded-lg pl-12 pr-12 py-3 text-[#F5F5DC] placeholder-[#8FBC8F]/60 focus:outline-none focus:border-[#C9A227] transition-colors"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8FBC8F] hover:text-[#F5F5DC]"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-[#C9A227]" />
                <span className="text-[#8FBC8F] text-sm">Remember me</span>
              </label>
              <Link to="#" className="text-[#C9A227] text-sm hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-[#C9A227] text-[#0D2818] px-8 py-4 rounded-full font-semibold hover:bg-[#d4b43a] transition-colors disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-[#0D2818] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-[#2d5a2d]" />
            <span className="text-[#8FBC8F] text-sm">or</span>
            <div className="flex-1 h-px bg-[#2d5a2d]" />
          </div>

          {/* Social Login */}
          <button
            onClick={() => toast.info('Google login coming soon!')}
            className="w-full flex items-center justify-center gap-3 bg-[#0D2818] border border-[#2d5a2d] text-[#F5F5DC] px-8 py-3 rounded-full font-medium hover:border-[#C9A227] transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-[#8FBC8F] mt-8">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-[#C9A227] hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
