import { useState } from 'react';
import { OxyLifeLogo } from './OxyLifeLogo';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Eye, EyeOff, Leaf, Sparkles, Wind, Droplet, User, Lock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface LoginProps {
  onLoginSuccess: (username: string) => void;
  onNavigateToSignup: () => void;
}

export function Login({ onLoginSuccess, onNavigateToSignup }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    // Simulate Google OAuth login
    setIsLoading(true);
    setTimeout(() => {
      const googleUser = 'google_' + Math.random().toString(36).substring(7);
      localStorage.setItem('oxylife-user', JSON.stringify({ 
        username: googleUser, 
        password: '',
        provider: 'google' 
      }));
      toast.success('Successfully signed in with Google!');
      onLoginSuccess(googleUser);
      setIsLoading(false);
    }, 1000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // First, always check demo credentials
      if (username === 'BCS_AI_2B' && password === '24100300') {
        toast.success('Welcome to OxyLife!');
        onLoginSuccess(username);
        setIsLoading(false);
        return;
      }

      // Then check stored user credentials
      const storedUser = localStorage.getItem('oxylife-user');
      
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          if (user.username === username && user.password === password) {
            toast.success('Welcome back to OxyLife!');
            onLoginSuccess(username);
          } else {
            toast.error('Invalid username or password');
          }
        } catch (e) {
          toast.error('An error occurred. Please try again.');
        }
      } else {
        toast.error('Invalid username or password');
      }
      
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated Background Elements - Futuristic Nature Theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Organic Floating Shapes */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-40 right-20 w-56 h-56 bg-gradient-to-br from-teal-500/8 to-cyan-500/8 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute bottom-32 left-1/4 w-48 h-48 bg-gradient-to-br from-cyan-500/10 to-emerald-500/8 rounded-full blur-3xl animate-pulse-slow delay-500" />
        <div className="absolute bottom-20 right-1/3 w-36 h-36 bg-gradient-to-br from-green-500/8 to-teal-500/10 rounded-full blur-3xl animate-pulse-slow delay-700" />
        
        {/* Tech Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'linear-gradient(rgba(16, 185, 129, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16, 185, 129, 0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }} />
        
        {/* Decorative Icons - Nature + Tech */}
        <Leaf className="absolute top-32 right-16 w-9 h-9 text-emerald-400/20 animate-float" />
        <Droplet className="absolute bottom-40 left-20 w-7 h-7 text-teal-400/15 animate-float-delayed" />
        <Wind className="absolute top-1/2 left-12 w-11 h-11 text-cyan-400/15 animate-float-slow" />
        <Sparkles className="absolute bottom-1/3 right-24 w-8 h-8 text-emerald-400/15 animate-float" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo Section - Futuristic Design */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center justify-center mb-6 relative">
              {/* Multi-layer Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-teal-500/20 rounded-full blur-3xl scale-150" />
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-400/15 to-cyan-500/15 rounded-full blur-2xl scale-125 animate-pulse-slow" />
              
              {/* Logo Container with Futuristic Border */}
              <div className="relative">
                {/* Outer Ring */}
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full opacity-20 blur-sm" />
                
                {/* Main Logo */}
                <div className="relative bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-7 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-white/20">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent rounded-3xl" />
                  <OxyLifeLogo size={72} />
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="relative inline-block">
                <h1 className="text-5xl tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  OxyLife
                </h1>
                {/* Subtle Underline Accent */}
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400/50 to-transparent" />
              </div>
              <p className="text-slate-700 flex items-center justify-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span className="text-[rgb(144,161,185)]">Smart Air Quality Intelligence</span>
              </p>
            </div>
          </div>

          {/* Login Card - Modern Glass Morphism */}
          <Card className="shadow-2xl border border-slate-700/60 bg-slate-800/80 backdrop-blur-xl overflow-hidden animate-slide-up">
            {/* Futuristic Top Accent */}
            <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
            
            <CardHeader className="space-y-2 pb-6 pt-8 bg-gradient-to-b from-slate-900/50 to-transparent">
              <CardTitle className="text-3xl text-center bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
                Welcome Back
              </CardTitle>
              <CardDescription className="text-center text-slate-400">
                Continue monitoring your air quality
              </CardDescription>
            </CardHeader>
            
            <CardContent className="pb-8 px-6">
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-slate-300">Username</Label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="h-12 pl-12 pr-4 bg-slate-900/50 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:ring-teal-400/20 transition-all shadow-sm"
                      autoComplete="username"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-400/0 via-teal-400/10 to-emerald-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity rounded-lg blur-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-300">Password</Label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 pl-12 pr-12 bg-slate-900/50 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:ring-teal-400/20 transition-all shadow-sm"
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-400 transition-colors z-10"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-400/0 via-teal-400/10 to-emerald-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity rounded-lg blur-sm" />
                  </div>
                </div>

                <div className="text-right pt-1">
                  <button 
                    type="button"
                    className="text-sm text-teal-400 hover:text-teal-300 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:via-teal-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 border-0"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Signing in...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-800 px-2 text-slate-400">Or continue with</span>
                </div>
              </div>

              {/* Google Sign In */}
              <Button
                type="button"
                variant="outline"
                className="w-full h-12 bg-slate-900/50 border-slate-600 text-slate-100 hover:bg-slate-900/70 hover:border-slate-500 transition-all shadow-sm"
                onClick={handleGoogleLogin}
                disabled={isLoading}
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </Button>

              <div className="mt-6 text-center">
                <p className="text-sm text-slate-400">
                  New to OxyLife?{' '}
                  <button
                    onClick={onNavigateToSignup}
                    className="text-teal-400 hover:text-teal-300 transition-colors font-medium"
                  >
                    Create an account
                  </button>
                </p>
              </div>

              {/* Demo Credentials - Dark Theme Design */}
              <div className="mt-6 p-5 bg-gradient-to-br from-slate-900/80 to-slate-950/80 rounded-xl border border-slate-700/60 shadow-sm backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-glow" />
                  <p className="text-xs text-slate-300 uppercase tracking-wide">GUEST ACCESS</p>
                </div>
                <div className="text-sm text-slate-300 space-y-2 font-mono">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Username:</span>
                    <span className="text-emerald-400">BCS_AI_2B</span>
                  </div>
                  <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Password:</span>
                    <span className="text-emerald-400">24100300</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-10px) translateX(10px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 8px rgba(16, 185, 129, 0.4); }
          50% { box-shadow: 0 0 16px rgba(16, 185, 129, 0.8); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-delayed {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-fade-in-delayed {
          animation: fade-in-delayed 1s ease-out 0.3s both;
        }
        .animate-slide-up {
          animation: slide-up 0.7s ease-out 0.2s both;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }
        .delay-700 {
          animation-delay: 0.7s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
}