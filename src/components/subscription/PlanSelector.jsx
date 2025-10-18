
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Zap, Star, TrendingUp, Sparkles, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import StripePaymentForm from '../payment/StripePaymentForm';
import { formatPrice, getCurrency } from '../utils/currency';
import { t } from '../utils/translations';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function PlanSelector({ onSelectPlan }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const currency = getCurrency();

  const plans = [
    {
      id: 'free',
      name: t('plans.free.name'),
      price: 0,
      period: t('plans.period.forever'),
      icon: Zap,
      gradient: 'from-gray-400 to-gray-600',
      glowColor: 'rgba(156, 163, 175, 0.3)',
      features: [
        t('plans.free.features.trackItems'),
        t('plans.free.features.basicAIScan'),
        t('plans.free.features.expirationAlerts'),
        t('plans.free.features.manualEntry'),
        t('plans.free.features.singleLocation')
      ],
      limitation: t('plans.free.limitation')
    },
    {
      id: 'trial',
      name: t('plans.trial.name'),
      price: 0,
      thenPrice: 9.99,
      period: t('plans.period.sevendaysfree'),
      icon: Star,
      gradient: 'from-purple-400 to-pink-600',
      glowColor: 'rgba(192, 132, 252, 0.4)',
      popular: true,
      features: [
        t('plans.trial.features.fullAccess'),
        t('plans.trial.features.unlimitedItems'),
        t('plans.trial.features.advancedAI'),
        t('plans.trial.features.recipeSuggestions'),
        t('plans.trial.features.premiumUnlocked'),
      ],
      cta: t('plans.startTrial'),
      trialTerms: true
    },
    {
      id: 'monthly',
      name: t('plans.monthly.name'),
      price: 9.99,
      period: t('plans.period.month'),
      icon: TrendingUp,
      gradient: 'from-emerald-400 to-green-600',
      glowColor: 'rgba(52, 211, 153, 0.4)',
      features: [
        t('plans.monthly.features.unlimitedFood'),
        t('plans.monthly.features.advancedAIScanning'),
        t('plans.monthly.features.mealPlanning'),
        t('plans.monthly.features.recipeSuggestions'),
        t('plans.monthly.features.allLocations'),
        t('plans.monthly.features.prioritySupport')
      ]
    },
    {
      id: 'quarterly',
      name: t('plans.quarterly.name'),
      price: 30,
      period: t('plans.period.threemonths'),
      avgPrice: 10,
      icon: Crown,
      gradient: 'from-blue-400 to-indigo-600',
      glowColor: 'rgba(96, 165, 250, 0.4)',
      savings: t('plans.quarterly.savings'),
      features: [
        t('plans.quarterly.features.everythingInMonthly'),
        t('plans.quarterly.features.oneTimePayment'),
        t('plans.quarterly.features.flexibleRenewal'),
        t('plans.quarterly.features.greatForStudents'),
        t('plans.quarterly.features.seasonalPlanning'),
        t('plans.quarterly.features.avgPricePerMonth', { price: formatPrice(10, currency) })
      ]
    },
    {
      id: 'annual',
      name: t('plans.annual.name'),
      price: 110,
      period: t('plans.period.year'),
      avgPrice: 9.16,
      icon: Sparkles,
      gradient: 'from-yellow-400 via-orange-500 to-red-600',
      glowColor: 'rgba(251, 191, 36, 0.5)',
      bestValue: true,
      savings: t('plans.annual.savings', { price: formatPrice(9.88, currency) }),
      features: [
        t('plans.annual.features.everythingIncluded'),
        t('plans.annual.features.bestPrice'),
        t('plans.annual.features.familySharing'),
        t('plans.annual.features.annualCommitment'),
        t('plans.annual.features.powerUserChoice'),
        t('plans.annual.features.approxPricePerMonth', { price: formatPrice(9.16, currency) })
      ],
      cta: t('plans.annual.cta')
    }
  ];

  const handlePlanSelect = (plan) => {
    if (plan.id === 'free') {
      onSelectPlan(plan.id);
    } else {
      setSelectedPlan(plan);
      setShowPaymentForm(true);
    }
  };

  const handlePaymentSuccess = () => {
    setShowPaymentForm(false);
    onSelectPlan(selectedPlan.id);
    setSelectedPlan(null);
  };

  const handlePaymentCancel = () => {
    setShowPaymentForm(false);
    setSelectedPlan(null);
  };

  if (showPaymentForm && selectedPlan) {
    return (
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Button
            variant="ghost"
            onClick={handlePaymentCancel}
            className="mb-4 text-gray-600 hover:text-gray-900"
          >
            {t('payment.backToPlans')}
          </Button>
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-3">
            {t('payment.completePurchaseTitle')}
          </h2>
          <p className="text-lg text-gray-600">{t('payment.choosingPlan')}{' '}<span className="font-bold text-purple-600">{selectedPlan.name}</span></p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <StripePaymentForm
            plan={selectedPlan}
            onSuccess={handlePaymentSuccess}
            onCancel={handlePaymentCancel}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="inline-block mb-4"
        >
          <Sparkles className="w-16 h-16 text-yellow-400" />
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-3">
          {t('plans.mainTitle')}
        </h2>
        <p className="text-xl text-gray-600">{t('plans.mainSubtitle')}</p>
      </motion.div>

      {/* Platform-Agnostic Subscription Compliance Notice */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-4 max-w-4xl mx-auto"
      >
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800 space-y-1">
            <p className="font-bold">Important Subscription Information:</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li>Payment will be charged to your account (Apple ID, Google Pay, or in-app payment method) at confirmation of purchase</li>
              <li>Subscription automatically renews unless auto-renew is turned off at least 24 hours before the end of the current period</li>
              <li>Your account will be charged for renewal within 24 hours before the end of the current period</li>
              <li>You can manage and cancel subscriptions in your account settings (App Store for iOS, Google Play for Android, or in-app settings)</li>
              <li>Any unused portion of a free trial period will be forfeited when purchasing a subscription</li>
              <li>Payment methods accepted: Apple Pay, Google Pay, Credit/Debit Cards</li>
              <li>See our <Link to={createPageUrl('TermsOfService')} className="underline font-semibold hover:text-blue-900">Terms of Service</Link> and <Link to={createPageUrl('PrivacyPolicy')} className="underline font-semibold hover:text-blue-900">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          const displayPrice = plan.price === 0 ? '0' : formatPrice(plan.price, currency);
          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="relative group"
            >
              <div
                className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"
                style={{
                  background: `linear-gradient(135deg, ${plan.glowColor}, transparent)`
                }}
              />

              {(plan.popular || plan.bestValue) && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <Badge className={`${
                    plan.bestValue
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500'
                      : 'bg-gradient-to-r from-purple-500 to-pink-600'
                  } text-white px-4 py-1.5 rounded-full font-bold text-sm shadow-lg border-2 border-white`}>
                    {plan.bestValue ? t('plans.badge.bestValue') : t('plans.badge.mostPopular')}
                  </Badge>
                </motion.div>
              )}

              <Card className={`relative h-full border-2 transition-all duration-300 backdrop-blur-sm ${
                plan.popular || plan.bestValue
                  ? 'border-purple-300 bg-gradient-to-br from-purple-50/80 to-pink-50/80 shadow-2xl'
                  : 'border-gray-200 bg-white/80 hover:border-gray-300 shadow-xl hover:shadow-2xl'
              } rounded-3xl overflow-hidden`}>
                <div className="absolute inset-0 opacity-10">
                  <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} animate-pulse`} />
                </div>

                <CardHeader className="text-center pb-6 relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4 shadow-lg`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </motion.div>

                  <CardTitle className="text-2xl font-bold mb-2">{plan.name}</CardTitle>

                  <div className="space-y-1">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-5xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                        {displayPrice}
                      </span>
                      <span className="text-xl text-gray-500">/{plan.period}</span>
                    </div>

                    {plan.thenPrice !== undefined && (
                      <p className="text-sm text-gray-600">
                        {t('plans.thenPricePerMonth', { price: formatPrice(plan.thenPrice, currency) })}
                      </p>
                    )}

                    {plan.avgPrice !== undefined && (
                      <p className="text-sm font-semibold text-emerald-600">
                        {t('plans.avgPricePerMonth', { price: formatPrice(plan.avgPrice, currency) })}
                      </p>
                    )}

                    {plan.savings && (
                      <Badge className="bg-green-100 text-green-700 mt-2">
                        {t('plans.savingsPrefix')}{plan.savings}
                      </Badge>
                    )}

                    {plan.limitation && (
                      <p className="text-xs text-gray-500 mt-2">{plan.limitation}</p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="relative z-10 space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * idx }}
                        className="flex items-start gap-3"
                      >
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-gray-700 leading-tight">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => handlePlanSelect(plan)}
                      className={`w-full text-lg py-6 rounded-2xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl ${
                        plan.popular || plan.bestValue || plan.id === 'free'
                          ? `bg-gradient-to-r ${plan.gradient} text-white border-0`
                          : 'bg-gray-900 text-white hover:bg-gray-800'
                      }`}
                    >
                      {plan.id === 'free' ? t('plans.selectFreePlan') : (plan.cta || t('plans.choosePlan'))}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center space-y-4 pt-8 border-t border-gray-200"
      >
        <p className="text-sm text-gray-600">
          {t('footer.paymentMethods')}
        </p>
        <div className="flex justify-center items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200">
            <span className="text-2xl">🍎</span>
            <span className="text-sm font-semibold text-gray-700">Apple Pay</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200">
            <span className="text-2xl">💳</span>
            <span className="text-sm font-semibold text-gray-700">Google Pay</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200">
            <span className="text-2xl">💳</span>
            <span className="text-sm font-semibold text-gray-700">Credit Card</span>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          All subscriptions are processed securely through your device's payment system. Manage your subscription anytime in your account settings.
        </p>
        <p className="text-xs text-gray-500">
          Questions? Contact us at <a href="mailto:soongonhelp@gmail.com" className="text-blue-600 font-semibold hover:underline">soongonhelp@gmail.com</a>
        </p>
      </motion.div>
    </div>
  );
}
