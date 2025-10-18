import React, { useState, useEffect } from 'react';
import { User } from '@/api/entities';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Sparkles, Mail, Lock, User as UserIcon, AlertCircle, Chrome, Apple as AppleIcon, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';

export default function Auth() {
  const [activeTab, setActiveTab] = useState('signin');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');
  
  const [resetEmail, setResetEmail] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    checkExistingAuth();
    loadAppleSignInScript();
  }, []);

  const loadAppleSignInScript = () => {
    if (document.getElementById('apple-signin-script')) return;
    
    const script = document.createElement('script');
    script.id = 'apple-signin-script';
    script.src = 'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js';
    script.async = true;
    document.head.appendChild(script);

    script.onload = () => {
      if (window.AppleID) {
        window.AppleID.auth.init({
          clientId: 'com.WqWXbdpbZSFB.SoonGon',
          scope: 'name email',
          redirectURI: window.location.origin + createPageUrl('Auth'),
          usePopup: true
        });
      }
    };
  };

  const checkExistingAuth = async () => {
    try {
      const currentUser = await User.me();
      if (currentUser) {
        navigate(createPageUrl('Dashboard'));
      }
    } catch (e) {
      // User not logged in
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!signInEmail.trim() || !signInPassword.trim()) {
      setError('Please enter both email and password');
      return;
    }
    
    setIsLoading(true);

    try {
      const response = await base44.functions.invoke('signInWithEmail', {
        email: signInEmail.trim(),
        password: signInPassword
      });

      console.log('Sign in response:', response.data);

      if (response.data.success) {
        setSuccess('✅ Signed in successfully! Redirecting...');
        
        // Store the session tokens
        if (response.data.access_token) {
          localStorage.setItem('supabase_access_token', response.data.access_token);
        }
        if (response.data.refresh_token) {
          localStorage.setItem('supabase_refresh_token', response.data.refresh_token);
        }
        
        // Small delay to show success message
        setTimeout(() => {
          window.location.href = createPageUrl('Dashboard');
        }, 500);
      } else {
        setError(response.data.error || 'Invalid email or password. Please try again.');
      }
    } catch (err) {
      console.error('Sign in error:', err);
      setError('Sign in failed. Please check your email and password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!signUpName.trim()) {
      setError('Please enter your full name');
      return;
    }

    if (!signUpEmail.trim()) {
      setError('Please enter your email');
      return;
    }

    if (signUpPassword !== signUpConfirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (signUpPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setIsLoading(true);

    try {
      const response = await base44.functions.invoke('signUpWithEmail', {
        email: signUpEmail.trim(),
        password: signUpPassword,
        full_name: signUpName.trim()
      });

      console.log('Sign up response:', response.data);

      if (response.data.success) {
        setSuccess('✅ Account created! Redirecting...');
        
        // Store the session tokens
        if (response.data.access_token) {
          localStorage.setItem('supabase_access_token', response.data.access_token);
        }
        if (response.data.refresh_token) {
          localStorage.setItem('supabase_refresh_token', response.data.refresh_token);
        }
        
        // Small delay to show success message
        setTimeout(() => {
          window.location.href = createPageUrl('UserSetup');
        }, 500);
      } else {
        setError(response.data.error || 'Sign up failed. This email may already be in use.');
      }
    } catch (err) {
      console.error('Sign up error:', err);
      setError('Sign up failed. Please try again or use a different email.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (!resetEmail.trim()) {
      setError('Please enter your email address');
      setIsLoading(false);
      return;
    }

    try {
      const response = await base44.functions.invoke('sendPasswordReset', { 
        email: resetEmail 
      });

      if (response.data.success) {
        setSuccess('✅ Password reset email sent! Check your inbox for a link to reset your password. It may take a few minutes to arrive.');
        setTimeout(() => {
          setShowForgotPassword(false);
          setSuccess('');
          setResetEmail('');
        }, 5000);
      } else {
        setError(response.data.error || 'Failed to send reset email. Please make sure the email is registered.');
      }
    } catch (err) {
      console.error('Password reset error:', err);
      setError('Failed to send reset email. Please make sure you entered a valid registered email address.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      // Use Base44's built-in Google OAuth
      await User.login();
    } catch (error) {
      console.error('Google sign in error:', error);
      setError('Google sign in cancelled or failed. Please try again.');
      setIsLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    try {
      setIsLoading(true);
      setError('');

      if (!window.AppleID) {
        setError('Apple Sign In not loaded. Please refresh and try again.');
        setIsLoading(false);
        return;
      }

      console.log('Starting Apple Sign In...');
      const response = await window.AppleID.auth.signIn();
      console.log('Apple response received:', response);
      
      const result = await base44.functions.invoke('appleSignIn', {
        identityToken: response.authorization.id_token,
        user: response.user
      });

      console.log('Apple Sign In backend response:', result.data);

      if (result.data.success) {
        setSuccess('✅ Signed in with Apple! Redirecting...');
        
        setTimeout(() => {
          if (result.data.is_new_user) {
            window.location.href = createPageUrl('UserSetup');
          } else {
            window.location.href = createPageUrl('Dashboard');
          }
        }, 500);
      } else {
        setError(result.data.error || 'Apple Sign In failed');
      }
    } catch (error) {
      console.error('Apple Sign In error:', error);
      if (error.error === 'popup_closed_by_user') {
        setError('');
      } else {
        setError('Apple Sign In failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <Card className="border-2 border-green-200 shadow-2xl">
            <CardHeader className="text-center bg-gradient-to-r from-green-100 to-emerald-100 rounded-t-xl">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-2"
              >
                <Mail className="w-12 h-12 text-green-600 mx-auto" />
              </motion.div>
              <CardTitle className="text-2xl font-black">Reset Password</CardTitle>
              <CardDescription>Enter your email to receive a reset link</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              {error && (
                <Alert className="mb-4 bg-red-50 border-red-300">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="mb-4 bg-green-50 border-green-300">
                  <Mail className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">{success}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <Label htmlFor="reset-email">Email Address</Label>
                  <Input
                    id="reset-email"
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="mt-1"
                    disabled={isLoading}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 mr-2" />
                      Send Reset Link
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setError('');
                    setSuccess('');
                    setResetEmail('');
                  }}
                  className="w-full"
                  disabled={isLoading}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Sign In
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-6">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-16 h-16 text-green-600" />
          </motion.div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Welcome to SoonGon
          </h1>
          <p className="text-gray-600 font-semibold">Your smart pantry companion</p>
        </div>

        <Card className="border-2 border-green-200 shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-t-xl">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white">
                <TabsTrigger value="signin" className="font-bold">Sign In</TabsTrigger>
                <TabsTrigger value="signup" className="font-bold">Sign Up</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>

          <CardContent className="p-6">
            {error && (
              <Alert className="mb-4 bg-red-50 border-red-300">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="mb-4 bg-green-50 border-green-300">
                <AlertCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            <Tabs value={activeTab} className="w-full">
              <TabsContent value="signin">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div>
                    <Label htmlFor="signin-email">Email Address</Label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="signin-email"
                        type="email"
                        value={signInEmail}
                        onChange={(e) => setSignInEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="pl-10"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="signin-password">Password</Label>
                    <div className="relative mt-1">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="signin-password"
                        type="password"
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        placeholder="••••••••"
                        className="pl-10"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPassword(true);
                      setError('');
                      setSuccess('');
                    }}
                    className="text-sm text-green-600 hover:text-green-700 font-semibold hover:underline"
                    disabled={isLoading}
                  >
                    Forgot password?
                  </button>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                        Signing in...
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div>
                    <Label htmlFor="signup-name">Full Name</Label>
                    <div className="relative mt-1">
                      <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="signup-name"
                        type="text"
                        value={signUpName}
                        onChange={(e) => setSignUpName(e.target.value)}
                        placeholder="John Doe"
                        className="pl-10"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="signup-email">Email Address</Label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="signup-email"
                        type="email"
                        value={signUpEmail}
                        onChange={(e) => setSignUpEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="pl-10"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="signup-password">Password</Label>
                    <div className="relative mt-1">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="signup-password"
                        type="password"
                        value={signUpPassword}
                        onChange={(e) => setSignUpPassword(e.target.value)}
                        placeholder="••••••••"
                        className="pl-10"
                        required
                        minLength={8}
                        disabled={isLoading}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">At least 8 characters</p>
                  </div>

                  <div>
                    <Label htmlFor="signup-confirm">Confirm Password</Label>
                    <div className="relative mt-1">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        id="signup-confirm"
                        type="password"
                        value={signUpConfirmPassword}
                        onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="pl-10"
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create Account
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-semibold">Or continue with</span>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                variant="outline"
                className="w-full border-2 border-gray-300 hover:border-green-400 hover:bg-green-50 font-bold py-3"
              >
                <Chrome className="w-5 h-5 mr-2 text-red-500" />
                Continue with Google
              </Button>

              <Button
                type="button"
                onClick={handleAppleSignIn}
                disabled={isLoading}
                variant="outline"
                className="w-full border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 font-bold py-3"
              >
                <AppleIcon className="w-5 h-5 mr-2" />
                Continue with Apple
              </Button>
            </div>

            <p className="text-xs text-center text-gray-500 mt-6">
              By continuing, you agree to our{' '}
              <a href={createPageUrl('TermsOfService')} className="text-green-600 font-semibold hover:underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href={createPageUrl('PrivacyPolicy')} className="text-green-600 font-semibold hover:underline">
                Privacy Policy
              </a>
            </p>
          </CardContent>
        </Card>

        <div className="text-center mt-4">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('Dashboard'))}
            className="text-gray-600 hover:text-gray-900"
            disabled={isLoading}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue as guest
          </Button>
        </div>
      </motion.div>
    </div>
  );
}