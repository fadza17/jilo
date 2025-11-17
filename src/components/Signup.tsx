import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Wrench, AlertCircle, CheckCircle, Mail, Lock, UserIcon } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface SignupProps {
  onSignup: (user: User) => void;
  onBackToLogin: () => void;
}

export function Signup({ onSignup, onBackToLogin }: SignupProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d620aecb/signup`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ name, email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Signup failed');
        setLoading(false);
        return;
      }

      if (data.success && data.user) {
        setSuccess(true);
        
        // Wait 2 seconds then redirect to login
        setTimeout(() => {
          const user: User = {
            id: data.user.id,
            name: data.user.name,
            email: data.user.email,
          };
          onSignup(user);
        }, 2000);
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError('Failed to connect to server. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-[#34656D] via-[#2d5660] to-[#334443] flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-2xl border-0 h-auto sm:h-[90vh] flex flex-col bg-[#FAF8F1]">
        <CardContent className="p-6 sm:p-8 lg:p-10 overflow-y-auto flex-1">
          {/* Animated Logo */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-block relative group mb-4 sm:mb-6">
              <div className="absolute inset-0 bg-[#FAEAB1] rounded-3xl blur-xl opacity-60 group-hover:opacity-80 transition duration-300 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-[#34656D] to-[#334443] p-4 sm:p-6 rounded-3xl transform transition duration-300 group-hover:scale-105">
                <Wrench className="text-[#FAEAB1]" size={40} />
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2 sm:mb-3 text-[#334443]">Create Account</h1>
            <p className="text-[#34656D] text-base sm:text-lg">Join Maintenance System today</p>
          </div>

          {success ? (
            <div className="bg-[#FAEAB1]/30 border-2 border-[#FAEAB1] rounded-xl p-6 sm:p-8 text-center space-y-3 sm:space-y-4">
              <div className="inline-block bg-[#FAEAB1]/50 p-4 sm:p-5 rounded-full">
                <CheckCircle className="text-[#34656D]" size={48} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl text-[#334443] mb-2">Success!</h2>
                <p className="text-[#34656D] text-base sm:text-lg">Your account has been created</p>
                <p className="text-[#34656D] mt-2 text-sm sm:text-base">Redirecting to dashboard...</p>
              </div>
              <div className="flex justify-center pt-3 sm:pt-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 border-4 border-[#34656D]/30 border-t-[#34656D] rounded-full animate-spin"></div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {error && (
                <div className="bg-red-50 border-2 border-red-300 rounded-xl p-3 sm:p-4 flex items-start gap-3 text-red-800">
                  <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
                  <p className="text-sm sm:text-base">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm sm:text-base text-[#334443]">Full Name</Label>
                <div className="relative">
                  <UserIcon className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#34656D]/60" size={20} />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    disabled={loading}
                    className="pl-11 sm:pl-14 h-11 sm:h-12 text-base border-2 border-[#34656D]/30 focus:border-[#34656D] focus:ring-[#34656D] rounded-xl bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm sm:text-base text-[#334443]">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#34656D]/60" size={20} />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                    className="pl-11 sm:pl-14 h-11 sm:h-12 text-base border-2 border-[#34656D]/30 focus:border-[#34656D] focus:ring-[#34656D] rounded-xl bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm sm:text-base text-[#334443]">Password (min. 6 characters)</Label>
                <div className="relative">
                  <Lock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#34656D]/60" size={20} />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                    minLength={6}
                    className="pl-11 sm:pl-14 h-11 sm:h-12 text-base border-2 border-[#34656D]/30 focus:border-[#34656D] focus:ring-[#34656D] rounded-xl bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm sm:text-base text-[#334443]">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#34656D]/60" size={20} />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    disabled={loading}
                    className="pl-11 sm:pl-14 h-11 sm:h-12 text-base border-2 border-[#34656D]/30 focus:border-[#34656D] focus:ring-[#34656D] rounded-xl bg-white"
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-11 sm:h-12 text-base sm:text-lg bg-[#34656D] hover:bg-[#2d5660] text-[#FAF8F1] shadow-lg rounded-xl" 
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2 sm:gap-3">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 border-3 border-[#FAF8F1]/30 border-t-[#FAF8F1] rounded-full animate-spin"></div>
                    Creating account...
                  </span>
                ) : (
                  'Create Account'
                )}
              </Button>
            </form>
          )}

          {!success && (
            <div className="mt-5 sm:mt-6 text-center">
              <div className="relative my-3 sm:my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t-2 border-[#34656D]/20"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 sm:px-4 bg-[#FAF8F1] text-[#34656D] text-sm sm:text-base">Already have an account?</span>
                </div>
              </div>
              
              <button
                onClick={onBackToLogin}
                className="text-[#34656D] hover:text-[#334443] transition-colors text-base sm:text-lg font-medium"
                disabled={loading}
              >
                Login here
              </button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}