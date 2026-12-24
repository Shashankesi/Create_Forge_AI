import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Avatar } from '../components/common/Avatar';
import { Button } from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import {
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ShieldCheck,
  LogOut,
  User as UserIcon,
  Mail,
  Calendar,
} from 'lucide-react';

export const ProfilePage = () => {
  const { user, changePassword, logout } = useAuth();
  const { t } = useLanguage();
  const { showToast } = useToast();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pwdError, setPwdError] = useState('');

  const calculatePasswordStrength = (pwd) => {
    if (!pwd) return 0;
    let score = 0;
    if (pwd.length >= 6) score += 25;
    if (pwd.length >= 10) score += 25;
    if (/[A-Z]/.test(pwd)) score += 25;
    if (/[0-9!@#$%^&*]/.test(pwd)) score += 25;
    return score;
  };

  const strength = calculatePasswordStrength(newPassword);

  const getStrengthMeta = (s) => {
    if (s <= 25) return { label: t('strengthWeak'), bar: 'bg-rose-500', text: 'text-rose-500' };
    if (s <= 50) return { label: t('strengthFair'), bar: 'bg-amber-500', text: 'text-amber-500' };
    if (s <= 75) return { label: t('strengthGood'), bar: 'bg-[#6955E8]', text: 'text-[#6955E8] dark:text-[#C4B5FD]' };
    return { label: t('strengthStrong'), bar: 'bg-emerald-500', text: 'text-emerald-600 dark:text-emerald-400' };
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwdError('');

    if (newPassword.length < 6) {
      setPwdError(t('passwordMinLength'));
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwdError(t('passwordMismatch'));
      return;
    }

    setLoading(true);
    try {
      const res = await changePassword({ currentPassword, newPassword });
      if (res.success) {
        showToast(t('toastPasswordUpdated'), 'success');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err) {
      setPwdError(err.customMessage || 'Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  const strengthMeta = getStrengthMeta(strength);

  return (
    <div className="max-w-4xl space-y-6 pb-10">
      {/* Header */}
      <div className="pb-4 border-b border-[#6955E8]/15 dark:border-[#C4B5FD]/15 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6955E8] to-[#27205C] text-white flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(105,85,232,0.55)] shrink-0">
          <UserIcon className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#11152B] dark:text-white font-display">
            {t('profileTitle')}
          </h2>
          <p className="text-xs text-[#433D6B] dark:text-[#C7C4E2]">
            {t('profileSubtitle')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Identity Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-4 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#11152B] via-[#27205C] to-[#6955E8] text-white p-6 text-center flex flex-col justify-between gap-6 shadow-[0_20px_48px_-16px_rgba(39,32,92,0.5)] border border-[#C4B5FD]/25"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-10 w-36 h-36 rounded-full bg-[#67E8F9]/25 blur-2xl"
          />
          <div className="relative z-10 space-y-4 pt-2">
            <div className="inline-block rounded-full p-1 bg-gradient-to-br from-[#67E8F9] via-[#C4B5FD] to-[#F5D0FE] shadow-lg">
              <Avatar name={user?.name || 'User'} size="xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-display">
                {user?.name || 'User'}
              </h3>
              <p className="text-xs text-[#DCE5FF]/80 truncate mt-0.5">{user?.email}</p>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-[11px] font-semibold text-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {t('verifiedActive')}
            </div>
          </div>

          <button
            onClick={logout}
            className="relative z-10 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t('navLogout')}</span>
          </button>
        </motion.div>

        {/* Details & Security */}
        <div className="md:col-span-8 space-y-6">
          {/* Account Information */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <h4 className="text-sm font-bold text-[#11152B] dark:text-white font-display pb-3 border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/12">
              {t('accountInfo')}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#F4F1FF]/80 dark:bg-[#11152B]/60 border border-[#6955E8]/12 dark:border-[#C4B5FD]/15 space-y-1">
                <span className="flex items-center gap-1.5 text-[#76709C] dark:text-[#8B8FB8] text-[11px] font-medium">
                  <UserIcon className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#C4B5FD]" />
                  {t('fullName')}
                </span>
                <span className="text-sm font-bold text-[#11152B] dark:text-white block">
                  {user?.name || 'N/A'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F4F1FF]/80 dark:bg-[#11152B]/60 border border-[#6955E8]/12 dark:border-[#C4B5FD]/15 space-y-1">
                <span className="flex items-center gap-1.5 text-[#76709C] dark:text-[#8B8FB8] text-[11px] font-medium">
                  <Mail className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#C4B5FD]" />
                  {t('emailAddress')}
                </span>
                <span className="text-sm font-bold text-[#11152B] dark:text-white truncate block">
                  {user?.email || 'N/A'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F4F1FF]/80 dark:bg-[#11152B]/60 border border-[#6955E8]/12 dark:border-[#C4B5FD]/15 space-y-1">
                <span className="flex items-center gap-1.5 text-[#76709C] dark:text-[#8B8FB8] text-[11px] font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#6955E8] dark:text-[#C4B5FD]" />
                  {t('memberSince')}
                </span>
                <span className="text-sm font-bold text-[#11152B] dark:text-white block">
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : '—'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F4F1FF]/80 dark:bg-[#11152B]/60 border border-[#6955E8]/12 dark:border-[#C4B5FD]/15 space-y-1">
                <span className="text-[#76709C] dark:text-[#8B8FB8] text-[11px] font-medium block">
                  {t('accountStatus')}
                </span>
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {t('verifiedActive')}
                </span>
              </div>
            </div>
          </div>

          {/* Change Password */}
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#6955E8]/12 dark:border-[#C4B5FD]/12">
              <h4 className="text-sm font-bold text-[#11152B] dark:text-white font-display">
                {t('changePasswordTitle')}
              </h4>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t('encryptedBadge')}
              </span>
            </div>

            {pwdError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-200 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{pwdError}</span>
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#27205C] dark:text-[#C4B5FD]">
                    {t('currentPassword')}
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowCurrent((prev) => !prev)}
                    className="text-[#76709C] hover:text-[#6955E8] dark:hover:text-[#67E8F9]"
                  >
                    {showCurrent ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <input
                  type={showCurrent ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#11152B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 rounded-xl text-[#11152B] dark:text-white placeholder-[#76709C]/70 focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8] transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-[#27205C] dark:text-[#C4B5FD]">
                    {t('newPassword')}
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowNew((prev) => !prev)}
                    className="text-[#76709C] hover:text-[#6955E8] dark:hover:text-[#67E8F9]"
                  >
                    {showNew ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <input
                  type={showNew ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#11152B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 rounded-xl text-[#11152B] dark:text-white placeholder-[#76709C]/70 focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8] transition-all"
                  required
                />
                {newPassword && (
                  <div className="space-y-1 pt-1">
                    <div className="h-1.5 w-full bg-[#DCE5FF]/70 dark:bg-[#11152B] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${strength}%` }}
                        className={`h-full rounded-full ${strengthMeta.bar}`}
                      />
                    </div>
                    <span className={`text-[11px] font-semibold ${strengthMeta.text}`}>
                      Strength: {strengthMeta.label}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#27205C] dark:text-[#C4B5FD]">
                  {t('confirmNewPassword')}
                </label>
                <input
                  type={showNew ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/90 dark:bg-[#11152B]/80 border border-[#6955E8]/20 dark:border-[#C4B5FD]/25 rounded-xl text-[#11152B] dark:text-white placeholder-[#76709C]/70 focus:outline-none focus:ring-2 focus:ring-[#6955E8]/35 focus:border-[#6955E8] transition-all"
                  required
                />
              </div>

              <div className="pt-2">
                <Button type="submit" size="sm" loading={loading}>
                  {t('updatePasswordBtn')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
