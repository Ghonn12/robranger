import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { FaGoogle, FaDiscord, FaGithub } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { validateUsername, validateEmail, validatePassword, validateConfirmPassword } from '../utils/validators';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userErr = validateUsername(username);
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    const confirmErr = validateConfirmPassword(password, confirmPassword);

    if (userErr || emailErr || passErr || confirmErr) {
      setErrors({
        username: userErr,
        email: emailErr,
        password: passErr,
        confirmPassword: confirmErr,
      });
      toast.error('Please fix validation errors first');
      return;
    }

    setErrors({});

    try {
      const result = await register(username, email, password);
      if (result?.success) {
        toast.success('Account created! Welcome to RobRangers!');
        navigate('/dashboard');
      } else {
        toast.error('Registration failed, please check inputs');
      }
    } catch (err) {
      toast.error(err?.message || 'Registration failed. Try again.');
    }
  };

  return (
    <GlassCard className="w-full max-w-md mx-auto p-8 shadow-2xl border-white/10 bg-slate-900/60 backdrop-blur-2xl">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">Create Account</h2>
        <p className="text-slate-400 text-sm mt-2">Start your Roblox programming journey today</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Username"
          placeholder="RobloxBuilder"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            if (errors.username) setErrors((prev) => ({ ...prev, username: null }));
          }}
          error={errors.username}
          icon={User}
          required
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="you@domain.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
          }}
          error={errors.email}
          icon={Mail}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
          }}
          error={errors.password}
          icon={Lock}
          required
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: null }));
          }}
          error={errors.confirmPassword}
          icon={Lock}
          required
        />

        <Button
          type="submit"
          loading={isLoading}
          className="w-full py-3 shadow-lg shadow-indigo-500/20 mt-2"
        >
          Create Account
        </Button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/5" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-slate-900 px-3.5 text-slate-500 font-semibold tracking-wider">
            Or sign up with
          </span>
        </div>
      </div>

      {/* Social login buttons (UI only) */}
      <div className="grid grid-cols-3 gap-3">
        <Button
          variant="secondary"
          size="sm"
          className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-white"
          onClick={() => toast.success('Google social registration loaded (mock)')}
        >
          <FaGoogle size={16} />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-white"
          onClick={() => toast.success('Discord social registration loaded (mock)')}
        >
          <FaDiscord size={16} />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-white"
          onClick={() => toast.success('GitHub social registration loaded (mock)')}
        >
          <FaGithub size={16} />
        </Button>
      </div>

      <div className="text-center mt-6 text-sm text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold">
          Sign In
        </Link>
      </div>
    </GlassCard>
  );
}
