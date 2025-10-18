
import React, { useState, useEffect, useCallback } from "react";
import { User } from "@/api/entities";
import { createPageUrl } from "@/utils";
import { useNavigate } from "react-router-dom";
import { Camera, PenTool, Scan, AlertCircle, Crown } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import EnhancedPhotoCapture from "../components/additem/EnhancedPhotoCapture";
import ManualForm from "../components/additem/ManualForm";
import { t } from "../components/utils/translations";
import { FoodItem } from "@/api/entities";
import { getPlanLimits, canAddMoreItems, hasFeatureAccess } from "../components/utils/planLimits";
import { loadUserSafely, clearUserCache } from "../components/utils/userCache";

const OWNER_EMAIL = 'simonkesete27@gmail.com';

export default function AddItem() {
  const [method, setMethod] = useState(null);
  const [user, setUser] = useState(null);
  const [itemCount, setItemCount] = useState(0);
  const navigate = useNavigate();

  const checkAuth = useCallback(async () => {
    try {
      const currentUser = await loadUserSafely(User);
      setUser(currentUser);

      if (!currentUser.has_completed_setup) {
        navigate(createPageUrl('UserSetup'));
        return;
      }

      // Load item count
      const items = await FoodItem.filter({ created_by: currentUser.email });
      const activeItems = items.filter(item => !item.is_consumed);
      setItemCount(activeItems.length);

    } catch (e) {
      console.error("Authentication check failed:", e);

      // Redirect unauthenticated users to Welcome page
      if (e.message && (e.message.includes('not authenticated') || e.message.includes('Unauthorized'))) {
        clearUserCache();
        navigate(createPageUrl('Welcome'));
        return;
      }

      // Handle rate limit errors
      if (e.message && e.message.includes('Too many requests')) {
        setTimeout(() => {
          window.location.reload();
        }, 3000);
        return;
      }
    }
  }, [navigate]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // NO LOADING SCREEN - Render immediately
  if (!user) {
    return null;
  }

  const plan = user.subscription_plan || 'free';
  const planLimits = getPlanLimits(plan);
  const canAdd = canAddMoreItems(itemCount, plan, user.email);
  const hasAIAccess = hasFeatureAccess('allowAIScanning', plan, user.email);

  const handleMethodChange = (selectedMethod) => {
    // Check if user has access to AI scanning
    if (selectedMethod === 'photo' && user) {
      const currentPlan = user.subscription_plan || 'free';
      const hasAiAccessForUser = hasFeatureAccess('allowAIScanning', currentPlan, user.email);

      if (!hasAiAccessForUser) {
        // Redirect to pricing page
        navigate(createPageUrl('Pricing'));
        return;
      }
    }

    setMethod(selectedMethod);
  };

  if (!canAdd) {
    return (
      <div className="min-h-screen p-6 pb-20 md:pb-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <Alert className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-300 mb-8">
            <AlertCircle className="h-5 w-5 text-orange-600" />
            <AlertDescription className="text-orange-900 text-lg font-bold">
              You've reached your limit of {planLimits.maxItems} items on the Free plan.
            </AlertDescription>
          </Alert>

          <Card className="bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 border-2 border-purple-300">
            <CardHeader className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Upgrade to Continue
              </CardTitle>
              <CardDescription className="text-lg text-gray-700 mt-2">
                Get unlimited items, AI scanning, and more!
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <button
                onClick={() => navigate(createPageUrl('Dashboard'))} // Assuming Dashboard or Pricing page for upgrade
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              >
                View Plans & Upgrade
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // If method is photo and AI access is not available, the handleMethodChange would have redirected.
  // So, if we reach here with method "photo", it means user HAS AI access.
  if (method === "photo") {
    return <EnhancedPhotoCapture onBack={() => setMethod(null)} />;
  }

  if (method === "manual") {
    return <ManualForm onBack={() => setMethod(null)} />;
  }

  // Method selection screen
  // This section replaces the old `methods.map` loop.
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-6 pb-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
            {t('addItem.title')}
          </h1>
          <p className="text-lg md:text-2xl text-gray-700 font-semibold">
            {t('addItem.subtitle')}
          </p>
          {!hasAIAccess && (
            <p className="text-sm text-gray-600 mt-2 font-semibold">
              ✨ Upgrade to unlock AI scanning features
            </p>
          )}
        </motion.div>

        {!method && ( // Only show method selection cards if no method is selected
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* AI Photo Scan Card */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                className="cursor-pointer border-2 border-green-300 hover:border-green-500 transition-all hover:shadow-2xl bg-gradient-to-br from-green-50 to-emerald-50 h-full"
                onClick={() => handleMethodChange('photo')}
              >
                <CardHeader className="text-center pb-4">
                  <motion.div
                    animate={{
                      rotate: [0, -10, 10, -10, 0],
                      scale: [1, 1.1, 1.1, 1.1, 1]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-6xl mb-4"
                  >
                    📸
                  </motion.div>
                  <CardTitle className="text-2xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    {t('addItem.photoScan')}
                  </CardTitle>
                  {user && !hasAIAccess && (
                    <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white mt-2">
                      <Crown className="w-3 h-3 mr-1" />
                      Premium
                    </Badge>
                  )}
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600 font-medium">
                    {user && !hasAIAccess
                      ? '🔒 Upgrade to unlock AI scanning'
                      : t('addItem.aiRecognition')}
                  </p>
                  <p className="text-sm text-gray-500">
                    {user && !hasAIAccess
                      ? 'Tap to view premium plans and unlock this feature'
                      : t('addItem.aiDescription')}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Manual Entry Card */}
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                className="cursor-pointer border-2 border-blue-300 hover:border-blue-500 transition-all hover:shadow-2xl bg-gradient-to-br from-blue-50 to-indigo-50 h-full"
                onClick={() => handleMethodChange('manual')}
              >
                <CardHeader className="text-center pb-4">
                  <motion.div
                    animate={{
                      y: [0, -10, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-6xl mb-4"
                  >
                    ✋
                  </motion.div>
                  <CardTitle className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    {t('addItem.manual')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <p className="text-gray-600 font-medium">{t('addItem.manualTitle')}</p>
                  <p className="text-sm text-gray-500">
                    {t('addItem.manualDescription')}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
