import { useState } from 'react';
import { User } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { Wrench, AlertCircle, Mail, Lock } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface LoginProps {
  onLogin: (user: User) => void;
  onShowSignup: () => void;
}

export function Login({ onLogin, onShowSignup }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-d620aecb/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      if (data.success && data.user) {
        // Store session token in localStorage
        localStorage.setItem('access_token', data.session.access_token);
        
        const user: User = {
          id: data.user.id,
          name: data.user.name,
          email: data.user.email,
        };
        onLogin(user);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Failed to connect to server. Please try again.');
    } finally {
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
            <h1 className="text-2xl sm:text-3xl lg:text-4xl mb-2 sm:mb-3 text-[#334443]">Maintenance System</h1>
            <p className="text-[#34656D] text-base sm:text-lg">Hello, please login to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            {error && (
              <div className="bg-red-50 border-2 border-red-300 rounded-xl p-3 sm:p-4 flex items-start gap-3 text-red-800">
                <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
                <p className="text-sm sm:text-base">{error}</p>
              </div>
            )}
            
            <div className="space-y-2 sm:space-y-3">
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
                  className="pl-11 sm:pl-14 h-12 sm:h-14 text-base sm:text-lg border-2 border-[#34656D]/30 focus:border-[#34656D] focus:ring-[#34656D] rounded-xl bg-white"
                />
              </div>
            </div>

            <div className="space-y-2 sm:space-y-3">
              <Label htmlFor="password" className="text-sm sm:text-base text-[#334443]">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-[#34656D]/60" size={20} />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  className="pl-11 sm:pl-14 h-12 sm:h-14 text-base sm:text-lg border-2 border-[#34656D]/30 focus:border-[#34656D] focus:ring-[#34656D] rounded-xl bg-white"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 sm:h-14 text-base sm:text-lg bg-[#34656D] hover:bg-[#2d5660] text-[#FAF8F1] shadow-lg rounded-xl" 
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center gap-2 sm:gap-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 border-3 border-[#FAF8F1]/30 border-t-[#FAF8F1] rounded-full animate-spin"></div>
                  Logging in...
                </span>
              ) : (
                'Login'
              )}
            </Button>
          </form>

          <div className="mt-6 sm:mt-8 text-center">
            <div className="relative my-4 sm:my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-[#34656D]/20"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 sm:px-4 bg-[#FAF8F1] text-[#34656D] text-sm sm:text-base">Don't have an account?</span>
              </div>
            </div>
            
            <button
              onClick={onShowSignup}
              className="text-[#34656D] hover:text-[#334443] transition-colors text-base sm:text-lg font-medium"
              disabled={loading}
            >
              Create an account here
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}