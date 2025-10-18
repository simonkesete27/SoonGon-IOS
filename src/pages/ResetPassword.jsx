import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock, AlertCircle, CheckCircle, Sparkles, Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [refreshToken, setRefreshToken] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    console.log('=== RESET PASSWORD PAGE LOADED ===');
    console.log('Current URL:', window.location.href);
    console.log('Hash:', window.location.hash);
    console.log('Search:', window.location.search);
    
    // Get tokens from URL hash (Supabase sends them as #access_token=...&refresh_token=...)
    const hash = window.location.hash;
    const params = new URLSearchParams(hash.substring(1));
    
    const access = params.get('access_token');
    const refresh = params.get('refresh_token');
    const type = params.get('type');
    
    console.log('Access token present:', access ? 'Yes (length: ' + access.length + ')' : 'No');
    console.log('Refresh token present:', refresh ? 'Yes (length: ' + refresh.length + ')' : 'No');
    console.log('Type:', type);
    
    if (access && type === 'recovery') {
      setAccessToken(access);
      if (refresh) setRefreshToken(refresh);
      console.log('✅ Valid reset tokens found');
    } else {
      console.log('❌ No valid reset tokens found');
      setError('Invalid or expired reset link. Please request a new password reset from the sign-in page.');
    }
  }, []);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    console.log('=== RESET PASSWORD FORM SUBMITTED ===');
    
    setError('');
    setSuccess('');

    if (!newPassword || !confirmPassword) {
      setError('Please enter and confirm your new password');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please try again.');
      return;
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    if (!accessToken) {
      setError('Invalid or expired reset link. Please request a new password reset from the sign-in page.');
      return;
    }

    setIsLoading(true);
    console.log('🔄 Attempting to reset password...');

    try {
      // Get Supabase URL from environment or use default
      const supabaseUrl = 'https://wtfxzxfrhonvlxekajyf.supabase.co';
      const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind0Znh6eGZyaG9udmx4ZWthanl[...TRUNCATED FOR SECURITY...]';
      
      console.log('📤 Calling Supabase API to update password...');

      // Make direct API call to Supabase to update password
      const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseAnonKey,
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          password: newPassword
        })
      });

      const data = await response.json();
      console.log('📊 Supabase response status:', response.status);
      console.log('📊 Supabase response data:', data);

      if (!response.ok) {
        console.error('❌ Password reset failed:', data);
        
        let errorMessage = 'Failed to reset password. ';
        
        if (data.error_description) {
          if (data.error_description.includes('expired')) {
            errorMessage += 'Your reset link has expired. Please request a new one.';
          } else if (data.error_description.includes('invalid')) {
            errorMessage += 'Your reset link is invalid. Please request a new one.';
          } else {
            errorMessage += data.error_description;
          }
        } else {
          errorMessage += 'Please try again or request a new reset link.';
        }
        
        setError(errorMessage);
        setIsLoading(false);
        return;
      }

      console.log('✅ Password reset successful');
      console.log('=== RESET PASSWORD COMPLETED ===');
      
      setSuccess('✅ Password reset successful! You can now sign in with your new password. Redirecting...');
      
      setTimeout(() => {
        navigate(createPageUrl('Auth'));
      }, 2000);

    } catch (err) {
      console.error('❌ Password reset error:', err);
      console.error('Error stack:', err.stack);
      setError('Failed to reset password due to a network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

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
              <Lock className="w-12 h-12 text-green-600 mx-auto" />
            </motion.div>
            <CardTitle className="text-2xl font-black">Reset Your Password</CardTitle>
            <CardDescription>Enter your new password below</CardDescription>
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
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">{success}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <Label htmlFor="new-password">New Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    id="new-password"
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-10 pr-10"
                    required
                    minLength={8}
                    disabled={isLoading || !accessToken}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">At least 8 characters</p>
              </div>

              <div>
                <Label htmlFor="confirm-password">Confirm New Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="pl-10 pr-10"
                    required
                    disabled={isLoading || !accessToken}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading || !accessToken}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                    Resetting Password...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Reset Password
                  </>
                )}
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(createPageUrl('Auth'))}
                className="w-full"
                disabled={isLoading}
              >
                Back to Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}