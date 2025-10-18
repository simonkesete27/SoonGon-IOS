
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link to={createPageUrl('Pricing')}>
            <Button variant="ghost" className="text-purple-600 hover:bg-purple-50">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Pricing
            </Button>
          </Link>
        </div>

        <Card className="border-2 border-purple-200 shadow-xl bg-white">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">Terms of Service</CardTitle>
                <p className="text-sm text-gray-600">Last Updated: January 2025</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6 space-y-6 text-gray-700">
            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">1. Acceptance of Terms</h2>
              <p>
                Welcome to SoonGon ("the App", "we", "us", or "our"). By accessing or using SoonGon, you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the App.
              </p>
              <p className="mt-2">
                SoonGon is an AI-powered food management application designed to help users track food inventory, reduce waste, and get smart recipe suggestions. These Terms govern your use of all features including AI photo scanning, expiration tracking, notifications, and subscription services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">2. Description of Service</h2>
              <p className="font-semibold mb-2">SoonGon provides the following services:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>AI-Powered Food Recognition:</strong> Upload photos of food items and our AI will automatically identify them, estimate expiration dates, and suggest storage locations</li>
                <li><strong>Food Inventory Management:</strong> Track your food items across multiple storage locations (refrigerator, freezer, pantry, etc.)</li>
                <li><strong>Expiration Alerts:</strong> Receive notifications before your food items expire</li>
                <li><strong>Smart Recipe Suggestions:</strong> Get AI-generated recipe ideas based on items that are expiring soon</li>
                <li><strong>Multi-Language Support:</strong> Access the app in 10+ languages</li>
                <li><strong>Multi-Currency Support:</strong> View pricing in your local currency</li>
                <li><strong>Custom Avatars:</strong> Personalize your profile with customizable avatars</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">3. Account Registration</h2>
              <p>
                To use SoonGon, you must create an account by signing in with Google. By creating an account, you agree to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Provide accurate and complete information</li>
                <li>Maintain the security of your account credentials</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized access</li>
              </ul>
              <p className="mt-2">
                You must be at least 13 years old to use SoonGon. If you are under 18, you must have parental or guardian consent.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">4. Subscription Plans & Billing</h2>
              
              <h3 className="text-lg font-semibold text-purple-800 mt-4 mb-2">4.1 Available Plans</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Free Plan:</strong> Track up to 10 items, basic features, 1 storage location</li>
                <li><strong>Free Trial:</strong> 7 days free access to all premium features, then converts to monthly subscription</li>
                <li><strong>Monthly Subscription:</strong> Full access to all premium features, billed monthly</li>
                <li><strong>Quarterly Subscription:</strong> 3-month commitment, billed once</li>
                <li><strong>Annual Subscription:</strong> 12-month commitment, best value pricing</li>
              </ul>

              <h3 className="text-lg font-semibold text-purple-800 mt-4 mb-2">4.3 Payment Terms</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Payment will be charged to your account (Apple ID, Google Play, or payment method on file) at confirmation of purchase</li>
                <li>Subscriptions automatically renew unless auto-renew is turned off at least 24 hours before the end of the current period</li>
                <li>Your account will be charged for renewal within 24 hours before the end of the current period</li>
                <li>Any unused portion of a free trial period will be forfeited when purchasing a subscription</li>
                <li>Prices are subject to change with 30 days notice</li>
              </ul>

              <h3 className="text-lg font-semibold text-purple-800 mt-4 mb-2">4.3 Managing Subscriptions</h3>
              <p>
                You can manage and cancel subscriptions at any time through:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li><strong>iOS:</strong> App Store → Your Account → Subscriptions</li>
                <li><strong>Android:</strong> Google Play Store → Subscriptions</li>
                <li><strong>In-App:</strong> Settings → Subscription Status → Manage Subscription</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">5. AI & Data Processing</h2>
              <p>
                SoonGon uses artificial intelligence to enhance your experience:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li><strong>Photo Recognition:</strong> When you upload food photos, our AI analyzes them to identify items, estimate expiration dates, and suggest storage</li>
                <li><strong>Recipe Generation:</strong> Our AI creates personalized recipe suggestions based on your expiring food items</li>
                <li><strong>Data Accuracy:</strong> While we strive for 95%+ accuracy, AI predictions are estimates. Always use your judgment for food safety</li>
                <li><strong>Continuous Improvement:</strong> We use anonymized data to improve AI accuracy</li>
              </ul>
              <p className="mt-3 font-semibold text-orange-700">
                ⚠️ Important: SoonGon's AI provides estimates and suggestions only. We are not responsible for food safety decisions. Always check food condition before consumption.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">6. User Responsibilities</h2>
              <p>You agree to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                <li>Use the App only for lawful purposes</li>
                <li>Not upload inappropriate, offensive, or copyrighted content</li>
                <li>Not attempt to hack, reverse engineer, or interfere with the App</li>
                <li>Not use the App to distribute spam or malware</li>
                <li>Take responsibility for your own food safety decisions</li>
                <li>Respect intellectual property rights</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-900 mb-3">7. Contact Information</h2>
              <div className="bg-purple-50 p-4 rounded-lg border-2 border-purple-200">
                <p className="font-semibold mb-2">For questions about these Terms:</p>
                <p><strong>Email:</strong> <a href="mailto:soongonhelp@gmail.com" className="text-purple-600 hover:underline">soongonhelp@gmail.com</a></p>
              </div>
            </section>

            <section className="pt-6 border-t-2 border-gray-200">
              <p className="text-sm text-gray-600 italic">
                By using SoonGon, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
