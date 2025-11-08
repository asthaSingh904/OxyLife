import { useState } from 'react';
import { OxyLifeLogo } from './OxyLifeLogo';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Eye, EyeOff, Check, Leaf, Sparkles, Wind, Heart, Droplet, Shield, User, Lock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SignupProps {
  onSignupSuccess: (username: string) => void;
  onNavigateToLogin: () => void;
}

export function Signup({ onSignupSuccess, onNavigateToLogin }: SignupProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Password strength indicators
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const isPasswordValid = hasMinLength && hasNumber;
  const passwordsMatch = password === confirmPassword && confirmPassword.length > 0;
  const isUsernameValid = username.length >= 3;

  const handleGoogleSignup = () => {
    // Simulate Google OAuth signup
    setIsLoading(true);
    setTimeout(() => {
      const googleUser = 'google_' + Math.random().toString(36).substring(7);
      localStorage.setItem('oxylife-user', JSON.stringify({ 
        username: googleUser, 
        password: '',
        provider: 'google' 
      }));
      toast.success('Successfully signed up with Google!');
      onSignupSuccess(googleUser);
      setIsLoading(false);
    }, 1000);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isPasswordValid) {
      toast.error('Password must be at least 8 characters and contain a number');
      return;
    }

    if (!passwordsMatch) {
      toast.error('Passwords do not match');
      return;
    }

    if (!isUsernameValid) {
      toast.error('Username must be at least 3 characters');
      return;
    }

    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // Check if user already exists
      const existingUser = localStorage.getItem('oxylife-user');
      
      if (existingUser) {
        try {
          const user = JSON.parse(existingUser);
          if (user.username === username) {
            toast.error('Username already exists');
            setIsLoading(false);
            return;
          }
        } catch (e) {
          // Continue with signup if parsing fails
        }
      }

      // Save new user
      localStorage.setItem('oxylife-user', JSON.stringify({ username, password }));
      toast.success('Account created successfully! Welcome to OxyLife!');
      onSignupSuccess(username);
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

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-md">
          {/* Logo Section - Futuristic Design */}
          <div className="text-center mb-6 animate-fade-in">
            <div className="inline-flex items-center justify-center mb-4 relative">
              {/* Multi-layer Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-teal-500/20 rounded-full blur-3xl scale-150" />
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-400/15 to-cyan-500/15 rounded-full blur-2xl scale-125 animate-pulse-slow" />
              
              {/* Logo Container with Futuristic Border */}
              <div className="relative">
                {/* Outer Ring */}
                <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-full opacity-20 blur-sm" />
                
                {/* Main Logo */}
                <div className="relative bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 p-6 rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-300 border border-white/20">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent rounded-3xl" />
                  <OxyLifeLogo size={64} />
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="relative inline-block">
                <h1 className="text-4xl tracking-tight bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  OxyLife
                </h1>
                {/* Subtle Underline Accent */}
                <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-400/50 to-transparent" />
              </div>
              <p className="text-slate-300 flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-400" />
                <span>Join the Clean Air Revolution</span>
              </p>
            </div>
          </div>

          {/* Signup Card - Modern Glass Morphism */}
          <Card className="shadow-2xl border border-slate-700/60 bg-slate-800/80 backdrop-blur-xl overflow-hidden animate-slide-up">
            {/* Futuristic Top Accent */}
            <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500" />
            
            <CardHeader className="space-y-1 pb-4 pt-6 bg-gradient-to-b from-slate-900/50 to-transparent">
              <CardTitle className="text-2xl text-center bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
                Create Your Account
              </CardTitle>
              <CardDescription className="text-center text-slate-400">
                Start tracking your air quality today
              </CardDescription>
            </CardHeader>
            
            <CardContent className="pb-6 px-6">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-slate-300">Username</Label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Choose a unique username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="h-11 pl-12 pr-4 bg-slate-900/50 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:ring-teal-400/20 transition-all shadow-sm"
                      autoComplete="username"
                      minLength={3}
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-400/0 via-teal-400/10 to-emerald-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity rounded-lg blur-sm" />
                  </div>
                  {username.length > 0 && username.length < 3 && (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <span className="w-1 h-1 bg-red-400 rounded-full" />
                      Username must be at least 3 characters
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-slate-300">Password</Label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-11 pl-12 pr-12 bg-slate-900/50 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:ring-teal-400/20 transition-all shadow-sm"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-400 transition-colors z-10"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-400/0 via-teal-400/10 to-emerald-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity rounded-lg blur-sm" />
                  </div>

                  {/* Password strength indicators */}
                  {password.length > 0 && (
                    <div className="space-y-1.5 mt-2 p-3 bg-gradient-to-br from-slate-900/70 to-slate-950/70 rounded-lg border border-slate-700/50 backdrop-blur-sm">
                      <div className="flex items-center gap-2 text-xs">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-all ${hasMinLength ? 'bg-gradient-to-br from-emerald-500 to-teal-500 scale-100' : 'bg-slate-700 scale-90'}`}>
                          {hasMinLength && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className={`transition-colors ${hasMinLength ? 'text-slate-200' : 'text-slate-500'}`}>
                          At least 8 characters
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-all ${hasNumber ? 'bg-gradient-to-br from-emerald-500 to-teal-500 scale-100' : 'bg-slate-700 scale-90'}`}>
                          {hasNumber && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className={`transition-colors ${hasNumber ? 'text-slate-200' : 'text-slate-500'}`}>
                          Contains a number
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-slate-300">Confirm Password</Label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="h-11 pl-12 pr-12 bg-slate-900/50 border-slate-600 text-slate-100 placeholder:text-slate-500 focus:border-teal-400 focus:ring-teal-400/20 transition-all shadow-sm"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-teal-400 transition-colors z-10"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-400/0 via-teal-400/10 to-emerald-400/0 opacity-0 group-focus-within:opacity-100 transition-opacity rounded-lg blur-sm" />
                  </div>
                  {confirmPassword.length > 0 && !passwordsMatch && (
                    <p className="text-xs text-red-400 flex items-center gap-1">
                      <span className="w-1 h-1 bg-red-400 rounded-full" />
                      Passwords do not match
                    </p>
                  )}
                  {passwordsMatch && (
                    <p className="text-xs text-teal-400 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Passwords match perfectly
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:via-teal-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 mt-4 border-0"
                  disabled={isLoading || !isPasswordValid || !passwordsMatch || !isUsernameValid}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Creating account...
                    </div>
                  ) : (
                    'Create Account'
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-800 px-2 text-slate-400">Or continue with</span>
                </div>
              </div>

              {/* Google Sign Up */}
              <Button
                type="button"
                variant="outline"
                className="w-full h-11 bg-slate-900/50 border-slate-600 text-slate-100 hover:bg-slate-900/70 hover:border-slate-500 transition-all shadow-sm"
                onClick={handleGoogleSignup}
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

              <div className="mt-5 text-center">
                <p className="text-sm text-slate-400">
                  Already have an account?{' '}
                  <button
                    onClick={onNavigateToLogin}
                    className="text-teal-400 hover:text-teal-300 transition-colors font-medium"
                  >
                    Sign in
                  </button>
                </p>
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