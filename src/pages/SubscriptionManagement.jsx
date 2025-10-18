
import React, { useState, useEffect } from "react";
import { User } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
import { Crown, Calendar, CreditCard, AlertCircle, ExternalLink, ArrowLeft, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { formatPrice } from "../components/utils/currency";
import { loadUserSafely } from "../components/utils/userCache";
import { cancelSubscription } from "@/api/functions";

const PLAN_PRICES = {
  monthly: { amount: 4.99, period: 'month' },
  quarterly: { amount: 11.99, period: '3 months' },
  annual: { amount: 39.99, period: 'year' }
};

const CANCELLATION_REASONS = [
  { value: 'too_expensive', label: '💰 Too expensive' },
  { value: 'not_using', label: '📱 Not using the app enough' },
  { value: 'missing_features', label: '🔧 Missing features I need' },
  { value: 'technical_issues', label: '🐛 Technical issues' },
  { value: 'found_alternative', label: '🔄 Found a better alternative' },
  { value: 'temporary_break', label: '⏸️ Taking a temporary break' },
  { value: 'other', label: '📝 Other reason' }
];

export default function SubscriptionManagement() {
  const [user, setUser] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelFeedback, setCancelFeedback] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await loadUserSafely(User);
      setUser(currentUser);
    } catch (error) {
      console.error("Failed to load user:", error);
    }
  };

  const handleCancelSubscription = async () => {
    if (!cancelReason) {
      alert('Please select a reason for cancellation');
      return;
    }

    setCancelling(true);
    try {
      await cancelSubscription({
        userId: user.id,
        userEmail: user.email,
        userName: user.full_name,
        subscriptionPlan: user.subscription_plan,
        cancelReason: cancelReason,
        feedback: cancelFeedback,
        paymentMethod: user.stripe_customer_id ? 'stripe' : 'apple'
      });

      // Update user locally
      await User.updateMyUserData({
        subscription_plan: 'free',
        subscription_end_date: null,
        subscription_cancelled: true,
        cancellation_date: new Date().toISOString()
      });

      alert('✅ Subscription cancelled successfully. You will receive a confirmation email shortly.');
      navigate(createPageUrl('Dashboard'));
    } catch (error) {
      console.error('Failed to cancel subscription:', error);
      alert('Failed to cancel subscription. Please contact support at soongonhelp@gmail.com');
    } finally {
      setCancelling(false);
      setShowCancelDialog(false);
    }
  };

  // NO LOADING SCREEN - Render immediately
  if (!user) {
    return null;
  }

  const plan = user?.subscription_plan || 'free';
  const isFreePlan = plan === 'free';
  const isPaidPlan = ['monthly', 'quarterly', 'annual'].includes(plan);
  const isApplePayment = !user?.stripe_customer_id && isPaidPlan;
  const planInfo = PLAN_PRICES[plan];

  const getPlanBadge = () => {
    const badges = {
      free: { color: "bg-gray-100 text-gray-700", text: "FREE" },
      trial: { color: "bg-blue-100 text-blue-700", text: "TRIAL" },
      monthly: { color: "bg-purple-100 text-purple-700", text: "MONTHLY" },
      quarterly: { color: "bg-indigo-100 text-indigo-700", text: "3-MONTH" },
      annual: { color: "bg-gradient-to-r from-yellow-400 to-orange-500 text-white", text: "ANNUAL" }
    };
    return badges[plan] || badges.free;
  };

  const badge = getPlanBadge();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl('Settings'))}
            className="text-green-600 hover:bg-green-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Settings
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Manage Subscription
          </h1>
          <p className="text-gray-600 text-lg">View and manage your SoonGon subscription</p>
        </motion.div>

        {/* Current Subscription Card */}
        <Card className="border-2 border-green-200 shadow-xl bg-white mb-6">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl">Current Plan</CardTitle>
                  <CardDescription>Your subscription details</CardDescription>
                </div>
              </div>
              <Badge className={`${badge.color} px-4 py-2 font-bold text-lg`}>
                {badge.text}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {isFreePlan ? (
              <Alert className="bg-blue-50 border-blue-200">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800">
                  <strong>You're on the Free plan.</strong> Upgrade to Premium to unlock unlimited items, AI scanning, and more!
                </AlertDescription>
              </Alert>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <CreditCard className="w-5 h-5" />
                      <span className="font-semibold">Plan Price</span>
                    </div>
                    <p className="text-2xl font-bold text-green-600">
                      {planInfo ? formatPrice(planInfo.amount) : 'N/A'}
                      <span className="text-sm text-gray-500 ml-2">/{planInfo?.period}</span>
                    </p>
                  </div>

                  {user?.subscription_end_date && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-5 h-5" />
                        <span className="font-semibold">
                          {plan === 'trial' ? 'Trial Ends' : 'Renews On'}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-800">
                        {new Date(user.subscription_end_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  )}
                </div>

                {user?.subscription_start_date && (
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-sm text-gray-600">
                      <strong>Subscribed since:</strong> {new Date(user.subscription_start_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                )}

                {isApplePayment && (
                  <Alert className="bg-blue-50 border-blue-200">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <strong>Apple App Store Subscription</strong>
                      <p className="mt-2">
                        Your subscription is managed through the Apple App Store. To cancel or modify your subscription, please use your iPhone settings.
                      </p>
                    </AlertDescription>
                  </Alert>
                )}
              </>
            )}

            {!isFreePlan && (
              <div className="pt-4 border-t border-gray-200">
                {isApplePayment ? (
                  <Button
                    onClick={() => window.open('https://support.apple.com/en-us/HT202039', '_blank')}
                    variant="outline"
                    className="w-full border-2 border-blue-300 hover:bg-blue-50 font-semibold"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Manage in Apple Settings
                  </Button>
                ) : (
                  <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full border-2 border-red-300 hover:bg-red-50 text-red-600 font-semibold"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Cancel Subscription
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-2xl">We're sorry to see you go 😢</AlertDialogTitle>
                        <AlertDialogDescription className="text-base">
                          Before you cancel, we'd love to understand why so we can improve SoonGon.
                        </AlertDialogDescription>
                      </AlertDialogHeader>

                      <div className="space-y-6 py-4">
                        <div>
                          <Label className="text-base font-semibold mb-3 block">
                            What's your main reason for cancelling?
                          </Label>
                          <RadioGroup value={cancelReason} onValueChange={setCancelReason}>
                            {CANCELLATION_REASONS.map((reason) => (
                              <div key={reason.value} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                                <RadioGroupItem value={reason.value} id={reason.value} />
                                <Label htmlFor={reason.value} className="cursor-pointer flex-1 font-normal">
                                  {reason.label}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </div>

                        <div>
                          <Label htmlFor="feedback" className="text-base font-semibold mb-3 block">
                            Additional feedback (optional)
                          </Label>
                          <Textarea
                            id="feedback"
                            placeholder="Tell us more about your experience... What could we improve?"
                            value={cancelFeedback}
                            onChange={(e) => setCancelFeedback(e.target.value)}
                            className="h-32"
                          />
                        </div>

                        <Alert className="bg-yellow-50 border-yellow-200">
                          <AlertCircle className="h-4 w-4 text-yellow-600" />
                          <AlertDescription className="text-yellow-800">
                            <strong>Important:</strong> After cancellation, you'll lose access to:
                            <ul className="list-disc list-inside mt-2 space-y-1">
                              <li>Unlimited food item tracking</li>
                              <li>AI photo scanning & voice input</li>
                              <li>Smart recipe suggestions</li>
                              <li>Advanced features</li>
                            </ul>
                            <p className="mt-2 font-semibold">Your account will revert to the Free plan (max 10 items).</p>
                          </AlertDescription>
                        </Alert>
                      </div>

                      <AlertDialogFooter>
                        <AlertDialogCancel disabled={cancelling}>Keep My Subscription</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleCancelSubscription}
                          disabled={cancelling || !cancelReason}
                          className="bg-red-600 hover:bg-red-700"
                        >
                          {cancelling ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                              Cancelling...
                            </>
                          ) : (
                            'Yes, Cancel Subscription'
                          )}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Help Card */}
        <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <p className="text-lg font-semibold text-gray-800">Need help with your subscription?</p>
              <p className="text-gray-600">Our support team is here to assist you!</p>
              <a
                href="mailto:soongonhelp@gmail.com"
                className="inline-block text-blue-600 hover:text-blue-700 font-semibold hover:underline"
              >
                📧 soongonhelp@gmail.com
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
