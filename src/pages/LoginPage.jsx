import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { FaGoogle, FaDiscord, FaGithub } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validators';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [rememberMe, setRememberMe] = useState(false);
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate inputs
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    
    if (emailErr || passErr) {
      setErrors({
        email: emailErr,
        password: passErr,
      });
      toast.error('Please fix the errors before signing in');
      return;
    }

    setErrors({});
    
    try {
      const result = await login(email, password);
      if (result?.success) {
        toast.success('Successfully logged in! Welcome back!');
        navigate('/dashboard');
      } else {
        toast.error('Invalid credentials, please try again');
      }
    } catch (err) {
      toast.error(err?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <GlassCard className="w-full max-w-md mx-auto p-8 shadow-2xl border-white/10 bg-slate-900/60 backdrop-blur-2xl">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">Welcome Back</h2>
        <p className="text-slate-400 text-sm mt-2">Sign in to continue your scripting journey</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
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

        <div className="flex items-center justify-between text-xs sm:text-sm pt-1">
          <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              className="rounded bg-white/5 border border-white/10 text-indigo-500 focus:ring-indigo-500/50"
            />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          loading={isLoading}
          className="w-full py-3 shadow-lg shadow-indigo-500/20"
        >
          Sign In
        </Button>
      </form>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-white/5" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-slate-900 px-3.5 text-slate-500 font-semibold tracking-wider">
            Or continue with
          </span>
        </div>
      </div>

      {/* Social login buttons (UI only) */}
      <div className="grid grid-cols-3 gap-3">
        <Button
          variant="secondary"
          size="sm"
          className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-white"
          onClick={() => toast.success('Google social sign-in loaded (mock)')}
        >
          <FaGoogle size={16} />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-white"
          onClick={() => toast.success('Discord social sign-in loaded (mock)')}
        >
          <FaDiscord size={16} />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="w-full py-2.5 flex items-center justify-center gap-2 text-slate-300 hover:text-white"
          onClick={() => toast.success('GitHub social sign-in loaded (mock)')}
        >
          <FaGithub size={16} />
        </Button>
      </div>

      <div className="text-center mt-8 text-sm text-slate-400">
        Don't have an account?{' '}
        <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-semibold">
          Create Account
        </Link>
      </div>
    </GlassCard>
  );
}
