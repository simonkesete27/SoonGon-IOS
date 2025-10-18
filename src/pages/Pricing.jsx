
import React, { useState, useEffect } from 'react';
import { User } from '@/api/entities';
import { createPageUrl } from '@/utils';
import { useNavigate } from 'react-router-dom';
import PlanSelector from '../components/subscription/PlanSelector';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { loadUserSafely } from '../components/utils/userCache';

export default function Pricing() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await loadUserSafely(User);
      setUser(currentUser);
    } catch (e) {
      console.error("Failed to load user:", e);
    }
  };

  const handleSelectPlan = async (plan) => {
    if (!user) {
      // If not logged in, redirect to login first
      await User.loginWithRedirect(window.location.origin + createPageUrl('Pricing'));
      return;
    }

    // Update user's subscription plan
    await User.updateMyUserData({ subscription_plan: plan });
    
    // Redirect to dashboard
    navigate(createPageUrl('Dashboard'));
  };

  // The component now renders its content immediately, without any loading screens.
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {user && (
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => navigate(createPageUrl('Dashboard'))}
              className="text-purple-600 hover:bg-purple-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        )}

        <PlanSelector onSelectPlan={handleSelectPlan} />
      </div>
    </div>
  );
}
