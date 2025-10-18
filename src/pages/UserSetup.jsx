
import React, { useState, useCallback, useEffect } from 'react';
import { User } from '@/api/entities';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Sparkles, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import AvatarBuilder from '../components/user/AvatarBuilder';

export default function UserSetup() {
  const [step, setStep] = useState(1);
  const [displayName, setDisplayName] = useState('');
  const [avatar, setAvatar] = useState(null); // This state is not directly used in the new submission logic as avatarData is passed directly to handleAvatarSave, but kept for consistency.
  const [user, setUser] = useState(null); // State to store the current authenticated user's data
  const [isSubmitting, setIsSubmitting] = useState(false); // State to track submission status
  const [language, setLanguage] = useState('en'); // Default language, no UI for selecting this is provided in the current file
  const [currency, setCurrency] = useState('USD'); // Default currency, no UI for selecting this is provided in the current file

  const navigate = useNavigate();

  const checkAuth = useCallback(async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser); // Store the current user data
      if (currentUser.has_completed_setup) {
        // User already completed setup, go to dashboard
        navigate(createPageUrl('Dashboard'));
      }
    } catch (e) {
      console.error("Authentication failed:", e);
      // Only redirect if definitely not authenticated
      if (e.message && (e.message.includes('not authenticated') || e.message.includes('Unauthorized'))) {
        navigate(createPageUrl('Welcome'));
      }
    }
  }, [navigate]);

  useEffect(() => {
    // Verify user is logged in
    checkAuth();
  }, [checkAuth]);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (displayName.trim()) {
      setStep(2);
    }
  };

  const handleAvatarSave = async (avatarData) => {
    if (!displayName.trim()) {
      alert("Please enter a display name first."); // Added an alert for display name not being set
      return;
    }

    setIsSubmitting(true);

    try {
      // Update user data with setup completion
      await User.updateMyUserData({
        display_name: displayName,
        avatar_customization: avatarData, // Use the avatarData received from AvatarBuilder
        has_completed_setup: true,
        preferred_language: language, // Using default for now, could be selected in a future step
        preferred_currency: currency // Using default for now, could be selected in a future step
      });

      // Send welcome email
      if (user) { // Ensure user data is available from checkAuth
        try {
          const { sendWelcomeEmail } = await import('@/api/functions');
          await sendWelcomeEmail({
            userName: displayName || user.full_name, // Prioritize display name, fallback to full name
            userEmail: user.email
          });
        } catch (emailError) {
          console.error("Failed to send welcome email:", emailError);
          // Don't block the user flow if email sending fails, just log the error
        }
      } else {
        console.warn("User data not available, skipping welcome email.");
      }

      // Redirect to permissions setup instead of dashboard
      navigate(createPageUrl("PermissionsSetup"));

    } catch (error) {
      console.error('Failed to complete setup:', error);
      alert('Failed to complete setup. Please try again.');
      setIsSubmitting(false); // Reset submitting state on error
    }
  };

  // No loading checks - render content directly
  return (
    <div className="min-h-screen bg-white p-4 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-16 h-16 text-purple-500" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-3">
            Welcome to SoonGon! 🎉
          </h1>
          <p className="text-lg text-gray-600">Let's personalize your experience</p>
        </motion.div>

        {step === 1 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="border-4 border-purple-200 bg-white/80 backdrop-blur-sm shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-t-2xl">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <UserIcon className="w-7 h-7 text-purple-600" />
                  What should we call you?
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleNameSubmit} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="displayName" className="text-lg font-semibold text-gray-700">
                      Display Name
                    </Label>
                    <Input
                      id="displayName"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Enter your name..."
                      className="text-lg p-6 rounded-xl border-2 border-purple-200 focus:border-purple-500"
                      autoFocus
                      required
                    />
                    <p className="text-sm text-gray-500">
                      This is how you'll appear throughout the app
                    </p>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg py-6 rounded-xl shadow-xl"
                  >
                    Continue to Avatar
                    <Sparkles className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="border-4 border-purple-200 bg-white/80 backdrop-blur-sm shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-t-2xl">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Sparkles className="w-7 h-7 text-purple-600" />
                  Create Your Avatar
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <AvatarBuilder
                  onSave={handleAvatarSave}
                  onCancel={() => setStep(1)}
                  isSaving={isSubmitting} // Pass submission state to AvatarBuilder to disable its save button
                />
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {[1, 2].map(s => (
            <div
              key={s}
              className={`h-2 rounded-full transition-all duration-300 ${
                s === step ? 'w-8 bg-gradient-to-r from-purple-500 to-pink-500' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
