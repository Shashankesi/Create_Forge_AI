import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreateForgeMark } from '../components/brand/CreateForgeMark';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { IllustrationFrame } from '../components/common/IllustrationFrame';
import { AmbientParticles, FloatingElement } from '../components/common/MotionPrimitives';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import {
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const rawFrom =
    location.state?.from?.pathname ||
    (typeof location.state?.from === 'string' ? location.state.from : null);

  const targetPath =
    rawFrom &&
    rawFrom.startsWith('/') &&
    !rawFrom.startsWith('/login') &&
    !rawFrom.startsWith('/register') &&
    !rawFrom.startsWith('/404')
      ? rawFrom
      : '/dashboard';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(targetPath, { replace: true });
    }
  }, [isAuthenticated, navigate, targetPath]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError('Please provide your email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await login({ email: cleanEmail, password });
      if (res?.success) {
        showToast('Signed in successfully.', 'success');
        navigate(targetPath, { replace: true });
      } else {
        setError(res?.message || 'Invalid email or password. Please try again.');
      }
    } catch (err) {
      setError(
        err?.customMessage ||
          err?.response?.data?.message ||
          'Invalid email or password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[88vh] flex items-center justify-center px-4 py-10 sm:py-14 hero-glow-bg overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#8B5CF6]/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-80 h-80 rounded-full bg-[#67E8F9]/22 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl w-full glass-panel rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_28px_72px_-20px_rgba(39,32,92,0.3)] dark:shadow-[0_28px_72px_-20px_rgba(4,6,18,0.8)]"
      >
        {/* Left Creative Universe Panel */}
        <div className="lg:col-span-6 p-8 sm:p-10 bg-gradient-to-br from-[#11152B] via-[#27205C] to-[#6955E8] text-white flex flex-col justify-between gap-7 relative overflow-hidden">
          <AmbientParticles count={10} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-14 -right-12 w-56 h-56 rounded-full bg-[#67E8F9]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-12 w-56 h-56 rounded-full bg-[#F5D0FE]/22 blur-3xl"
          />

          <div className="relative z-10 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <CreateForgeMark size={34} variant="inverted" />
              <span className="font-extrabold tracking-tight text-white font-display text-xl">
                CreateForge<span className="text-[#C4B5FD]"> AI</span>
              </span>
            </Link>

            <div className="space-y-2.5 pt-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold font-display leading-[1.15] text-white">
                Welcome Back to Your Creative Universe.
              </h1>
              <p className="text-xs sm:text-sm text-[#DCE5FF]/85 leading-relaxed max-w-md">
                Your ideas are waiting. Sign in and continue creating something extraordinary.
              </p>
            </div>
          </div>

          {/* Illustrated Creative-World Slot */}
          <div className="relative z-10">
            <IllustrationFrame
              slot="world"
              alt="Floating creative universe islands with art studio and library"
              compact
              aspectClass="aspect-[16/9]"
              className="rounded-2xl border-white/25"
            />
            <FloatingElement
              amplitude={7}
              duration={6.5}
              className="hidden sm:flex absolute -top-3 -right-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 items-center gap-1.5 text-[11px] font-semibold text-white shadow-lg"
            >
              <Sparkles className="w-3 h-3 text-[#67E8F9]" />
              <span>AI Studio Ready</span>
            </FloatingElement>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-white/15 relative z-10 text-[11px] text-[#DCE5FF]">
            {['Articles & Titles', 'Visual Synthesis', 'Saved Library'].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#67E8F9] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Authentication Form Panel */}
        <div className="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-center bg-white/75 dark:bg-[#171D3B]/60 backdrop-blur-xl">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-extrabold text-[#11152B] dark:text-white font-display">
                {t('signInTitle')}
              </h2>
              <p className="text-xs sm:text-sm text-[#433D6B] dark:text-[#C7C4E2]">
                {t('signInSubtitle')}
              </p>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-200 text-xs flex items-center gap-2.5"
                role="alert"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label={t('emailLabel')}
                type="email"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoFocus
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#27205C] dark:text-[#C4B5FD]">
                    {t('passwordLabel')}
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-[11px] font-medium text-[#76709C] hover:text-[#6955E8] dark:hover:text-[#67E8F9] flex items-center gap-1 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showPassword ? 'Hide' : 'Show'}</span>
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#76709C] dark:text-[#8B8FB8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#11152B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 hover:border-[#6955E8]/35 rounded-xl text-[#11152B] dark:text-[#F4F1FF] placeholder-[#76709C]/70 focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8] transition-all"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                loading={loading}
                disabled={loading}
                className="w-full mt-2"
                icon={ArrowRight}
              >
                {loading ? 'Signing in...' : t('signInBtn')}
              </Button>
            </form>

            <p className="text-center text-xs text-[#433D6B] dark:text-[#C7C4E2] pt-4 border-t border-[#6955E8]/12 dark:border-[#C4B5FD]/15">
              {t('noAccountPrompt')}{' '}
              <Link
                to="/register"
                className="text-[#6955E8] dark:text-[#67E8F9] font-bold hover:underline"
              >
                {t('signUpBtn')}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
