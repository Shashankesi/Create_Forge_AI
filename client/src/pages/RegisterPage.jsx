import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  User,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, label: '', color: 'bg-slate-200 dark:bg-slate-700', text: '' };
    let score = 0;
    if (pwd.length >= 6) score += 25;
    if (pwd.length >= 10) score += 25;
    if (/[A-Z]/.test(pwd)) score += 25;
    if (/[0-9!@#$%^&*]/.test(pwd)) score += 25;
    if (score <= 25) return { score, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-500' };
    if (score <= 50) return { score, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-500' };
    if (score <= 75) return { score, label: 'Good', color: 'bg-[#6955E8]', text: 'text-[#6955E8] dark:text-[#C4B5FD]' };
    return { score, label: 'Strong', color: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' };
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      setError('Please provide your name.');
      return;
    }

    if (!cleanEmail) {
      setError('Please provide a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await register({
        name: cleanName,
        email: cleanEmail,
        password,
      });

      if (res?.success) {
        showToast('Account created successfully.', 'success');
        navigate('/dashboard', { replace: true });
      } else {
        setError(res?.message || 'Failed to create account. Please try again.');
      }
    } catch (err) {
      setError(
        err?.customMessage ||
          err?.response?.data?.message ||
          'Failed to create account. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[88vh] flex items-center justify-center px-4 py-10 sm:py-14 hero-glow-bg overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#F5D0FE]/28 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-[#6955E8]/24 blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-5xl w-full glass-panel rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_28px_72px_-20px_rgba(39,32,92,0.3)] dark:shadow-[0_28px_72px_-20px_rgba(4,6,18,0.8)]"
      >
        {/* Left Brand & Artwork Panel */}
        <div className="lg:col-span-5 p-8 sm:p-10 bg-gradient-to-br from-[#11152B] via-[#27205C] to-[#6955E8] text-white flex flex-col justify-between gap-7 relative overflow-hidden">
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
                Start Creating Something Extraordinary.
              </h1>
              <p className="text-xs sm:text-sm text-[#DCE5FF]/85 leading-relaxed">
                Join CreateForge AI and bring your creative ideas to life.
              </p>
            </div>
          </div>

          <div className="relative z-10">
            <IllustrationFrame
              slot="create"
              alt="Sunlit cozy creative writing studio with floating pages and magic pen"
              compact
              aspectClass="aspect-[16/9]"
              className="rounded-2xl border-white/25"
            />
            <FloatingElement
              amplitude={6}
              duration={7}
              className="hidden sm:flex absolute -bottom-3 -left-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 items-center gap-1.5 text-[11px] font-semibold text-white shadow-lg"
            >
              <Sparkles className="w-3 h-3 text-[#F5D0FE]" />
              <span>Free Workspace</span>
            </FloatingElement>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-white/15 relative z-10 text-xs text-[#DCE5FF]">
            {[
              'Full access to AI writing, titles & visuals',
              'Personal creation history & projects',
              'Light and dark mode workspace',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#67E8F9] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Registration Form Panel */}
        <div className="lg:col-span-7 p-8 sm:p-11 flex flex-col justify-center bg-white/75 dark:bg-[#171D3B]/60 backdrop-blur-xl">
          <div className="max-w-md w-full mx-auto space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-extrabold text-[#11152B] dark:text-white font-display">
                {t('signUpTitle')}
              </h2>
              <p className="text-xs sm:text-sm text-[#433D6B] dark:text-[#C7C4E2]">
                {t('signUpSubtitle')}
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
                label={t('nameLabel')}
                type="text"
                icon={User}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                required
                autoFocus
              />

              <Input
                label={t('emailLabel')}
                type="email"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-[#27205C] dark:text-[#C4B5FD]">
                      {t('passwordLabel')}
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="text-[#76709C] hover:text-[#6955E8] dark:hover:text-[#67E8F9] transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#76709C] dark:text-[#8B8FB8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-white/90 dark:bg-[#11152B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 hover:border-[#6955E8]/35 rounded-xl text-[#11152B] dark:text-[#F4F1FF] placeholder-[#76709C]/70 focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8] transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#27205C] dark:text-[#C4B5FD]">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#76709C] dark:text-[#8B8FB8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-white/90 dark:bg-[#11152B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 hover:border-[#6955E8]/35 rounded-xl text-[#11152B] dark:text-[#F4F1FF] placeholder-[#76709C]/70 focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8] transition-all"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-[#DCE5FF]/70 dark:bg-[#11152B] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${strength.score}%` }}
                      transition={{ duration: 0.3 }}
                      className={`h-full rounded-full ${strength.color}`}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-[#76709C] dark:text-[#8B8FB8]">Password strength</span>
                    <span className={`font-semibold ${strength.text}`}>{strength.label}</span>
                  </div>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                loading={loading}
                disabled={loading}
                className="w-full mt-2"
                icon={ArrowRight}
              >
                {loading ? 'Creating account...' : t('signUpBtn')}
              </Button>
            </form>

            <p className="text-center text-xs text-[#433D6B] dark:text-[#C7C4E2] pt-4 border-t border-[#6955E8]/12 dark:border-[#C4B5FD]/15">
              {t('hasAccountPrompt')}{' '}
              <Link
                to="/login"
                className="text-[#6955E8] dark:text-[#67E8F9] font-bold hover:underline"
              >
                {t('signInBtn')}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
