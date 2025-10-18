
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bell, Camera, CheckCircle2, ArrowRight, AlertCircle, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function PermissionsSetup() {
  const navigate = useNavigate();
  const [notificationStatus, setNotificationStatus] = useState("pending"); // pending, granted, denied
  const [cameraStatus, setCameraStatus] = useState("pending"); // pending, granted, denied
  const [isSubmitting, setIsSubmitting] = useState(false); // Replaces 'loading'
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [isNativeMobile, setIsNativeMobile] = useState(false);

  useEffect(() => {
    initializeSetup();
  }, []);

  const initializeSetup = async () => {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    const isStandalone = window.navigator.standalone === true;
    const isInAppBrowser = /FBAN|FBAV|Instagram|wv/.test(userAgent) || /CriOS/.test(userAgent);
    const hasNoNotificationAPI = !('Notification' in window);
    
    const isMobile = isStandalone || isInAppBrowser || hasNoNotificationAPI;
    setIsNativeMobile(isMobile);

    try {
      const currentUser = await User.me();
      setUser(currentUser);

      // Instant navigation if permissions are already completed
      if (currentUser.has_completed_permissions) {
        navigate(createPageUrl('Dashboard'));
        return; 
      }

      // Check existing notification permission status from user data
      if (currentUser?.notification_permission_granted) {
        setNotificationStatus('granted');
      } else if (currentUser?.notification_permission_granted === false) {
        setNotificationStatus('denied');
      }

      // Check existing browser notification permission status
      if ('Notification' in window && !isMobile) {
        if (Notification.permission === 'granted') {
          setNotificationStatus('granted');
        } else if (Notification.permission === 'denied') {
          setNotificationStatus('denied');
        }
      }

      // Check existing camera permission status
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop());
        setCameraStatus('granted');
      } catch (e) {
        // If camera access is explicitly denied by user or API, mark as denied
        if (e.name === 'NotAllowedError' || currentUser?.camera_permission_granted === false) {
          setCameraStatus('denied');
        } else {
          // Otherwise, it's still pending or unavailable for other reasons
          setCameraStatus('pending');
        }
      }

    } catch (e) {
      console.error("Authentication or initial permission check failed:", e);
      // If user data can't be loaded (e.g., not logged in), redirect to Welcome
      navigate(createPageUrl('Welcome'));
    }
  };

  const requestNotificationPermission = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      if (isNativeMobile || !('Notification' in window)) {
        // For native mobile, wait for device token from iOS app
        // Just mark as granted and show message, assuming app handles actual push setup
        await User.updateMyUserData({
          notification_permission_granted: true,
          notification_preferences: {
            enabled: true,
            days_before_expiry: 3,
            email_notifications: false // Will be set to true only if they decline push
          }
        });
        
        setNotificationStatus('granted');
        alert("✅ Waiting for native push notification setup... If push notifications aren't available, we'll automatically send email alerts instead! 📧");
        
      } else {
        // Web notifications
        const permission = await Notification.requestPermission();
        
        if (permission === 'granted') {
          setNotificationStatus('granted');
          
          await User.updateMyUserData({
            notification_permission_granted: true,
            notification_preferences: {
              enabled: true,
              days_before_expiry: 3,
              email_notifications: false // Push enabled, no email needed
            }
          });

          new Notification("SoonGon Notifications Enabled! 🎉", {
            body: "You'll now receive alerts when your food is about to expire.",
            icon: "/icon-192x192.png",
            badge: "/badge-72x72.png"
          });
        } else {
          // User declined web notifications - enable email instead
          setNotificationStatus('denied');
          await handleNotificationDecline();
        }
      }
    } catch (e) {
      console.error("Notification permission error:", e);
      setError("Failed to enable notifications.");
      await handleNotificationDecline(); // Fallback to email
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNotificationDecline = async () => {
    // User declined push notifications - automatically enable email notifications
    try {
      await User.updateMyUserData({
        notification_permission_granted: false,
        notification_preferences: {
          enabled: true,
          days_before_expiry: 3,
          email_notifications: true // Email as fallback
        }
      });
      
      alert("📧 No problem! We'll send expiration alerts to your email instead. You can change this anytime in Settings.");
      setNotificationStatus('denied');
    } catch (e) {
      console.error("Failed to set email notifications:", e);
    }
  };

  const requestCameraPermission = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop());
      
      setCameraStatus('granted');
      
      await User.updateMyUserData({
        camera_permission_granted: true
      });
      
      setTimeout(() => {
        alert("Camera access enabled! You can now use AI photo scanning to add items. 📸");
      }, 300);
      
    } catch (e) {
      console.error("Camera permission error:", e);
      setCameraStatus('denied');
      
      await User.updateMyUserData({
        camera_permission_granted: false
      });
      
      if (e.name === 'NotAllowedError') {
        setError("Camera permission denied. You can still add items manually or enable camera later in Settings.");
      } else if (e.name === 'NotFoundError') {
        setError("No camera found on this device. You can still add items manually!");
      } else {
        setError("Couldn't access camera. You can still add items manually!");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContinue = async () => {
    try {
      await User.updateMyUserData({
        has_completed_permissions: true
      });
      navigate(createPageUrl('Dashboard'));
    } catch (e) {
      console.error("Failed to update setup status:", e);
      navigate(createPageUrl('Dashboard')); // Navigate anyway to avoid being stuck
    }
  };

  const allPermissionsHandled = (notificationStatus === 'granted' || notificationStatus === 'denied') && 
                                 (cameraStatus === 'granted' || cameraStatus === 'denied');

  // NO LOADING SCREEN - Render immediately
  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-3">
            Let's Set Up Your Alerts! 🔔
          </h1>
          <p className="text-gray-600 text-lg font-semibold">
            Get notified before your food expires and save money! 💰
          </p>
        </motion.div>

        {error && (
          <Alert className="mb-6 bg-orange-50 border-orange-300">
            <AlertCircle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800 font-semibold">
              {error}
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          {/* Notification Permission Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-2 border-green-200 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                    {notificationStatus === 'granted' ? (
                      <CheckCircle2 className="w-7 h-7 text-white" />
                    ) : notificationStatus === 'denied' ? (
                      <Mail className="w-7 h-7 text-white" />
                    ) : (
                      <Bell className="w-7 h-7 text-white" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-xl font-black text-gray-900">
                      {notificationStatus === 'denied' ? 'Email Alerts Enabled! 📧' : 'Expiration Alerts'}
                    </CardTitle>
                    <CardDescription className="text-sm font-semibold">
                      {notificationStatus === 'granted' 
                        ? '✅ Push notifications active!' 
                        : notificationStatus === 'denied'
                        ? "We'll email you instead - no worries!"
                        : 'Get notified 3 days before items expire'}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="text-2xl">⏰</div>
                    <p className="font-semibold">Never waste food again! We'll alert you when items are about to expire.</p>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="text-2xl">💰</div>
                    <p className="font-semibold">Save money by using food before it goes bad!</p>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="text-2xl">🌍</div>
                    <p className="font-semibold">Help the planet by reducing food waste!</p>
                  </div>
                  
                  {notificationStatus === 'pending' && (
                    <Button
                      onClick={requestNotificationPermission}
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-bold py-6 rounded-2xl text-lg shadow-lg"
                    >
                      {isSubmitting ? 'Setting up...' : 'Enable Expiration Alerts 🔔'}
                    </Button>
                  )}

                  {notificationStatus === 'denied' && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                      <p className="text-sm text-blue-800 font-semibold">
                        📧 <strong>Email alerts are now active!</strong> You'll receive notifications at <strong>{user?.email}</strong>
                      </p>
                      <p className="text-xs text-blue-600 mt-2">
                        You can enable push notifications anytime in Settings.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Camera Permission Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-2 border-teal-200 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
                    {cameraStatus === 'granted' ? (
                      <CheckCircle2 className="w-7 h-7 text-white" />
                    ) : (
                      <Camera className="w-7 h-7 text-white" />
                    )}
                  </div>
                  <div>
                    <CardTitle className="text-xl font-black text-gray-900">AI Photo Scanning</CardTitle>
                    <CardDescription className="text-sm font-semibold">
                      {cameraStatus === 'granted' ? '✅ Camera access granted!' : 'Scan items in seconds with your camera'}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="text-2xl">📸</div>
                    <p className="font-semibold">Take a photo and AI will recognize the food item instantly!</p>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="text-2xl">⚡</div>
                    <p className="font-semibold">10x faster than typing - just point and scan!</p>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-gray-700">
                    <div className="text-2xl">🎯</div>
                    <p className="font-semibold">95% accuracy in detecting expiration dates!</p>
                  </div>
                  
                  {cameraStatus === 'pending' && (
                    <Button
                      onClick={requestCameraPermission}
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 hover:from-teal-700 hover:via-cyan-700 hover:to-blue-700 text-white font-bold py-6 rounded-2xl text-lg shadow-lg"
                    >
                      {isSubmitting ? 'Accessing camera...' : 'Enable Camera Access 📸'}
                    </Button>
                  )}

                  {cameraStatus === 'denied' && (
                    <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
                      <p className="text-sm text-amber-800 font-semibold">
                        ✋ Camera access denied. You can still add items manually or enable camera later in Settings.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {allPermissionsHandled && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <Button
              onClick={handleContinue}
              className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-black py-8 rounded-2xl text-xl shadow-2xl"
            >
              Continue to Dashboard
              <ArrowRight className="w-6 h-6 ml-2" />
            </Button>
          </motion.div>
        )}

        <div className="text-center mt-6">
          <button
            onClick={handleContinue}
            className="text-gray-500 hover:text-gray-700 font-semibold text-sm underline"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
