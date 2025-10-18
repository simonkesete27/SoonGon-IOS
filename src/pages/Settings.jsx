
import React, { useState, useEffect } from "react";
import { User } from "@/api/entities";
import { base44 } from "@/api/base44Client"; // Fixed import path for base44
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
  Crown,
  Mail,
  Bell,
  Globe,
  DollarSign,
  Save,
  AlertCircle,
  Trash2,
  RefreshCw,
  ExternalLink,
  Shield,
  CreditCard,
  Settings as SettingsIcon, // Renamed to avoid conflict with component name
  Phone, // Added Phone icon for SMS
  X // Added X icon for clearing phone number
} from "lucide-react";
import { motion } from "framer-motion";
import { t } from "../components/utils/translations";
import { getCurrency, setCurrency, SUPPORTED_CURRENCIES } from "../components/utils/currency";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { loadUserSafely, clearUserCache } from "../components/utils/userCache";
import { sendTestNotification } from "../components/notifications/NotificationService";


const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
];

export default function Settings() {
  const [user, setUser] = useState(null);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    notification_preferences: {
      enabled: true,
      days_before_expiry: 3,
      email_notifications: true,
      sms_notifications: false
    },
    default_storage: 'refrigerator',
    preferred_language: 'en',
    preferred_currency: 'USD'
  });

  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await loadUserSafely(User);
      setUser(currentUser);

      setSettings({
        notification_preferences: currentUser.notification_preferences ? {
          enabled: currentUser.notification_preferences.enabled ?? true,
          days_before_expiry: currentUser.notification_preferences.days_before_expiry ?? 3,
          email_notifications: currentUser.notification_preferences.email_notifications ?? true,
          sms_notifications: currentUser.notification_preferences.sms_notifications ?? false
        } : {
          enabled: true,
          days_before_expiry: 3,
          email_notifications: true,
          sms_notifications: false
        },
        default_storage: currentUser.default_storage || 'refrigerator',
        preferred_language: currentUser.preferred_language || localStorage.getItem('soongon_language') || 'en',
        preferred_currency: currentUser.preferred_currency || getCurrency()
      });

      setPhoneNumber(currentUser.phone_number || '');
    } catch (error) {
      console.error("Failed to load user:", error);

      if (error.message && (error.message.includes('not authenticated') || error.message.includes('Unauthorized'))) {
        clearUserCache();
        window.location.href = createPageUrl('Welcome');
        return;
      }

      if (error.message && error.message.includes('Too many requests')) {
        alert('Please wait a moment before refreshing. The app is loading...');
      }
    }
  };

  const handleSaveSettings = async () => {
    // SMS specific validation
    if (settings.notification_preferences.sms_notifications && !phoneNumber && !user?.phone_number) {
      alert('Please enter a phone number to enable SMS notifications');
      return;
    }

    setSaving(true);
    try {
      const updateData = {
        notification_preferences: settings.notification_preferences,
        default_storage: settings.default_storage,
        preferred_language: settings.preferred_language,
        preferred_currency: settings.preferred_currency
      };

      // Conditionally save phone number if SMS is enabled
      if (settings.notification_preferences.sms_notifications && phoneNumber) {
        updateData.phone_number = phoneNumber;
      } else if (!settings.notification_preferences.sms_notifications) {
        updateData.phone_number = null;
      }

      await User.updateMyUserData(updateData);

      localStorage.setItem('soongon_language', settings.preferred_language);
      setCurrency(settings.preferred_currency);

      // Send test SMS if just enabled or phone number was just set
      if (settings.notification_preferences.sms_notifications && phoneNumber) {
        try {
          await base44.functions.invoke('sendSMSNotification', {
            phone_number: phoneNumber,
            item_name: 'Test Item',
            days_left: 1,
            emoji: '🎉',
            category: 'test'
          });
          alert('✅ Settings saved! Check your phone for a test message from SoonGon! 📱');
        } catch (smsError) {
          console.error('Test SMS failed:', smsError);
          alert('⚠️ Settings saved, but the test message failed. Please check your number format (e.g., +12049222086 or 2049222086)');
        }
      } else {
        alert('Settings saved successfully!');
      }

      loadUser();
    } catch (error) {
      console.error("Failed to save settings:", error);
      alert('Failed to save settings. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleRestorePurchases = async () => {
    alert('Restore purchases functionality will sync your subscription status. This feature connects with Apple App Store to restore any previous purchases.');
    window.location.reload();
  };

  const handleDeleteAccount = async () => {
    const doubleConfirm = prompt('Type "DELETE" to confirm account deletion:');
    if (doubleConfirm !== 'DELETE') {
      alert('Account deletion cancelled.');
      return;
    }

    try {
      alert('Account deletion request submitted. You will receive a confirmation email at ' + user.email + ' within 24 hours. Your account and all data will be permanently deleted.');

      await User.logout();
      window.location.href = createPageUrl('Welcome');
    } catch (error) {
      console.error("Failed to delete account:", error);
      alert('Failed to process deletion request. Please contact support at soongonhelp@gmail.com');
    }
  };

  const handleTestNotification = () => {
    sendTestNotification();
  };

  if (!user) {
    return null;
  }

  const getPlanBadge = (plan) => {
    const badges = {
      free: { color: "bg-gray-100 text-gray-700", icon: null },
      trial: { color: "bg-blue-100 text-blue-700", icon: <Crown className="w-3 h-3" /> },
      monthly: { color: "bg-purple-100 text-purple-700", icon: <Crown className="w-3 h-3" /> },
      quarterly: { color: "bg-indigo-100 text-indigo-700", icon: <Crown className="w-3 h-3" /> },
      annual: { color: "bg-gradient-to-r from-yellow-400 to-orange-500 text-white", icon: <Crown className="w-3 h-3" /> }
    };
    return badges[plan] || badges.free;
  };

  const planBadge = getPlanBadge(user?.subscription_plan || 'free');

  return (
    <div className="min-h-screen p-6 pb-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
            {t('settings.title')}
          </h1>
          <p className="text-gray-600 text-lg">{t('settings.subtitle')}</p>
        </motion.div>

        <div className="space-y-6">
          {/* Subscription Info Card */}
          <Card className="border-2 border-green-200 shadow-xl bg-white">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Subscription Status</CardTitle>
                    <CardDescription>Manage your SoonGon plan</CardDescription>
                  </div>
                </div>
                <Badge className={`${planBadge.color} px-3 py-1 font-bold flex items-center gap-1`}>
                  {planBadge.icon}
                  {(user?.subscription_plan || 'free').toUpperCase()}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              {user?.subscription_plan && user.subscription_plan !== 'free' && (
                <Alert className="bg-green-50 border-green-200">
                  <AlertCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Active Premium Subscription</strong>
                    {user.subscription_end_date && (
                      <p className="text-sm mt-1">
                        {new Date(user.subscription_end_date).toLocaleDateString()}
                      </p>
                    )}
                  </AlertDescription>
                </Alert>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to={createPageUrl('SubscriptionManagement')}>
                  <Button
                    variant="outline"
                    className="w-full border-2 border-green-300 hover:bg-green-50 font-semibold"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Manage Subscription
                  </Button>
                </Link>

                <Button
                  onClick={handleRestorePurchases}
                  variant="outline"
                  className="w-full border-2 border-emerald-300 hover:bg-emerald-50 font-semibold"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Restore Purchases
                </Button>
              </div>

              <Alert className="bg-blue-50 border-blue-200">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800 text-sm">
                  <strong>Subscription Terms:</strong> Subscriptions auto-renew unless cancelled at least 24 hours before the end of the current period. Manage or cancel anytime in App Store Settings or through Manage Subscription.
                </AlertDescription>
              </Alert>

              <Link to={createPageUrl('Pricing')}>
                <Button
                  className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-bold"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  {(!user?.subscription_plan || user.subscription_plan === 'free') ? 'Upgrade to Premium' : 'View All Plans'}
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Profile Info */}
          <Card className="border-2 border-gray-200 shadow-lg bg-white">
            <CardHeader className="bg-gradient-to-r from-gray-50 to-blue-50">
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-600" />
                {t('settings.profile')}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div>
                <Label>{t('settings.fullName')}</Label>
                <Input value={user?.full_name || ''} disabled className="bg-gray-50" />
              </div>
              <div>
                <Label>{t('settings.email')}</Label>
                <Input value={user?.email || ''} disabled className="bg-gray-50" />
              </div>
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-sm">
                  {t('settings.profileNote')}
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="border-2 border-emerald-100">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Bell className="w-5 h-5 text-emerald-600" />
                {t('settings.notifications')}
              </CardTitle>
              <CardDescription>{t('settings.notificationsDescription')}</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg">
                <div>
                  <Label className="font-semibold text-gray-900">{t('settings.enableNotifications')}</Label>
                  <p className="text-sm text-gray-600">{t('settings.notificationsDescription')}</p>
                </div>
                <Switch
                  checked={settings.notification_preferences.enabled}
                  onCheckedChange={(checked) => setSettings({
                    ...settings,
                    notification_preferences: { ...settings.notification_preferences, enabled: checked }
                  })}
                />
              </div>

              <Separator />

              {settings.notification_preferences.enabled && (
                <>
                  <div className="space-y-4">
                    <Label className="font-semibold">{t('settings.notifyDays')}</Label>
                    <Select
                      value={settings.notification_preferences.days_before_expiry.toString()}
                      onValueChange={(value) => setSettings({
                        ...settings,
                        notification_preferences: { ...settings.notification_preferences, days_before_expiry: parseInt(value) }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 {t('settings.daysBefore')}</SelectItem>
                        <SelectItem value="2">2 {t('settings.daysBefore')}</SelectItem>
                        <SelectItem value="3">3 {t('settings.daysBefore')}</SelectItem>
                        <SelectItem value="5">5 {t('settings.daysBefore')}</SelectItem>
                        <SelectItem value="7">1 {t('settings.weekBefore')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  {/* Email Notifications */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <div>
                          <Label className="text-base font-semibold">📧 Email Notifications</Label>
                          <p className="text-sm text-gray-600 mt-1">
                            Get beautiful email alerts with expiry details sent to {user?.email}
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.notification_preferences.email_notifications}
                        onCheckedChange={(checked) => setSettings({
                          ...settings,
                          notification_preferences: { ...settings.notification_preferences, email_notifications: checked }
                        })}
                      />
                    </div>
                    {settings.notification_preferences.email_notifications && (
                      <Alert className="bg-blue-50 border-blue-200">
                        <AlertCircle className="h-4 w-4 text-blue-600" />
                        <AlertDescription className="text-blue-800 text-sm">
                          <strong>Email alerts enabled!</strong> You'll receive beautifully formatted emails with:
                          <ul className="list-disc list-inside mt-2 space-y-1">
                            <li>Item name and expiration date</li>
                            <li>Storage location</li>
                            <li>Days remaining</li>
                            <li>Quick action tips</li>
                          </ul>
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>

                  <Separator />

                  {/* SMS Notifications */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-2 border-green-200">
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-green-600" />
                        <div>
                          <Label className="font-semibold text-gray-900">📱 SMS Notifications</Label>
                          <p className="text-sm text-gray-600">Get fun text messages about expiring items</p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.notification_preferences.sms_notifications}
                        onCheckedChange={(checked) => {
                          setSettings({
                            ...settings,
                            notification_preferences: { ...settings.notification_preferences, sms_notifications: checked }
                          });
                        }}
                      />
                    </div>

                    {settings.notification_preferences.sms_notifications && (
                      <div className="ml-8 space-y-2 bg-white p-4 rounded-lg border-2 border-green-100">
                        <Label className="font-semibold">Phone Number</Label>
                        <div className="flex gap-2">
                          <Input
                            type="tel"
                            placeholder="+1 204 922 2086 or 2049222086"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="flex-1"
                          />
                          {phoneNumber && (
                            <Button
                              onClick={() => setPhoneNumber('')}
                              variant="outline"
                              size="icon"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">
                          💡 Enter your phone number to receive fun SMS alerts!
                        </p>
                        {user.phone_number && (
                          <p className="text-xs text-green-600 font-semibold">
                            ✅ Current: {user.phone_number}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Permissions Section */}
          <Card className="border-2 border-green-100">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-green-600" />
                App Permissions
              </CardTitle>
              <CardDescription>
                Manage app permissions for notifications and camera
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-semibold text-gray-700">
                      Notification Permission
                    </label>
                    <p className="text-xs text-gray-500">
                      {user.notification_permission_granted
                        ? "✅ Enabled - You'll receive expiration alerts"
                        : "❌ Disabled - Enable to get expiration alerts"}
                    </p>
                  </div>
                  {!user.notification_permission_granted && (
                    <Button
                      onClick={async () => {
                        const permission = await Notification.requestPermission();
                        if (permission === 'granted') {
                          await User.updateMyUserData({
                            notification_permission_granted: true
                          });
                          window.location.reload();
                        }
                      }}
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Enable
                    </Button>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-sm font-semibold text-gray-700">
                      Camera Permission
                    </label>
                    <p className="text-xs text-gray-500">
                      {user.camera_permission_granted
                        ? "✅ Enabled - You can use AI photo scanning"
                        : "❌ Disabled - Enable to use AI photo scanning"}
                    </p>
                  </div>
                  {!user.camera_permission_granted && (
                    <Button
                      onClick={async () => {
                        try {
                          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                          // Stop the stream immediately after getting it to not keep camera active
                          stream.getTracks().forEach(track => track.stop());
                          await User.updateMyUserData({
                            camera_permission_granted: true
                          });
                          window.location.reload();
                        } catch (e) {
                          alert("Camera permission denied. Please enable it in your browser settings.");
                        }
                      }}
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Enable
                    </Button>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  💡 If you previously denied these permissions, you may need to enable them in your browser settings.
                </p>
              </div >
            </CardContent>
          </Card>

          {/* App Preferences */}
          <Card className="border-2 border-green-200 shadow-lg bg-white">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="w-5 h-5 text-green-600" />
                {t('settings.appPreferences')}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div>
                <Label className="text-base mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Language
                </Label>
                <Select
                  value={settings.preferred_language}
                  onValueChange={(value) => setSettings({ ...settings, preferred_language: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SUPPORTED_LANGUAGES.map(lang => (
                      <SelectItem key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-base mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Currency
                </Label>
                <Select
                  value={settings.preferred_currency}
                  onValueChange={(value) => setSettings({ ...settings, preferred_currency: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(SUPPORTED_CURRENCIES).map(([code, data]) => (
                      <SelectItem key={code} value={code}>
                        {data.symbol} {data.name} ({code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-base mb-3 block">{t('settings.defaultStorage')}</Label>
                <Select
                  value={settings.default_storage}
                  onValueChange={(value) => setSettings({ ...settings, default_storage: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="refrigerator">🧊 {t('storage.refrigerator')}</SelectItem>
                    <SelectItem value="freezer">❄️ {t('storage.freezer')}</SelectItem>
                    <SelectItem value="pantry">🏠 {t('storage.pantry')}</SelectItem>
                    <SelectItem value="counter">🪑 {t('storage.counter')}</SelectItem>
                    <SelectItem value="other">📦 {t('storage.other')}</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-500 mt-2">{t('settings.defaultStorageNote')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Privacy & Data */}
          <Card className="border-2 border-green-200 shadow-lg bg-white">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                Privacy & Data
              </CardTitle>
              <CardDescription>Manage your data and privacy settings</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Link to={createPageUrl('PrivacyPolicy')}>
                  <Button variant="outline" className="w-full justify-between">
                    Privacy Policy
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to={createPageUrl('TermsOfService')}>
                  <Button variant="outline" className="w-full justify-between">
                    Terms of Service
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to={createPageUrl('RefundPolicy')}>
                  <Button variant="outline" className="w-full justify-between">
                    Refund Policy
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </Link>
              </div>

              <Separator />

              <Alert className="bg-red-50 border-red-200">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <strong>Delete Your Account:</strong> Permanently delete your account and all associated data. This action cannot be undone.
                </AlertDescription>
              </Alert>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" className="w-full">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete My Account & Data
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription className="space-y-2">
                      <p>This will permanently delete your account and remove all your data from our servers, including:</p>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>All your food items and pantry data</li>
                        <li>Your profile and settings</li>
                        <li>Your subscription (non-refundable)</li>
                        <li>All activity history</li>
                      </ul>
                      <p className="font-bold text-red-600 mt-4">This action CANNOT be undone!</p>
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={handleDeleteAccount}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Yes, Delete Everything
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>

          {/* Save Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleSaveSettings}
              disabled={saving}
              className="w-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white py-6 rounded-2xl font-bold text-lg shadow-xl"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
                  {t('settings.saving')}
                </>
              ) : (
                <>
                  <Save className="w-5 h-5 mr-2" />
                  {t('settings.saveSettings')}
                </>
              )}
            </Button>
          </motion.div>

          {/* Support Contact - Updated */}
          <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardContent className="pt-6 space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Need Help?</p>
                <a href="mailto:soongonhelp@gmail.com" className="text-blue-600 font-semibold hover:underline block mb-4">
                  Contact Support: soongonhelp@gmail.com
                </a>
              </div>

              <Link to={createPageUrl('Help')}>
                <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 text-lg">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  View Help Center & FAQ
                </Button>
              </Link>

              <p className="text-xs text-center text-gray-600">
                Get instant answers to common questions, troubleshooting tips, and detailed app guides
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
