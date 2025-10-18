
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen p-6 pb-20 md:pb-6 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <DollarSign className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
            Refund Policy
          </h1>
          <p className="text-gray-600">Last Updated: January 2025</p>
        </div>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle>Our Commitment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              At SoonGon, we strive to provide the best possible service. This Refund Policy explains when refunds are available and how to request them.
            </p>
            <p className="font-semibold">
              General Rule: All subscription payments are non-refundable except as described below or as required by applicable law.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Refund Eligibility
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-bold text-lg mb-2">24-Hour Money-Back Guarantee (First-Time Subscribers Only)</h3>
              <p>
                If you are a first-time subscriber to any paid plan, you may request a full refund within 24 hours of your initial purchase if:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>This is your first time subscribing to any SoonGon paid plan</li>
                <li>You request the refund within 24 hours of payment</li>
                <li>You provide a brief reason for the refund request</li>
              </ul>
              <p className="mt-2 text-sm italic">
                Note: This guarantee applies only to your first subscription purchase. Renewals and subsequent subscriptions are not eligible.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Technical Issues</h3>
              <p>
                Refunds may be issued if technical problems prevent you from using the service, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>App crashes or persistent bugs that we cannot resolve</li>
                <li>Service outages lasting more than 48 hours</li>
                <li>Critical features not functioning as advertised</li>
              </ul>
              <p className="mt-2 text-sm">
                You must report technical issues to us at <strong>soongonhelp@gmail.com</strong> and give us reasonable time (72 hours) to resolve them before requesting a refund.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Billing Errors</h3>
              <p>
                We will issue refunds for:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Duplicate charges</li>
                <li>Charges after subscription cancellation</li>
                <li>Incorrect billing amounts</li>
                <li>Unauthorized charges</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Legal Requirements</h3>
              <p>
                Refunds will be provided as required by applicable consumer protection laws, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>EU Consumer Rights Directive (14-day cooling-off period for EU residents)</li>
                <li>State-specific consumer protection laws</li>
                <li>Other applicable local laws</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Non-Refundable Situations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              Refunds will NOT be issued in the following cases:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>After the 24-hour guarantee period (for first-time subscribers)</li>
              <li>Subscription renewals (monthly, quarterly, or annual)</li>
              <li>Change of mind after the refund eligibility period</li>
              <li>Failure to cancel before the next billing cycle</li>
              <li>Partial refunds for unused time in your billing period</li>
              <li>Account termination due to Terms of Service violations</li>
              <li>Dissatisfaction with specific features (unless there are technical issues)</li>
              <li>Unused free trial periods</li>
            </ul>

            <div className="mt-4 p-4 bg-red-50 rounded-lg border-2 border-red-200">
              <p className="font-semibold text-red-900">Important: Free Trial Refunds</p>
              <p className="text-sm text-red-800 mt-2">
                The 7-day free trial is provided at no charge. If you do not cancel before the trial ends, you will be charged the full subscription fee. No refunds will be issued if you forget to cancel before the trial period expires.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" />
              How to Request a Refund
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-bold text-lg mb-2">Step 1: Contact Us</h3>
              <p>
                Email us at <strong>soongonhelp@gmail.com</strong> with:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Subject line: "Refund Request"</li>
                <li>Your account email address</li>
                <li>Date of purchase</li>
                <li>Transaction ID (if available)</li>
                <li>Reason for refund request</li>
                <li>Any relevant screenshots or documentation</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Step 2: Review Process</h3>
              <p>
                We will review your request within 2-5 business days and may contact you for additional information.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Step 3: Decision</h3>
              <p>
                You will receive an email with our decision. If approved, the refund will be processed to your original payment method.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Step 4: Processing Time</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Stripe refunds:</strong> 5-10 business days to appear in your account</li>
                <li><strong>Credit card refunds:</strong> May take 1-2 billing cycles depending on your bank</li>
                <li><strong>App Store/Google Play:</strong> Follow their respective refund policies</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle>Cancellation Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              You may cancel your subscription at any time. Here's what happens when you cancel:
            </p>

            <div>
              <h3 className="font-bold text-lg mb-2">During Free Trial</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Cancel anytime during the 7-day trial</li>
                <li>You will not be charged</li>
                <li>Your account reverts to the Free plan immediately</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">After Subscription Starts</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Cancel through the app settings or by contacting us</li>
                <li>You retain access until the end of your current billing period</li>
                <li>No refund for the remaining time in your billing period</li>
                <li>Automatic renewal is disabled</li>
                <li>Your account reverts to Free plan at the end of the billing period</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">How to Cancel</h3>
              <p>To cancel your subscription:</p>
              <ol className="list-decimal pl-6 space-y-2 mt-2">
                <li>Open the SoonGon app</li>
                <li>Go to Settings</li>
                <li>Tap "Subscription"</li>
                <li>Tap "Cancel Subscription"</li>
                <li>Confirm cancellation</li>
              </ol>
              <p className="mt-2 text-sm">
                Or email us at <strong>soongonhelp@gmail.com</strong> with "Cancel Subscription" in the subject line.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle>App Store and Google Play Purchases</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-bold text-lg mb-2">In-App Purchases</h3>
              <p>
                If you purchased your subscription through the Apple App Store or Google Play Store, refund requests must be made directly through them:
              </p>
              
              <div className="mt-4">
                <p className="font-semibold">Apple App Store:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Visit <a href="https://reportaproblem.apple.com" className="text-blue-600 underline" target="_blank" rel="noopener">reportaproblem.apple.com</a></li>
                  <li>Sign in with your Apple ID</li>
                  <li>Find your SoonGon purchase and request a refund</li>
                </ul>
              </div>

              <div className="mt-4">
                <p className="font-semibold">Google Play Store:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Open the Google Play Store app</li>
                  <li>Tap Menu → Account → Purchase history</li>
                  <li>Find your SoonGon purchase</li>
                  <li>Tap "Request a refund"</li>
                </ul>
              </div>

              <p className="mt-4 text-sm italic">
                Note: Apple and Google have their own refund policies, which may differ from ours. We do not control their refund decisions.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle>Special Circumstances</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-bold text-lg mb-2">Service Interruptions</h3>
              <p>
                If our service experiences significant downtime (more than 48 continuous hours), you may be eligible for a prorated refund or service credit for the affected period.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Account Closure</h3>
              <p>
                If we close your account due to Terms of Service violations, no refund will be issued for any remaining subscription time.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-2">Force Majeure</h3>
              <p>
                We are not liable for refunds due to circumstances beyond our control (natural disasters, pandemics, government actions, etc.).
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle>Chargebacks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <div className="p-4 bg-orange-50 rounded-lg border-2 border-orange-300">
              <p className="font-bold text-orange-900">Please Contact Us First</p>
              <p className="text-sm text-orange-800 mt-2">
                Before initiating a chargeback with your credit card company, please contact us. Chargebacks can result in immediate account suspension and may incur additional fees.
              </p>
            </div>

            <p className="mt-4">
              If you file a chargeback:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your account will be immediately suspended</li>
              <li>We will provide evidence to your credit card company</li>
              <li>If the chargeback is found to be invalid, you may be liable for fees</li>
              <li>Your account may be permanently banned</li>
            </ul>

            <p className="mt-4">
              We strongly encourage you to work with us directly to resolve any billing disputes.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle>Changes to This Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>
              We may update this Refund Policy from time to time. We will notify you of any changes by:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Posting the updated policy in the app</li>
              <li>Updating the "Last Updated" date</li>
              <li>Sending you an email notification for material changes</li>
            </ul>
            <p className="mt-4">
              Changes to this policy do not affect refund requests made before the changes take effect.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-xl mb-6">
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-700">
            <p>For refund requests or questions about this policy:</p>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p><strong>Email:</strong> soongonhelp@gmail.com</p>
              <p><strong>Subject:</strong> Refund Request or Refund Policy Question</p>
              <p><strong>Response Time:</strong> 2-5 business days</p>
            </div>
            
            <p className="mt-4 text-sm">
              Please include all relevant information in your initial email to expedite the process.
            </p>
          </CardContent>
        </Card>

        <div className="text-center text-gray-600 text-sm mt-8">
          <p>© 2025 SoonGon. All rights reserved.</p>
          <p className="mt-2">This Refund Policy is effective as of January 2025</p>
        </div>
      </div>
    </div>
  );
}
