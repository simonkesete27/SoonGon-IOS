
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CreditCard, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { createPaymentIntent } from '@/api/functions';
import { formatPrice, getCurrency } from '../utils/currency';
import { t } from '../utils/translations';

export default function StripePaymentForm({ plan, onSuccess, onCancel }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const currency = getCurrency();
  const language = localStorage.getItem('soongon_language') || 'en'; // Retrieve language from localStorage

  const getChargeDate = () => {
    if (plan.id === 'trial') {
      const chargeDate = new Date();
      chargeDate.setDate(chargeDate.getDate() + 7);
      return chargeDate.toLocaleDateString(language, { 
        month: 'long', 
        day: 'numeric', 
        year: 'numeric' 
      });
    }
    // For non-trial plans, charge is today. Return the translated "today".
    return t('payment.chargeToday');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setError(null);

    try {
      console.log('Creating payment session for plan:', plan.id);
      
      const response = await createPaymentIntent({
        planId: plan.id,
        amount: plan.id === 'trial' ? plan.thenPrice : plan.price,
        currency: currency.toLowerCase(),
        planName: plan.name,
        locale: language // Pass language to Stripe
      });

      console.log('Payment response:', response);

      if (response.data?.url) {
        console.log('Redirecting to Stripe:', response.data.url);
        window.location.href = response.data.url;
      } else if (response.data?.error) {
        setError(response.data.error); // Assuming backend error messages might already be localized or descriptive
        setIsProcessing(false);
      } else {
        setError(t('payment.failedSessionCreation')); // Fallback generic error
        setIsProcessing(false);
      }
    } catch (err) {
      console.error('Payment error:', err);
      setError(`${t('payment.failedContactSupport')} simonkesete27@gmail.com`); // Specific error with contact info
      setIsProcessing(false);
    }
  };

  const chargeDate = getChargeDate();
  const isTrial = plan.id === 'trial';
  // displayPrice variable is removed as formatPrice is called directly where needed in JSX

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-200 shadow-lg"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-purple-900">{t('payment.summary')}</h3>
        </div>
        
        <div className="space-y-3 bg-white rounded-xl p-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-700 font-medium">{t('payment.plan')}:</span>
            <span className="font-bold text-purple-900 text-lg">{plan.name}</span>
          </div>
          
          {isTrial && (
            <>
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">{t('payment.trialPeriod')}:</span>
                <span className="font-bold text-green-600 text-lg">7 Days Free</span> {/* As per outline, "7 Days Free" is kept as is. */}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">{t('payment.afterTrial')}:</span>
                <span className="font-bold text-purple-900 text-lg">{formatPrice(plan.thenPrice, currency)}/{t('common.month')}</span>
              </div>
            </>
          )}
          
          {!isTrial && (
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-medium">{t('payment.amount')}:</span>
              <span className="font-bold text-purple-900 text-lg">{formatPrice(plan.price, currency)}</span>
            </div>
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t border-purple-200">
          <div className="bg-purple-100 rounded-lg p-4">
            <p className="text-sm text-purple-900 text-center font-semibold">
              {isTrial ? (
                <>
                  💳 {t('payment.chargeDate')} <span className="font-bold">{chargeDate}</span>
                  <br />
                  <span className="text-xs text-purple-700 mt-1 block">{t('payment.cancelAnytime')}</span>
                </>
              ) : (
                <>
                  💳 {chargeDate} {/* chargeDate for non-trial already returns t('payment.chargeToday') */}
                </>
              )}
            </p>
          </div>
        </div>
      </motion.div>

      {error && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Alert variant="destructive" className="bg-red-50 border-red-200">
            <AlertCircle className="h-5 w-5" />
            <AlertDescription className="text-red-800 font-medium">{error}</AlertDescription>
          </Alert>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg"
      >
        <div className="flex items-center gap-3 text-gray-700 mb-4">
          <CreditCard className="w-7 h-7 text-purple-600" />
          <div>
            <p className="font-bold text-xl text-gray-900">{t('payment.securePaymentTitle')}</p>
            <p className="text-sm text-gray-500">{t('payment.securePaymentSubtitle')}</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 mb-4">
          <p className="text-sm text-center text-purple-900 font-semibold mb-3">
            ✨ {t('payment.availableMethods')}:
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-purple-200">
              <span className="text-2xl">💳</span>
              <span className="text-sm text-gray-700 font-medium">{t('payment.creditCard')}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-purple-200">
              <span className="text-2xl">🍎</span>
              <span className="text-sm text-gray-700 font-medium">{t('payment.applePay')}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-purple-200">
              <span className="text-2xl">🔷</span>
              <span className="text-sm text-gray-700 font-medium">{t('payment.googlePay')}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isProcessing}
              className="flex-1 py-6 text-lg rounded-xl border-2 border-gray-300 hover:bg-gray-50 font-semibold"
            >
              {t('common.cancel')}
            </Button>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
              <Button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white font-bold py-6 rounded-xl text-lg shadow-xl"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    {t('payment.processing')}
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5 mr-3" /> {/* Changed icon to CreditCard as per outline */}
                    {t('payment.pay')} {formatPrice(isTrial ? 0 : plan.price, currency)}
                  </>
                )}
              </Button>
            </motion.div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-2">
              <span className="text-green-600">🔒</span>
              {t('payment.securityInfo')}
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
