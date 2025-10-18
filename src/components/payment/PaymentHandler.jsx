import React from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CreditCard, Apple, Smartphone, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { SendEmail } from '@/api/integrations';
import { User } from '@/api/entities';

export default function PaymentHandler({ plan, onSuccess }) {
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [error, setError] = React.useState(null);

  // ⚠️ IMPORTANT: Replace these test links with your actual Stripe Payment Links
  // To get your payment links:
  // 1. Log into dashboard.stripe.com
  // 2. Go to Payments → Payment Links
  // 3. Create a link for each plan with the exact pricing below
  // 4. Copy each link URL and paste it here
  
  const STRIPE_LINKS = {
    free: null, // Free plan doesn't need payment
    trial: 'https://buy.stripe.com/YOUR_7_DAY_TRIAL_LINK_HERE', // 7-day free trial then $9.99/month
    monthly: 'https://buy.stripe.com/YOUR_MONTHLY_LINK_HERE', // $9.99/month recurring
    quarterly: 'https://buy.stripe.com/YOUR_QUARTERLY_LINK_HERE', // $30 one-time for 3 months
    annual: 'https://buy.stripe.com/YOUR_ANNUAL_LINK_HERE' // $110 one-time for 1 year
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      const user = await User.me();
      
      // If free plan, just activate it immediately
      if (plan.id === 'free') {
        await User.updateMyUserData({
          subscription_plan: 'free',
          subscription_start_date: new Date().toISOString().split('T')[0],
          subscription_end_date: '2099-12-31' // Free forever
        });
        
        // Send notification email to admin
        await SendEmail({
          to: 'simonkesete27@gmail.com',
          subject: '🎉 New SoonGon Free Plan Signup',
          body: `
            New user signed up for Free Plan:
            
            User: ${user.full_name}
            Email: ${user.email}
            Plan: Free Forever
            Date: ${new Date().toLocaleString()}
            
            ---
            SoonGon Food Management App
          `
        });
        
        onSuccess();
        return;
      }

      // For paid plans, redirect to Stripe Checkout
      const stripeLink = STRIPE_LINKS[plan.id];
      
      // Check if Stripe link is configured
      if (!stripeLink || stripeLink.includes('YOUR_') || stripeLink.includes('test_')) {
        setError('⚠️ Payment system is being configured. Please contact simonkesete27@gmail.com to complete your purchase.');
        
        // Send notification to admin that user tried to purchase
        await SendEmail({
          to: 'simonkesete27@gmail.com',
          subject: '🚨 URGENT: User Tried to Purchase - Stripe Not Configured',
          body: `
            A user attempted to purchase but Stripe payment links are not configured!
            
            User: ${user.full_name}
            Email: ${user.email}
            Plan: ${plan.name}
            Price: $${plan.price}/${plan.period}
            Date: ${new Date().toLocaleString()}
            
            ⚠️ ACTION REQUIRED:
            1. Log into dashboard.stripe.com
            2. Create payment links for each plan
            3. Update PaymentHandler.jsx with the links
            
            User is waiting to purchase!
          `
        });
        
        setIsProcessing(false);
        return;
      }

      // Send notification that payment is being initiated
      await SendEmail({
        to: 'simonkesete27@gmail.com',
        subject: '💰 New Payment Initiated - SoonGon',
        body: `
          User is being redirected to Stripe checkout:
          
          User: ${user.full_name}
          Email: ${user.email}
          Plan: ${plan.name}
          Price: $${plan.price}/${plan.period}
          Date: ${new Date().toLocaleString()}
          
          Awaiting payment completion...
          
          ---
          SoonGon Food Management App
        `
      });

      // Build success and cancel URLs
      const baseUrl = window.location.origin;
      const successUrl = `${baseUrl}/payment-success?plan=${plan.id}&email=${encodeURIComponent(user.email)}&user_id=${user.id}`;
      const cancelUrl = `${baseUrl}/payment-cancel?plan=${plan.id}`;
      
      // Redirect to Stripe Checkout with parameters
      const checkoutUrl = new URL(stripeLink);
      checkoutUrl.searchParams.append('prefilled_email', user.email);
      checkoutUrl.searchParams.append('client_reference_id', user.id);
      
      // Redirect user to Stripe
      window.location.href = checkoutUrl.toString();
      
    } catch (err) {
      console.error('Payment error:', err);
      setError('Something went wrong. Please try again or contact simonkesete27@gmail.com');
      setIsProcessing(false);
    }
  };

  // Detect if running as iOS/Android app
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isAndroid = /Android/i.test(navigator.userAgent);
  const isNativeApp = (isIOS || isAndroid) && (window.webkit?.messageHandlers || window.Android);

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive" className="border-red-300 bg-red-50">
          <AlertDescription className="text-red-700">{error}</AlertDescription>
        </Alert>
      )}

      {/* Native App Payment Options (for future) */}
      {isNativeApp && plan.id !== 'free' && (
        <div className="space-y-3">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full bg-black text-white hover:bg-gray-800 py-6 rounded-2xl font-bold text-lg shadow-lg"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  {isIOS ? (
                    <><Apple className="w-5 h-5 mr-2" /> Pay with Apple Pay</>
                  ) : (
                    <><Smartphone className="w-5 h-5 mr-2" /> Pay with Google Pay</>
                  )}
                </>
              )}
            </Button>
          </motion.div>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-gray-500">or pay with card</span>
            </div>
          </div>
        </div>
      )}

      {/* Stripe Checkout Button */}
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`w-full py-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl ${
            plan.popular || plan.bestValue
              ? `bg-gradient-to-r ${plan.gradient} text-white`
              : plan.id === 'free'
              ? 'bg-gradient-to-r from-gray-600 to-gray-700 text-white'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
          }`}
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              {plan.id === 'free' ? 'Activating Free Plan...' : 'Redirecting to Checkout...'}
            </>
          ) : (
            <>
              {plan.id === 'free' ? (
                <>
                  <CreditCard className="w-5 h-5 mr-2" />
                  Start Free Forever
                </>
              ) : (
                <>
                  <CreditCard className="w-5 h-5 mr-2" />
                  {plan.cta || `Subscribe to ${plan.name}`}
                  <ExternalLink className="w-4 h-4 ml-2" />
                </>
              )}
            </>
          )}
        </Button>
      </motion.div>

      {/* Payment Info */}
      <div className="text-center space-y-2 pt-2">
        <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
          🔒 Secure payment powered by Stripe
        </p>
        <p className="text-xs text-gray-400">
          Supports all major cards, Apple Pay, Google Pay & PayPal
        </p>
        {plan.id !== 'free' && (
          <p className="text-xs font-semibold text-emerald-600">
            💰 Payments go directly to simonkesete27@gmail.com
          </p>
        )}
      </div>
    </div>
  );
}