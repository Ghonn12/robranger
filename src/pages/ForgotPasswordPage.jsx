import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validators';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const { forgotPassword, isLoading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      toast.error('Please enter a valid email address');
      return;
    }

    setEmailError(null);

    try {
      const result = await forgotPassword(email);
      if (result?.success) {
        setSubmitted(true);
        toast.success('Password reset link sent successfully!');
      } else {
        toast.error('Failed to submit reset request. Try again.');
      }
    } catch (err) {
      toast.error(err?.message || 'Something went wrong');
    }
  };

  return (
    <GlassCard className="w-full max-w-md mx-auto p-8 shadow-2xl border-white/10 bg-slate-900/60 backdrop-blur-2xl">
      {!submitted ? (
        <>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white tracking-tight">Reset Password</h2>
            <p className="text-slate-400 text-sm mt-2">
              Enter your email address and we'll send you a recovery link
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@domain.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              error={emailError}
              icon={Mail}
              required
            />

            <Button
              type="submit"
              loading={isLoading}
              className="w-full py-3 shadow-lg shadow-indigo-500/20"
            >
              Send Reset Link
            </Button>
          </form>
        </>
      ) : (
        <div className="text-center py-6">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6 text-emerald-400">
            <CheckCircle2 size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Check your Email</h2>
          <p className="text-slate-400 text-sm mt-3 leading-relaxed">
            We have sent a password reset link to <strong className="text-indigo-300 font-medium">{email}</strong>.
            Please follow the instructions in the email to reset your credentials.
          </p>
          <Button
            variant="secondary"
            className="mt-8 px-6 py-2.5"
            onClick={() => setSubmitted(false)}
          >
            Resend Email
          </Button>
        </div>
      )}

      <div className="text-center mt-8 text-sm">
        <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold flex items-center justify-center gap-1.5">
          ← Back to Login
        </Link>
      </div>
    </GlassCard>
  );
}
